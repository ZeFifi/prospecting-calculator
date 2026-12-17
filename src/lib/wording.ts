import { compareDates, formatDateFr, type IsoDate } from "./dates";
import type { Input, Plan } from "./types";

/** French agreement: 0 and 1 take the singular, 2 and more the plural. */
export function agree(
	count: number,
	singular: string,
	plural = `${singular}s`,
): string {
	return count >= 2 ? plural : singular;
}

/** French count with its noun. */
export function countOf(
	count: number,
	singular: string,
	plural = `${singular}s`,
): string {
	return `${count} ${agree(count, singular, plural)}`;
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

const COST_NOTE = "Manque à gagner estimé, en jours ouvrés, hors congés.";

const COST_METHOD_CAVEAT =
	"C'est une estimation : elle ne tient compte ni de tes congés ni des jours fériés.";

const WAIT_METHOD = [
	"Entre ton premier échange et ton premier jour facturé, il s'écoule ton délai de signature, puis ton délai de démarrage. Pendant ces semaines, aucun jour n'est facturé.",
	"Si tu attends la fin de ta mission pour t'y mettre, elles tombent après elle : c'est ce que tu perds.",
	"Le calcul : TJM × 5 jours ouvrés × (semaines de signature + semaines de démarrage).",
	COST_METHOD_CAVEAT,
];

const GAP_METHOD = [
	"Si tu t'y mets aujourd'hui, ta première mission commencera après ton délai de signature et ton délai de démarrage. Ta mission actuelle se termine avant : l'écart entre les deux est le creux probable.",
	"Le calcul : TJM × jours ouvrés du creux. Les jours ouvrés sont estimés à 5 pour 7 jours calendaires, arrondis au plus proche.",
	COST_METHOD_CAVEAT,
];

/** Lost income as a label, an amount, a caveat and the paragraphs explaining the calculation, or `undefined` without a daily rate or in the `gap` state. */
export function costParts(
	plan: Plan,
):
	| { label: string; amount: string; note: string; method: string[] }
	| undefined {
	if (
		(plan.state === "early" || plan.state === "now") &&
		plan.costIfWait !== undefined
	) {
		return {
			label: "Si tu attends la fin de mission pour t'y mettre",
			amount: euros.format(plan.costIfWait),
			note: COST_NOTE,
			method: WAIT_METHOD,
		};
	}
	if (plan.state === "late" && plan.costGap !== undefined) {
		return {
			label: "Coût du creux probable",
			amount: euros.format(plan.costGap),
			note: COST_NOTE,
			method: GAP_METHOD,
		};
	}
	return undefined;
}

export type TimelineStep = { date: IsoDate; label: string };

/** Key dates of the `early`, `now` and `late` states, in chronological order. */
export function timeline(plan: Plan, input: Input): TimelineStep[] {
	const endStep: TimelineStep = {
		date: plan.endDate,
		label: input.endUnknown ? "Point de renouvellement" : "Fin de mission",
	};
	if (plan.state === "late") {
		// The window to open conversations in time has closed: what remains is to start now.
		const steps: TimelineStep[] = [
			{ date: plan.today, label: "Aujourd'hui : recommencer à prospecter" },
			endStep,
			{ date: plan.firstMissionBy, label: "Première mission probable" },
		];
		if (compareDates(plan.signatureBy, plan.today) >= 0) {
			steps.push({ date: plan.signatureBy, label: "Signature au plus tard" });
		}
		return steps.sort((a, b) => compareDates(a.date, b.date));
	}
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
		endStep,
	];
	return steps.sort((a, b) => compareDates(a.date, b.date));
}
