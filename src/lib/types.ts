import type { IsoDate } from "./dates";

export type NumberField =
	| "signWeeks"
	| "startWeeks"
	| "marginWeeks"
	| "winOneIn"
	| "proposalsOpen"
	| "convOneIn"
	| "convOpen"
	| "dailyRate";

export type DateField = "missionEnd" | "renewalDate";

export type FieldName = NumberField | DateField | "endUnknown";

/** Values as typed by the user or read from a shared link, before validation. */
export type RawInput = Partial<Record<NumberField | DateField, string>> & {
	endUnknown?: boolean;
};

/** The end date is either a known mission end or, for a renewable mission, the next renewal point. */
export type MissionEnd =
	| { endUnknown: false; missionEnd: IsoDate }
	| { endUnknown: true; renewalDate: IsoDate };

export type Input = MissionEnd & {
	signWeeks: number;
	startWeeks: number;
	marginWeeks: number;
	winOneIn: number;
	proposalsOpen: number;
	convOneIn: number;
	convOpen: number;
	dailyRate: number | undefined;
};

export type ValidationErrors = Partial<Record<FieldName, string>>;

export type ValidationResult =
	{ ok: true; input: Input } | { ok: false; errors: ValidationErrors };
