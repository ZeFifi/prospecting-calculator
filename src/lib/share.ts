import type { IsoDate } from "./dates";
import type { FieldName, Input, RawInput } from "./types";
import { NUMBER_FIELDS, NUMBER_RULES, validateInput } from "./validate";

/** Short, stable query string keys. Changing one breaks every link already shared. */
const KEYS = {
	missionEnd: "e",
	endUnknown: "u",
	renewalDate: "r",
	signWeeks: "s",
	startWeeks: "d",
	marginWeeks: "m",
	winOneIn: "w",
	proposalsOpen: "p",
	convOneIn: "c",
	convOpen: "o",
	dailyRate: "t",
} as const satisfies Record<FieldName, string>;

/** Query string (without `?`) holding only the values that differ from their defaults. */
export function encodeInput(input: Input): string {
	const params = new URLSearchParams();
	if (input.endUnknown) {
		params.set(KEYS.endUnknown, "1");
		params.set(KEYS.renewalDate, input.renewalDate);
	} else {
		params.set(KEYS.missionEnd, input.missionEnd);
	}
	for (const field of NUMBER_FIELDS) {
		const value = input[field];
		if (value !== undefined && value !== NUMBER_RULES[field].default) {
			params.set(KEYS[field], String(value));
		}
	}
	return params.toString();
}

/**
 * Form values read from a query string. Unknown keys are ignored, and invalid
 * values are dropped so that their fields fall back to the defaults.
 */
export function decodeInput(search: string, today: IsoDate): RawInput {
	const params = new URLSearchParams(search);
	const raw: RawInput = { endUnknown: params.get(KEYS.endUnknown) === "1" };
	for (const field of [
		...NUMBER_FIELDS,
		"missionEnd",
		"renewalDate",
	] as const) {
		const value = params.get(KEYS[field]);
		if (value !== null) raw[field] = value;
	}
	const result = validateInput(raw, today);
	if (!result.ok) {
		for (const field of Object.keys(result.errors) as FieldName[]) {
			if (field !== "endUnknown") delete raw[field];
		}
	}
	return raw;
}

/** `pageUrl` with its query string replaced by the encoded input, and no fragment. */
export function shareUrl(input: Input, pageUrl: string): string {
	const url = new URL(pageUrl);
	url.search = encodeInput(input);
	url.hash = "";
	return url.href;
}
