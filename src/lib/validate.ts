import {
	addDays,
	compareDates,
	formatDateFr,
	type IsoDate,
	parseIsoDate,
} from "./dates";
import type {
	DateField,
	Input,
	NumberField,
	RawInput,
	ValidationErrors,
	ValidationResult,
} from "./types";

type NumberRule = {
	default: number | undefined;
	min: number;
	max: number;
	unit: string;
};

/** Defaults and bounds of the numeric fields. `dailyRate` alone has no default. */
export const NUMBER_RULES = {
	signWeeks: { default: 4, min: 1, max: 26, unit: "semaines" },
	startWeeks: { default: 1, min: 0, max: 12, unit: "semaines" },
	marginWeeks: { default: 2, min: 0, max: 8, unit: "semaines" },
	winOneIn: { default: 3, min: 1, max: 20, unit: "propositions" },
	proposalsOpen: { default: 0, min: 0, max: 50, unit: "propositions" },
	convOneIn: { default: 2, min: 1, max: 20, unit: "échanges" },
	convOpen: { default: 0, min: 0, max: 200, unit: "échanges" },
	dailyRate: { default: undefined, min: 0, max: 5000, unit: "€" },
} as const satisfies Record<NumberField, NumberRule>;

export const NUMBER_FIELDS = Object.keys(NUMBER_RULES) as NumberField[];

/** Mission end dates older than this many days are rejected. */
export const MAX_PAST_DAYS = 365;

const INTEGER = /^\d+$/;

export function validateInput(raw: RawInput, today: IsoDate): ValidationResult {
	const errors: ValidationErrors = {};
	const earliestEnd = addDays(today, -MAX_PAST_DAYS);

	/** Parsed value, or the field default when empty or invalid (invalid values also record an error). */
	function readNumber<F extends NumberField>(
		field: F,
	): number | (typeof NUMBER_RULES)[F]["default"] {
		const fallback = NUMBER_RULES[field].default;
		const { min, max, unit }: NumberRule = NUMBER_RULES[field];
		const value = raw[field]?.trim() ?? "";
		if (value === "") return fallback;
		const range = `${min} et ${max.toLocaleString("fr-FR")} ${unit}`;
		if (!INTEGER.test(value)) {
			errors[field] = `Nombre entier attendu, entre ${range}`;
			return fallback;
		}
		const number = Number(value);
		if (number < min || number > max) {
			errors[field] = `Entre ${range}`;
			return fallback;
		}
		return number;
	}

	function readEndDate(field: DateField): IsoDate | undefined {
		const value = raw[field]?.trim() ?? "";
		if (value === "") {
			errors[field] = "Date obligatoire";
			return undefined;
		}
		const date = parseIsoDate(value);
		if (date === null) {
			errors[field] = "Date invalide";
			return undefined;
		}
		if (compareDates(date, earliestEnd) < 0) {
			errors[field] = `Date à partir du ${formatDateFr(earliestEnd)}`;
			return undefined;
		}
		return date;
	}

	const endUnknown = raw.endUnknown === true;
	const endDate = readEndDate(endUnknown ? "renewalDate" : "missionEnd");
	const settings = {
		signWeeks: readNumber("signWeeks"),
		startWeeks: readNumber("startWeeks"),
		marginWeeks: readNumber("marginWeeks"),
		winOneIn: readNumber("winOneIn"),
		proposalsOpen: readNumber("proposalsOpen"),
		convOneIn: readNumber("convOneIn"),
		convOpen: readNumber("convOpen"),
		dailyRate: readNumber("dailyRate"),
	};

	if (endDate === undefined || Object.keys(errors).length > 0) {
		return { ok: false, errors };
	}
	const input: Input = endUnknown
		? { endUnknown, renewalDate: endDate, ...settings }
		: { endUnknown, missionEnd: endDate, ...settings };
	return { ok: true, input };
}
