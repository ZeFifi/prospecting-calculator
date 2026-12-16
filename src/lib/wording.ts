import { compareDates, formatDateFr, type IsoDate } from "./dates";
import type { Input, Plan } from "./types";

/** French count with its noun: 0 and 1 take the singular, 2 and more the plural. */
export function countOf(
	count: number,
	singular: string,
	plural = `${singular}s`,
): string {
	return `${count} ${count >= 2 ? plural : singular}`;
}

export function headline(plan: Plan): string {
	switch (plan.state) {
		case "early":
			return `Recommence à prospecter le ${formatDateFr(plan.restartShown)}. D'ici là, réveille une personne par semaine.`;
		case "now":
			return `C'est maintenant. Ouvre ${countOf(plan.weeklyPace, "échange")} par semaine jusqu'au ${formatDateFr(plan.latestOpen)}.`;
		case "late":
			return `Tu as ${countOf(plan.delayDays, "jour")} de retard. Creux probable : environ ${countOf(Math.ceil(plan.gapDays / 7), "semaine")}.`;
		case "gap":
			return `Le creux est déjà là. Première mission probable vers le ${formatDateFr(plan.firstMissionBy)}.`;
		default: {
			const exhaustive: never = plan;
			return exhaustive;
		}
	}
}

export function probabilityLine(plan: Plan): string {
	const percent = Math.round(plan.pAtLeastOne * 100);
	const chances = `${percent}\u00a0% de chances d'en signer au moins une`;
	return plan.proposalsFor80 === plan.proposalsNeeded
		? chances
		: `${chances}, vise ${plan.proposalsFor80} pour 80\u00a0%`;
}

const euros = new Intl.NumberFormat("fr-FR", {
	style: "currency",
	currency: "EUR",
	maximumFractionDigits: 0,
});

/** Lost income line, or `undefined` without a daily rate or in the `gap` state. */
export function costLine(plan: Plan): string | undefined {
	const note = "Manque à gagner estimé, en jours ouvrés, hors congés.";
	if (
		(plan.state === "early" || plan.state === "now") &&
		plan.costIfWait !== undefined
	) {
		return `Si tu attends la fin de mission pour t'y mettre : ${euros.format(plan.costIfWait)}. ${note}`;
	}
	if (plan.state === "late" && plan.costGap !== undefined) {
		return `Coût du creux probable : ${euros.format(plan.costGap)}. ${note}`;
	}
	return undefined;
}

export type TimelineStep = { date: IsoDate; label: string };

/** Key dates of the `early` and `now` states, in chronological order. */
export function timeline(plan: Plan, input: Input): TimelineStep[] {
	const restartToday = plan.restartShown === plan.today;
	const steps: TimelineStep[] = [
		{
			date: plan.today,
			label: restartToday
				? "Aujourd'hui : recommencer à prospecter"
				: "Aujourd'hui",
		},
		...(restartToday
			? []
			: [{ date: plan.restartShown, label: "Recommencer à prospecter" }]),
		{
			date: plan.latestOpen,
			label: "Dernier jour pour ouvrir de nouveaux échanges",
		},
		{ date: plan.signatureBy, label: "Signature au plus tard" },
		{
			date: plan.endDate,
			label: input.endUnknown ? "Point de renouvellement" : "Fin de mission",
		},
	];
	return steps.sort((a, b) => compareDates(a.date, b.date));
}
