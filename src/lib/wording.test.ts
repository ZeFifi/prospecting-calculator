import { describe, expect, it } from "vitest";
import { computePlan } from "./plan";
import type { Input } from "./types";
import {
	agree,
	costParts,
	countOf,
	headline,
	probabilityLine,
	timeline,
} from "./wording";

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

describe("agree", () => {
	it("keeps the noun singular for 0 and 1", () => {
		expect(agree(0, "proposition")).toBe("proposition");
		expect(agree(1, "proposition")).toBe("proposition");
		expect(agree(2, "proposition")).toBe("propositions");
		expect(agree(1, "Échange")).toBe("Échange");
	});
});

describe("countOf", () => {
	it("uses the singular for 0 and 1 and the plural from 2", () => {
		expect(countOf(1, "semaine")).toBe("1 semaine");
		expect(countOf(1, "jour")).toBe("1 jour");
		expect(countOf(1, "échange")).toBe("1 échange");
		expect(countOf(0, "échange")).toBe("0 échange");
		expect(countOf(2, "semaine")).toBe("2 semaines");
	});
});

describe("headline", () => {
	it("early", () => {
		expect(headline(computePlan(input, "2026-12-16"))).toBe(
			"Recommence à prospecter le lundi 1er février 2027. D'ici là, réveille une personne par semaine.",
		);
	});

	it("now", () => {
		expect(headline(computePlan(input, "2027-02-10"))).toBe(
			"C'est maintenant. Ouvre 3 échanges par semaine jusqu'au mercredi 17 février 2027.",
		);
	});

	it("late", () => {
		expect(headline(computePlan(input, "2027-03-01"))).toBe(
			"Tu as 12 jours de retard. Creux probable : environ 2 semaines.",
		);
	});

	it("late by one day, one week of gap", () => {
		expect(headline(computePlan(input, "2027-02-18"))).toBe(
			"Tu as 1 jour de retard. Creux probable : environ 1 semaine.",
		);
	});

	it("gap", () => {
		expect(headline(computePlan(input, "2027-04-05"))).toBe(
			"Le creux est déjà là. Première mission probable vers le lundi 17 mai 2027.",
		);
	});

	it("now with a pace of one conversation", () => {
		expect(headline(computePlan({ ...input, convOpen: 3 }, "2027-02-10"))).toBe(
			"C'est maintenant. Ouvre 1 échange par semaine jusqu'au mercredi 17 février 2027.",
		);
	});
});

describe("probabilityLine", () => {
	it("aims for the 80 % count when it is higher", () => {
		expect(probabilityLine(computePlan(input, "2026-12-16"))).toBe(
			"70\u00a0% de chances d'en signer au moins une, vise 4 pour 80\u00a0%",
		);
	});

	it("drops the second half when the needed count already reaches 80 %", () => {
		expect(
			probabilityLine(computePlan({ ...input, winOneIn: 1 }, "2026-12-16")),
		).toBe("100\u00a0% de chances d'en signer au moins une");
	});
});

describe("costParts", () => {
	const note = "Manque à gagner estimé, en jours ouvrés, hors congés.";

	it("shows the cost of waiting before the window closes", () => {
		const cost = costParts(computePlan(input, "2026-12-16"));
		expect(cost).toMatchObject({
			label: "Si tu attends la fin de mission pour t'y mettre",
			amount: "15\u202f000\u00a0€",
			note,
		});
		expect(cost?.method.join(" ")).toContain(
			"semaines de signature + semaines de démarrage",
		);
	});

	it("shows the cost of the gap when late", () => {
		const cost = costParts(computePlan(input, "2027-03-01"));
		expect(cost).toMatchObject({
			label: "Coût du creux probable",
			amount: "4\u202f500\u00a0€",
			note,
		});
		expect(cost?.method.join(" ")).toContain("jours ouvrés du creux");
	});

	it("is absent without a daily rate or once the gap is there", () => {
		expect(
			costParts(computePlan({ ...input, dailyRate: undefined }, "2026-12-16")),
		).toBeUndefined();
		expect(costParts(computePlan(input, "2027-04-05"))).toBeUndefined();
	});
});

describe("timeline", () => {
	it("lists the key dates in chronological order", () => {
		const plan = computePlan(input, "2026-12-16");
		expect(timeline(plan, input)).toEqual([
			{ date: "2026-12-16", label: "Aujourd'hui" },
			{ date: "2027-02-01", label: "Recommencer à prospecter" },
			{
				date: "2027-02-17",
				label: "Dernier jour pour ouvrir de nouveaux échanges",
			},
			{ date: "2027-03-17", label: "Signature au plus tard" },
			{ date: "2027-03-31", label: "Fin de mission" },
		]);
	});

	it("merges today and the restart date when they coincide", () => {
		const steps = timeline(computePlan(input, "2027-02-10"), input);
		expect(steps.slice(0, 2)).toEqual([
			{ date: "2027-02-10", label: "Aujourd'hui : recommencer à prospecter" },
			{
				date: "2027-02-17",
				label: "Dernier jour pour ouvrir de nouveaux échanges",
			},
		]);
	});

	it("lists what is left once the window to open conversations has closed", () => {
		const plan = computePlan(input, "2027-03-01");
		if (plan.state !== "late")
			throw new Error(`unexpected state ${plan.state}`);
		expect(timeline(plan, input)).toEqual([
			{ date: "2027-03-01", label: "Aujourd'hui : recommencer à prospecter" },
			{ date: "2027-03-17", label: "Signature au plus tard" },
			{ date: "2027-03-31", label: "Fin de mission" },
			{ date: "2027-04-12", label: "Première mission probable" },
		]);
	});

	it("drops the signature deadline once it has passed", () => {
		const plan = computePlan(input, "2027-03-20");
		if (plan.state !== "late")
			throw new Error(`unexpected state ${plan.state}`);
		expect(timeline(plan, input).map(({ label }) => label)).toEqual([
			"Aujourd'hui : recommencer à prospecter",
			"Fin de mission",
			"Première mission probable",
		]);
	});

	it("names the end date a renewal point for a renewable mission", () => {
		const renewal: Input = {
			...input,
			endUnknown: true,
			renewalDate: "2027-02-28",
		};
		const steps = timeline(computePlan(renewal, "2026-12-16"), renewal);
		expect(steps.at(-1)).toEqual({
			date: "2027-02-28",
			label: "Point de renouvellement",
		});
	});
});
