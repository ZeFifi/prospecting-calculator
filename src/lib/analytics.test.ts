import { describe, expect, it } from "vitest";
import { captureBody, withoutQuery } from "./analytics";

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

describe("captureBody", () => {
	it("sends only the given properties, with no person profile and no geoip", () => {
		const body = JSON.parse(
			captureBody("phc_key", "calcul-lance", "id-1", { title: "Calcul" }),
		);
		expect(body).toEqual({
			api_key: "phc_key",
			event: "calcul-lance",
			distinct_id: "id-1",
			properties: {
				title: "Calcul",
				$process_person_profile: false,
				$geoip_disable: true,
			},
		});
	});
});
