// @ts-check

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
	site: "https://zefifi.github.io",
	base: "/prospecting-calculator",
	output: "static",
	trailingSlash: "always",
	integrations: [sitemap(), react()],

	vite: {
		plugins: [tailwindcss()],
	},
});
