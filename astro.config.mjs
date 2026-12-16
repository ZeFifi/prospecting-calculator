// @ts-check
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

export default defineConfig({
	site: "https://zefifi.github.io",
	base: "/prospecting-calculator",
	output: "static",
	trailingSlash: "always",
	integrations: [sitemap()],
});
