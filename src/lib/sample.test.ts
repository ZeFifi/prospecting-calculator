import { describe, expect, it } from "vitest";

describe("test setup", () => {
	it("runs tests from src/lib", () => {
		expect(new Date("2026-01-01T00:00:00Z").getUTCFullYear()).toBe(2026);
	});
});
