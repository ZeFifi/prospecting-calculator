import { describe, expect, it } from "vitest";
import type { IsoDate } from "./dates";
import { computePlan } from "./plan";
import type { Input } from "./types";

type Settings = Omit<Input, "endUnknown" | "missionEnd" | "renewalDate">;

const settings: Settings = {
	signWeeks: 4,
	startWeeks: 2,
	marginWeeks: 2,
	winOneIn: 3,
	proposalsOpen: 1,
	convOneIn: 2,
	convOpen: 1,
	dailyRate: 500,
};

function plan(changes: Partial<Settings> = {}, today: IsoDate = "2026-12-16") {
	return computePlan(
		{ endUnknown: false, missionEnd: "2027-03-31", ...settings, ...changes },
		today,
	);
}

describe("computePlan", () => {
	it("nominal", () => {
		const result = plan();
		expect(result).toMatchObject({
			latestOpen: "2027-02-17",
			restartDate: "2027-02-03",
			restartShown: "2027-02-01",
			signatureBy: "2027-03-17",
			endDate: "2027-03-31",
			state: "early",
			proposalsNeeded: 3,
			proposalsFor80: 4,
			convToOpen: 3,
			windowWeeks: 2,
			weeklyPace: 2,
			costIfWait: 15000,
		});
		expect(result.pAtLeastOne).toBeCloseTo(19 / 27, 12);
	});

	it("same week as restart", () => {
		expect(plan({}, "2027-02-02")).toMatchObject({
			state: "early",
			restartShown: "2027-02-02",
		});
	});

	it("in window", () => {
		expect(plan({}, "2027-02-10")).toMatchObject({
			state: "now",
			windowWeeks: 1,
			weeklyPace: 3,
			costIfWait: 15000,
		});
	});

	it("late", () => {
		expect(plan({}, "2027-03-01")).toMatchObject({
			state: "late",
			delayDays: 12,
			gapDays: 12,
			costGap: 4500,
		});
	});

	it("gap", () => {
		expect(plan({}, "2027-04-05")).toMatchObject({
			state: "gap",
			firstMissionBy: "2027-05-17",
		});
	});

	it("covered pipeline", () => {
		expect(plan({ proposalsOpen: 3 }).convToOpen).toBe(0);
	});

	it("certain win", () => {
		expect(plan({ winOneIn: 1 })).toMatchObject({
			proposalsNeeded: 1,
			pAtLeastOne: 1,
			proposalsFor80: 1,
		});
	});

	it("no margin", () => {
		expect(plan({ marginWeeks: 0 })).toMatchObject({
			restartDate: "2027-02-17",
			windowWeeks: 1,
			weeklyPace: 3,
		});
	});

	it("renewal", () => {
		expect(
			computePlan(
				{ endUnknown: true, renewalDate: "2027-02-28", ...settings },
				"2026-12-16",
			),
		).toMatchObject({
			endDate: "2027-02-28",
			latestOpen: "2027-01-17",
			restartDate: "2027-01-03",
			restartShown: "2026-12-28",
		});
	});
});

describe("state boundaries", () => {
	it("is now on restartDate and on latestOpen", () => {
		expect(plan({}, "2027-02-03").state).toBe("now");
		expect(plan({}, "2027-02-17").state).toBe("now");
	});

	it("is late the day after latestOpen and gap on the end date", () => {
		expect(plan({}, "2027-02-18").state).toBe("late");
		expect(plan({}, "2027-03-30").state).toBe("late");
		expect(plan({}, "2027-03-31").state).toBe("gap");
	});
});

describe("daily rate", () => {
	it("leaves costs undefined without a daily rate", () => {
		expect(plan({ dailyRate: undefined })).toMatchObject({
			costIfWait: undefined,
		});
		expect(plan({ dailyRate: undefined }, "2027-03-01")).toMatchObject({
			costGap: undefined,
		});
	});
});

describe("proposalsFor80", () => {
	it.each([
		[2, 3],
		[5, 8],
		[20, 32],
	])("1 in %i needs %i proposals", (winOneIn, expected) => {
		const result = plan({ winOneIn });
		expect(result.proposalsFor80).toBe(expected);
		const probability = (n: number) => 1 - (1 - 1 / winOneIn) ** n;
		expect(probability(expected)).toBeGreaterThanOrEqual(0.8);
		expect(probability(expected - 1)).toBeLessThan(0.8);
	});
});
