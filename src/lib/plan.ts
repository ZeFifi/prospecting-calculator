import {
	addWeeks,
	compareDates,
	diffDays,
	type IsoDate,
	maxDate,
	mondayOfWeek,
} from "./dates";
import type { Input, Plan } from "./types";

const TARGET_PROBABILITY_PERCENT = 80n;

/**
 * Smallest number of proposals whose probability of at least one signature
 * reaches 80 %, with a "1 in winOneIn" success rate.
 * Compares `((w - 1) / w) ^ n <= 20 %` on integers to avoid float rounding.
 */
function proposalsFor80(winOneIn: number): number {
	const w = BigInt(winOneIn);
	let n = 1;
	while (
		100n * (w - 1n) ** BigInt(n) >
		(100n - TARGET_PROBABILITY_PERCENT) * w ** BigInt(n)
	) {
		n += 1;
	}
	return n;
}

/** Pure computation of the prospecting plan: no clock, DOM or network access. */
export function computePlan(input: Input, today: IsoDate): Plan {
	const endDate = input.endUnknown ? input.renewalDate : input.missionEnd;
	const leadWeeks = input.signWeeks + input.startWeeks;
	const latestOpen = addWeeks(endDate, -leadWeeks);
	const restartDate = addWeeks(latestOpen, -input.marginWeeks);
	const proposalsNeeded = input.winOneIn;
	const convToOpen = Math.max(
		0,
		(proposalsNeeded - input.proposalsOpen) * input.convOneIn - input.convOpen,
	);
	const windowWeeks = Math.max(
		1,
		Math.ceil(diffDays(maxDate(today, restartDate), latestOpen) / 7),
	);

	const base = {
		today,
		endDate,
		latestOpen,
		restartDate,
		restartShown: maxDate(today, mondayOfWeek(restartDate)),
		signatureBy: addWeeks(endDate, -input.startWeeks),
		proposalsNeeded,
		pAtLeastOne: 1 - (1 - 1 / input.winOneIn) ** proposalsNeeded,
		proposalsFor80: proposalsFor80(input.winOneIn),
		convToOpen,
		windowWeeks,
		weeklyPace: Math.ceil(convToOpen / windowWeeks),
	};
	const { dailyRate } = input;
	const firstMissionIfStartingToday = addWeeks(today, leadWeeks);

	if (compareDates(today, latestOpen) <= 0) {
		return {
			...base,
			state: compareDates(today, restartDate) < 0 ? "early" : "now",
			costIfWait:
				dailyRate === undefined ? undefined : dailyRate * 5 * leadWeeks,
		};
	}
	if (compareDates(today, endDate) < 0) {
		const gapDays = diffDays(endDate, firstMissionIfStartingToday);
		return {
			...base,
			state: "late",
			delayDays: diffDays(latestOpen, today),
			gapDays,
			firstMissionBy: firstMissionIfStartingToday,
			costGap:
				dailyRate === undefined
					? undefined
					: dailyRate * Math.round((gapDays * 5) / 7),
		};
	}
	return { ...base, state: "gap", firstMissionBy: firstMissionIfStartingToday };
}
