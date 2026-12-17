/**
 * Calendar dates without time of day, as `YYYY-MM-DD` strings.
 *
 * All arithmetic runs on UTC midnight timestamps, so daylight saving changes
 * and the machine timezone never shift a date. Local-time `Date` methods
 * (`getDate`, `setDate`, …) are never used.
 */
export type IsoDate = `${number}-${number}-${number}`;

const DAY_MS = 86_400_000;
const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

const parisDateParts = new Intl.DateTimeFormat("en-GB", {
	timeZone: "Europe/Paris",
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
});

const frenchLongDate = new Intl.DateTimeFormat("fr-FR", {
	timeZone: "UTC",
	weekday: "long",
	day: "numeric",
	month: "long",
	year: "numeric",
});

function toTimestamp(date: IsoDate): number {
	const [year, month, day] = date.split("-").map(Number);
	return Date.UTC(year, month - 1, day);
}

function fromTimestamp(timestamp: number): IsoDate {
	const date = new Date(timestamp);
	return toIsoDate(
		date.getUTCFullYear(),
		date.getUTCMonth() + 1,
		date.getUTCDate(),
	);
}

function toIsoDate(year: number, month: number, day: number): IsoDate {
	const yyyy = String(year).padStart(4, "0");
	const mm = String(month).padStart(2, "0");
	const dd = String(day).padStart(2, "0");
	return `${yyyy}-${mm}-${dd}` as IsoDate;
}

/** Returns the date when `value` is an existing calendar date, `null` otherwise. */
export function parseIsoDate(value: string): IsoDate | null {
	const match = ISO_DATE.exec(value);
	if (!match) return null;
	const year = Number(match[1]);
	const month = Number(match[2]);
	const day = Number(match[3]);
	const date = new Date(Date.UTC(year, month - 1, day));
	if (
		date.getUTCFullYear() !== year ||
		date.getUTCMonth() !== month - 1 ||
		date.getUTCDate() !== day
	) {
		return null;
	}
	return toIsoDate(year, month, day);
}

export function addDays(date: IsoDate, days: number): IsoDate {
	return fromTimestamp(toTimestamp(date) + days * DAY_MS);
}

export function addWeeks(date: IsoDate, weeks: number): IsoDate {
	return addDays(date, weeks * 7);
}

/** Number of days from `from` to `to`, negative when `to` comes first. */
export function diffDays(from: IsoDate, to: IsoDate): number {
	return Math.round((toTimestamp(to) - toTimestamp(from)) / DAY_MS);
}

/** Monday of the ISO week (Monday to Sunday) holding `date`. */
export function mondayOfWeek(date: IsoDate): IsoDate {
	const weekday = new Date(toTimestamp(date)).getUTCDay();
	return addDays(date, -((weekday + 6) % 7));
}

/** ISO-8601 week number: week 1 holds the year's first Thursday. */
export function isoWeek(date: IsoDate): number {
	const thursday = addDays(mondayOfWeek(date), 3);
	const januaryFirst = `${thursday.slice(0, 4)}-01-01` as IsoDate;
	return Math.floor(diffDays(januaryFirst, thursday) / 7) + 1;
}

export function compareDates(a: IsoDate, b: IsoDate): -1 | 0 | 1 {
	if (a === b) return 0;
	return a < b ? -1 : 1;
}

export function maxDate(a: IsoDate, b: IsoDate): IsoDate {
	return compareDates(a, b) >= 0 ? a : b;
}

/** Calendar date in Paris at the instant `now`, whatever the machine timezone. */
export function todayInParis(now: Date = new Date()): IsoDate {
	const parts = parisDateParts.formatToParts(now);
	const part = (type: Intl.DateTimeFormatPartTypes) =>
		Number(parts.find((p) => p.type === type)?.value);
	return toIsoDate(part("year"), part("month"), part("day"));
}

/** French long date, e.g. `lundi 1er février 2027`. */
export function formatDateFr(date: IsoDate): string {
	return frenchLongDate
		.formatToParts(toTimestamp(date))
		.map((p) => (p.type === "day" && p.value === "1" ? "1er" : p.value))
		.join("");
}
