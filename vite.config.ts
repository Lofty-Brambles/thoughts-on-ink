import devtoolsJson from "vite-plugin-devtools-json";
import { defineConfig } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";
import { sveltekit } from "@sveltejs/kit/vite";
import { FontaineTransform, type FontaineTransformOptions } from "fontaine";

const fontaineOptions: FontaineTransformOptions = {
	resolvePath: (id) => new URL(`./static/fonts${id}`, import.meta.url),
	fallbacks: {
		hyperlegible: ["Arial"],
		boorsok: ["Arial Black", "Arial"]
	}
};

export default defineConfig({
	plugins: [sveltekit(), devtoolsJson(), FontaineTransform.vite(fontaineOptions)],

	test: {
		expect: { requireAssertions: true },

		projects: [
			{
				extends: "./vite.config.ts",

				test: {
					name: "client",
					include: ["src/**/*.svelte.{test,spec}.{js,ts}"],
					exclude: ["src/lib/server/**"]
				}
			},

			{
				extends: "./vite.config.ts",

				test: {
					name: "server",
					environment: "node",
					include: ["src/**/*.{test,spec}.{js,ts}"],
					exclude: ["src/**/*.svelte.{test,spec}.{js,ts}"]
				}
			}
		]
	}
});
