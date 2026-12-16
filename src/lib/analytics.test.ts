import { describe, expect, it } from "vitest";
import { countUrl, withoutQuery } from "./analytics";

describe("withoutQuery", () => {
	it("drops the query string and the fragment", () => {
		expect(
			withoutQuery(
				"https://zefifi.github.io/prospecting-calculator/?e=2027-03-31&t=650#faq",
			),
		).toBe("https://zefifi.github.io/prospecting-calculator/");
	});

	it("returns an empty referrer for an empty or invalid value", () => {
		expect(withoutQuery("")).toBe("");
		expect(withoutQuery("not a url")).toBe("");
	});
});

describe("countUrl", () => {
	it("sends only the given parameters and a cache buster", () => {
		const url = new URL(
			countUrl("https://code.goatcounter.com/count", {
				p: "calcul-lance",
				e: "true",
			}),
		);
		expect(url.origin + url.pathname).toBe(
			"https://code.goatcounter.com/count",
		);
		expect([...url.searchParams.keys()]).toEqual(["p", "e", "rnd"]);
		expect(url.searchParams.get("p")).toBe("calcul-lance");
	});
});
