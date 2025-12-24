<link rel="preload" href="fonts/hyperlegible.woff2" as="font" type="font/woff2" crossorigin="" />
<link rel="preload" href="fonts/boorsok.woff2" as="font" type="font/woff2" crossorigin="" />

<style>
	@font-face {
		font-family: "hyperlegible";
		src: url("/fonts/hyperlegible.woff2") format("woff2");
		font-display: swap;
	}

	@font-face {
		font-family: "boorsok";
		src: url("/fonts/boorsok.woff2") format("woff2");
		font-display: swap;
	}

	/* @TODO: Check this fontaine generation */
	:root {
		--font-hyperlegible:
			"hyperlegible", "hyperlegible fallback", system-ui, -apple-system, BlinkMacSystemFont,
			Segoe UI, Arial, Noto Sans, sans-serif;
		--font-boorsok:
			"boorsok", "boorsok fallback", system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Arial,
			Noto Sans, sans-serif;
		--fonts-mono:
			ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New",
			monospace;
	}
</style>
