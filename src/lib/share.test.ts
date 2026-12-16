import { describe, expect, it } from "vitest";
import { decodeInput, encodeInput, shareUrl } from "./share";
import type { Input } from "./types";
import { validateInput } from "./validate";

const today = "2026-12-16";

const settings: Omit<Input, "endUnknown" | "missionEnd" | "renewalDate"> = {
	signWeeks: 4,
	startWeeks: 1,
	marginWeeks: 2,
	winOneIn: 3,
	proposalsOpen: 0,
	convOneIn: 2,
	convOpen: 0,
	dailyRate: undefined,
};
const defaults: Input = {
	endUnknown: false,
	missionEnd: "2027-03-31",
	...settings,
};

function roundTrip(input: Input) {
	const result = validateInput(decodeInput(encodeInput(input), today), today);
	if (!result.ok) throw new Error(JSON.stringify(result.errors));
	return result.input;
}

describe("encodeInput", () => {
	it("writes only the end date when every other value is a default", () => {
		expect(encodeInput(defaults)).toBe("e=2027-03-31");
	});

	it("writes changed values with their short keys", () => {
		expect(
			encodeInput({
				...defaults,
				signWeeks: 6,
				startWeeks: 2,
				marginWeeks: 0,
				winOneIn: 5,
				proposalsOpen: 1,
				convOneIn: 3,
				convOpen: 4,
				dailyRate: 650,
			}),
		).toBe("e=2027-03-31&s=6&d=2&m=0&w=5&p=1&c=3&o=4&t=650");
	});

	it("writes the renewal date instead of the mission end", () => {
		expect(
			encodeInput({
				endUnknown: true,
				renewalDate: "2027-02-28",
				...settings,
			}),
		).toBe("u=1&r=2027-02-28");
	});
});

describe("round trip", () => {
	it.each<[string, Input]>([
		["defaults", defaults],
		[
			"every field changed",
			{
				endUnknown: false,
				missionEnd: "2027-06-30",
				signWeeks: 26,
				startWeeks: 12,
				marginWeeks: 8,
				winOneIn: 20,
				proposalsOpen: 50,
				convOneIn: 20,
				convOpen: 200,
				dailyRate: 0,
			},
		],
		[
			"renewable mission",
			{
				endUnknown: true,
				renewalDate: "2027-02-28",
				signWeeks: 1,
				startWeeks: 0,
				marginWeeks: 0,
				winOneIn: 1,
				proposalsOpen: 0,
				convOneIn: 1,
				convOpen: 0,
				dailyRate: 5000,
			},
		],
	])("keeps every value: %s", (_name, input) => {
		expect(roundTrip(input)).toEqual(input);
	});
});

describe("decodeInput", () => {
	it("ignores unknown keys", () => {
		expect(decodeInput("e=2027-03-31&x=1&utm_source=mail&s=6", today)).toEqual({
			endUnknown: false,
			missionEnd: "2027-03-31",
			signWeeks: "6",
		});
	});

	it("drops invalid values so their fields fall back to defaults", () => {
		const raw = decodeInput("e=2027-03-31&s=99&w=abc&t=-5&p=2", today);
		expect(raw).toEqual({
			endUnknown: false,
			missionEnd: "2027-03-31",
			proposalsOpen: "2",
		});
		expect(validateInput(raw, today)).toMatchObject({
			ok: true,
			input: {
				signWeeks: 4,
				winOneIn: 3,
				dailyRate: undefined,
				proposalsOpen: 2,
			},
		});
	});

	it("drops an invalid date and keeps the valid numbers", () => {
		expect(decodeInput("e=2027-02-30&s=6", today)).toEqual({
			endUnknown: false,
			signWeeks: "6",
		});
	});

	it("returns no value for an empty query string", () => {
		expect(decodeInput("", today)).toEqual({ endUnknown: false });
	});
});

describe("shareUrl", () => {
	it("replaces the query string and drops the fragment", () => {
		expect(
			shareUrl(
				{ ...defaults, signWeeks: 6 },
				"https://zefifi.github.io/prospecting-calculator/?e=2020-01-01&z=1#faq",
			),
		).toBe("https://zefifi.github.io/prospecting-calculator/?e=2027-03-31&s=6");
	});
});
