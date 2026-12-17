import { describe, expect, it } from "vitest";
import type { IsoDate } from "./dates";
import { type ActionablePlan, buildIcs } from "./ics";
import { computePlan } from "./plan";
import type { Input } from "./types";

const input: Input = {
	endUnknown: false,
	missionEnd: "2027-03-31",
	signWeeks: 4,
	startWeeks: 2,
	marginWeeks: 2,
	winOneIn: 3,
	proposalsOpen: 1,
	convOneIn: 2,
	convOpen: 1,
	dailyRate: 500,
};
const pageUrl = "https://zefifi.github.io/prospecting-calculator/";

function actionable(planInput: Input, today: IsoDate): ActionablePlan {
	const plan = computePlan(planInput, today);
	if (plan.state !== "early" && plan.state !== "now") {
		throw new Error(`unexpected state ${plan.state}`);
	}
	return plan;
}

/** Reverses line folding (RFC 5545 §3.1). */
function unfold(ics: string): string[] {
	return ics.replace(/\r\n /g, "").split("\r\n");
}

function events(ics: string): string[][] {
	const lines = unfold(ics);
	const result: string[][] = [];
	let current: string[] | undefined;
	for (const line of lines) {
		if (line === "BEGIN:VEVENT") current = [];
		else if (line === "END:VEVENT" && current) {
			result.push(current);
			current = undefined;
		} else current?.push(line);
	}
	return result;
}

describe("buildIcs", () => {
	it("creates two 09:00 Paris events in the early state", () => {
		const ics = buildIcs(actionable(input, "2026-12-16"), input, pageUrl);
		const [restart, latestOpen] = events(ics);
		expect(restart).toEqual(
			expect.arrayContaining([
				"UID:restart-2027-02-01@zefifi.github.io",
				"DTSTAMP:20261215T230000Z",
				"DTSTART:20270201T080000Z",
				"DTEND:20270201T083000Z",
				"SUMMARY:Recommencer à prospecter",
			]),
		);
		expect(latestOpen).toEqual(
			expect.arrayContaining([
				"UID:latest-open-2027-02-17@zefifi.github.io",
				"DTSTART:20270217T080000Z",
				"DTEND:20270217T083000Z",
				"SUMMARY:Dernier jour pour ouvrir de nouveaux échanges",
			]),
		);
	});

	it("creates only the latest-open event in the now state", () => {
		const ics = buildIcs(actionable(input, "2027-02-10"), input, pageUrl);
		const all = events(ics);
		expect(all).toHaveLength(1);
		expect(all[0]).toContain("UID:latest-open-2027-02-17@zefifi.github.io");
	});

	it("creates the restart and the end events once it is late", () => {
		const plan = computePlan(input, "2027-03-01");
		if (plan.state !== "late")
			throw new Error(`unexpected state ${plan.state}`);
		const all = events(buildIcs(plan, input, pageUrl));
		expect(all).toHaveLength(2);
		expect(all[0]).toEqual(
			expect.arrayContaining([
				"UID:restart-2027-03-01@zefifi.github.io",
				"DTSTART:20270301T080000Z",
				"SUMMARY:Recommencer à prospecter",
			]),
		);
		expect(all[1]).toEqual(
			expect.arrayContaining([
				"UID:end-2027-03-31@zefifi.github.io",
				"DTSTART:20270331T070000Z",
				"SUMMARY:Fin de mission",
			]),
		);
	});

	it("uses the summer offset for summer dates", () => {
		const summer: Input = { ...input, missionEnd: "2027-09-30" };
		const ics = buildIcs(actionable(summer, "2026-12-16"), summer, pageUrl);
		const [restart] = events(ics);
		expect(restart).toContain("DTSTART:20270802T070000Z");
	});

	it("lists the figures and ends the description with the shareable link", () => {
		const ics = buildIcs(actionable(input, "2026-12-16"), input, pageUrl);
		const description = events(ics)[0].find((line) =>
			line.startsWith("DESCRIPTION:"),
		);
		expect(description).toBe(
			"DESCRIPTION:Propositions à avoir en cours : 3\\nÉchanges à ouvrir : 3\\nÉchanges par semaine : 2\\n\\nTon plan : https://zefifi.github.io/prospecting-calculator/?e=2027-03-31&d=2&p=1&o=1&t=500",
		);
	});

	it("escapes commas and semicolons", () => {
		const ics = buildIcs(
			actionable(input, "2026-12-16"),
			input,
			"https://example.com/a,b;c/",
		);
		expect(unfold(ics).join("\n")).toContain(
			"Ton plan : https://example.com/a\\,b\\;c/?e=",
		);
	});

	it("folds every line at 75 octets with CRLF and a leading space", () => {
		const ics = buildIcs(actionable(input, "2026-12-16"), input, pageUrl);
		expect(ics.endsWith("\r\n")).toBe(true);
		expect(ics.replace(/\r\n/g, "")).not.toContain("\n");
		const encoder = new TextEncoder();
		const physical = ics.slice(0, -2).split("\r\n");
		for (const line of physical) {
			expect(encoder.encode(line).length).toBeLessThanOrEqual(75);
		}
		expect(physical.some((line) => line.startsWith(" "))).toBe(true);
		// Folding never splits a multi-byte character.
		expect(unfold(ics).join("")).not.toContain("\uFFFD");
		expect(unfold(ics).join("\n")).toContain("Échanges par semaine : 2");
	});
});
