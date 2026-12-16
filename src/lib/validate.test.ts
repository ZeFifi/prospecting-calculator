import { describe, expect, it } from "vitest";
import type { NumberField, RawInput } from "./types";
import { NUMBER_RULES, validateInput } from "./validate";

const today = "2026-12-16";
const base: RawInput = { missionEnd: "2027-03-31" };

function errorsOf(raw: RawInput) {
	const result = validateInput(raw, today);
	if (result.ok) throw new Error("expected validation errors");
	return result.errors;
}

function inputOf(raw: RawInput) {
	const result = validateInput(raw, today);
	if (!result.ok) throw new Error(JSON.stringify(result.errors));
	return result.input;
}

describe("defaults", () => {
	it("fills every empty field with its default", () => {
		expect(inputOf({ ...base, signWeeks: "", winOneIn: "  " })).toEqual({
			endUnknown: false,
			missionEnd: "2027-03-31",
			signWeeks: 4,
			startWeeks: 1,
			marginWeeks: 2,
			winOneIn: 3,
			proposalsOpen: 0,
			convOneIn: 2,
			convOpen: 0,
			dailyRate: undefined,
		});
	});

	it("leaves an empty daily rate undefined without error", () => {
		expect(inputOf({ ...base, dailyRate: "" }).dailyRate).toBeUndefined();
	});
});

const numberFields = Object.entries(NUMBER_RULES) as [
	NumberField,
	(typeof NUMBER_RULES)[NumberField],
][];

describe.each(numberFields)("%s bounds", (field, rule) => {
	it("accepts the minimum and the maximum", () => {
		expect(inputOf({ ...base, [field]: String(rule.min) })[field]).toBe(
			rule.min,
		);
		expect(inputOf({ ...base, [field]: String(rule.max) })[field]).toBe(
			rule.max,
		);
	});

	it("rejects values outside the bounds and states the allowed range", () => {
		const range = `${rule.min} et ${rule.max.toLocaleString("fr-FR")} ${rule.unit}`;
		expect(errorsOf({ ...base, [field]: String(rule.max + 1) })[field]).toBe(
			`Entre ${range}`,
		);
		expect(errorsOf({ ...base, [field]: String(rule.min - 1) })[field]).toMatch(
			new RegExp(`${range}$`),
		);
	});

	it.each(["1.5", "1,5", "-1", "abc", "1e2"])("rejects %j", (value) => {
		expect(errorsOf({ ...base, [field]: value })[field]).toMatch(
			/^Nombre entier attendu, entre /,
		);
	});
});

describe("ticket examples", () => {
	it("rejects winOneIn = 0", () => {
		expect(errorsOf({ ...base, winOneIn: "0" })).toEqual({
			winOneIn: "Entre 1 et 20 propositions",
		});
	});

	it("rejects signWeeks = 30", () => {
		expect(errorsOf({ ...base, signWeeks: "30" })).toEqual({
			signWeeks: "Entre 1 et 26 semaines",
		});
	});
});

describe("end date", () => {
	it("requires missionEnd when the end is known", () => {
		expect(errorsOf({})).toEqual({ missionEnd: "Date obligatoire" });
	});

	it("rejects a date that does not exist", () => {
		expect(errorsOf({ missionEnd: "2027-02-30" })).toEqual({
			missionEnd: "Date invalide",
		});
	});

	it("accepts a date up to 365 days in the past", () => {
		expect(inputOf({ missionEnd: "2025-12-16" })).toMatchObject({
			missionEnd: "2025-12-16",
		});
	});

	it("rejects a date more than 365 days in the past", () => {
		expect(errorsOf({ missionEnd: "2025-12-15" })).toEqual({
			missionEnd: "Date à partir du mardi 16 décembre 2025",
		});
	});

	it("uses renewalDate instead of missionEnd when the end is unknown", () => {
		const input = inputOf({
			endUnknown: true,
			missionEnd: "",
			renewalDate: "2027-02-28",
		});
		expect(input).toMatchObject({
			endUnknown: true,
			renewalDate: "2027-02-28",
		});
		expect(input).not.toHaveProperty("missionEnd");
	});

	it("requires renewalDate when the end is unknown", () => {
		expect(errorsOf({ endUnknown: true, missionEnd: "2027-03-31" })).toEqual({
			renewalDate: "Date obligatoire",
		});
	});

	it("applies the same date rules to renewalDate", () => {
		expect(errorsOf({ endUnknown: true, renewalDate: "2025-01-01" })).toEqual({
			renewalDate: "Date à partir du mardi 16 décembre 2025",
		});
	});

	it("reports date and number errors together", () => {
		expect(errorsOf({ signWeeks: "30" })).toEqual({
			missionEnd: "Date obligatoire",
			signWeeks: "Entre 1 et 26 semaines",
		});
	});
});
