import { afterEach, describe, expect, it, vi } from "vitest";
import {
	addDays,
	addWeeks,
	compareDates,
	diffDays,
	formatDateFr,
	isoWeek,
	maxDate,
	mondayOfWeek,
	parseIsoDate,
	todayInParis,
} from "./dates";

describe("parseIsoDate", () => {
	it("accepts an existing date", () => {
		expect(parseIsoDate("2027-02-28")).toBe("2027-02-28");
		expect(parseIsoDate("2028-02-29")).toBe("2028-02-29");
	});

	it.each([
		"2027-02-30",
		"2027-02-29",
		"2027-13-01",
		"2027-00-10",
		"abc",
		"",
		"2027-2-3",
		"2027-02-28T00:00",
	])("rejects %j", (value) => {
		expect(parseIsoDate(value)).toBeNull();
	});
});

describe("addDays and addWeeks", () => {
	it("goes back six weeks across a month boundary", () => {
		expect(addWeeks("2027-03-31", -6)).toBe("2027-02-17");
	});

	it("crosses year and leap day boundaries", () => {
		expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
		expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
		expect(addDays("2028-03-01", -1)).toBe("2028-02-29");
	});
});

describe("diffDays", () => {
	it("counts whole days across the switch to summer time", () => {
		expect(diffDays("2027-03-27", "2027-03-29")).toBe(2);
	});

	it("counts whole days across the switch to winter time", () => {
		expect(diffDays("2027-10-30", "2027-11-01")).toBe(2);
	});

	it("is negative when the second date comes first", () => {
		expect(diffDays("2027-03-29", "2027-03-27")).toBe(-2);
	});
});

describe("mondayOfWeek", () => {
	it("returns the Monday of an ISO week", () => {
		expect(mondayOfWeek("2027-02-03")).toBe("2027-02-01");
	});

	it("returns a Monday unchanged", () => {
		expect(mondayOfWeek("2027-02-01")).toBe("2027-02-01");
	});

	it("treats Sunday as the last day of the week", () => {
		expect(mondayOfWeek("2027-01-03")).toBe("2026-12-28");
	});
});

describe("isoWeek", () => {
	it.each([
		["2026-12-28", 53],
		["2027-01-01", 53],
		["2027-01-03", 53],
		["2027-01-04", 1],
		["2026-06-15", 25],
		["2026-01-01", 1],
		["2025-12-29", 1],
		["2021-01-03", 53],
	] as const)("numbers %s as week %i", (date, week) => {
		expect(isoWeek(date)).toBe(week);
	});
});

describe("compareDates and maxDate", () => {
	it("orders dates chronologically", () => {
		expect(compareDates("2026-12-31", "2027-01-01")).toBe(-1);
		expect(compareDates("2027-01-01", "2026-12-31")).toBe(1);
		expect(compareDates("2027-01-01", "2027-01-01")).toBe(0);
	});

	it("returns the later date", () => {
		expect(maxDate("2026-12-31", "2027-01-01")).toBe("2027-01-01");
		expect(maxDate("2027-01-01", "2026-12-31")).toBe("2027-01-01");
	});
});

describe("todayInParis", () => {
	afterEach(() => {
		vi.unstubAllEnvs();
	});

	it("returns the Paris date when Paris is already on the next day", () => {
		expect(todayInParis(new Date("2026-12-31T23:30:00Z"))).toBe("2027-01-01");
		expect(todayInParis(new Date("2027-06-30T22:30:00Z"))).toBe("2027-07-01");
	});

	it("returns the Paris date when Paris is still on the previous day", () => {
		expect(todayInParis(new Date("2027-01-01T22:59:00Z"))).toBe("2027-01-01");
	});

	it.each(["America/Los_Angeles", "Pacific/Kiritimati", "UTC"])(
		"ignores the machine timezone %s",
		(tz) => {
			vi.stubEnv("TZ", tz);
			expect(todayInParis(new Date("2026-12-31T23:30:00Z"))).toBe("2027-01-01");
		},
	);
});

describe("formatDateFr", () => {
	it("writes the first day of the month as 1er", () => {
		expect(formatDateFr("2027-02-01")).toBe("lundi 1er février 2027");
	});

	it("writes other days as plain numbers", () => {
		expect(formatDateFr("2027-02-17")).toBe("mercredi 17 février 2027");
		expect(formatDateFr("2027-03-11")).toBe("jeudi 11 mars 2027");
	});
});
