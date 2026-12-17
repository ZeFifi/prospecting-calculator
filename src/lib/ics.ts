import type { IsoDate } from "./dates";
import { shareUrl } from "./share";
import type { Input, Plan } from "./types";

/** Plans that still have dates ahead; only they get calendar reminders. */
export type ActionablePlan = Extract<Plan, { state: "early" | "now" | "late" }>;

const EVENT_HOUR = 9;
const EVENT_MINUTES = 30;
const MAX_LINE_OCTETS = 75;

const parisWallClock = new Intl.DateTimeFormat("en-GB", {
	timeZone: "Europe/Paris",
	hourCycle: "h23",
	year: "numeric",
	month: "numeric",
	day: "numeric",
	hour: "numeric",
	minute: "numeric",
});

/** UTC instant of a Paris wall-clock time, using the Paris offset of that date. */
function parisTimeToUtc(date: IsoDate, hour: number, minute: number): Date {
	const [year, month, day] = date.split("-").map(Number);
	const asIfUtc = Date.UTC(year, month - 1, day, hour, minute);
	const parts = Object.fromEntries(
		parisWallClock
			.formatToParts(asIfUtc)
			.map(({ type, value }) => [type, Number(value)]),
	);
	const parisWall = Date.UTC(
		parts.year,
		parts.month - 1,
		parts.day,
		parts.hour,
		parts.minute,
	);
	return new Date(asIfUtc - (parisWall - asIfUtc));
}

/** `20270201T080000Z` form of an instant. */
function icsDateTime(instant: Date): string {
	return `${instant.toISOString().slice(0, 19).replace(/[-:]/g, "")}Z`;
}

/** RFC 5545 TEXT escaping. */
function escapeText(text: string): string {
	return text
		.replace(/\\/g, "\\\\")
		.replace(/;/g, "\\;")
		.replace(/,/g, "\\,")
		.replace(/\r?\n/g, "\\n");
}

/** Folds a content line at 75 octets without splitting a UTF-8 character. */
function foldLine(line: string): string {
	const encoder = new TextEncoder();
	const lines: string[] = [];
	let current = "";
	let octets = 0;
	for (const char of line) {
		const size = encoder.encode(char).length;
		// Continuation lines start with a space, which counts toward the limit.
		if (octets + size > MAX_LINE_OCTETS) {
			lines.push(current);
			current = " ";
			octets = 1;
		}
		current += char;
		octets += size;
	}
	lines.push(current);
	return lines.join("\r\n");
}

type CalendarEvent = { id: string; date: IsoDate; summary: string };

/**
 * iCalendar file with 09:00–09:30 Paris reminders for the restart and the last
 * day to open conversations; once that day has passed (`late`), for the restart
 * today and the end of the mission. Descriptions end with the shareable link
 * built from `input` on `pageUrl`.
 */
export function buildIcs(
	plan: ActionablePlan,
	input: Input,
	pageUrl: string,
): string {
	const events: CalendarEvent[] =
		plan.state === "late"
			? [
					{
						id: "restart",
						date: plan.today,
						summary: "Recommencer à prospecter",
					},
					{
						id: "end",
						date: plan.endDate,
						summary: input.endUnknown
							? "Point de renouvellement"
							: "Fin de mission",
					},
				]
			: [
					...(plan.state === "early"
						? [
								{
									id: "restart",
									date: plan.restartShown,
									summary: "Recommencer à prospecter",
								},
							]
						: []),
					{
						id: "latest-open",
						date: plan.latestOpen,
						summary: "Dernier jour pour ouvrir de nouveaux échanges",
					},
				];
	const description = [
		`Propositions à avoir en cours : ${plan.proposalsNeeded}`,
		`Échanges à ouvrir : ${plan.convToOpen}`,
		`Échanges par semaine : ${plan.weeklyPace}`,
		"",
		`Ton plan : ${shareUrl(input, pageUrl)}`,
	].join("\n");
	const stamp = icsDateTime(parisTimeToUtc(plan.today, 0, 0));

	const lines = [
		"BEGIN:VCALENDAR",
		"VERSION:2.0",
		"PRODID:-//zefifi//prospecting-calculator//FR",
		"CALSCALE:GREGORIAN",
		"METHOD:PUBLISH",
		...events.flatMap(({ id, date, summary }) => {
			const start = parisTimeToUtc(date, EVENT_HOUR, 0);
			const end = new Date(start.getTime() + EVENT_MINUTES * 60_000);
			return [
				"BEGIN:VEVENT",
				`UID:${id}-${date}@zefifi.github.io`,
				`DTSTAMP:${stamp}`,
				`DTSTART:${icsDateTime(start)}`,
				`DTEND:${icsDateTime(end)}`,
				`SUMMARY:${escapeText(summary)}`,
				`DESCRIPTION:${escapeText(description)}`,
				"END:VEVENT",
			];
		}),
		"END:VCALENDAR",
	];
	return `${lines.map(foldLine).join("\r\n")}\r\n`;
}
