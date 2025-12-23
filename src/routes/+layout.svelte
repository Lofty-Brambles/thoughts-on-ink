<script lang="ts">
	import type { Snippet } from "svelte";

	import FontManager from "$lib/components/head/FontManager.svelte";
	import SEO from "$lib/components/head/SEO.svelte";
	import favicon from "$lib/assets/favicon.svg";

	import { page } from "$app/state";

	const { children }: { children: Snippet } = $props();

	const rawThemeScript = `<script>
		const setTheme = localStorage.getItem("base:theme");
		const system = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
		const theme = setTheme || system;

		document.documentElement.classList.remove("light", "dark");
		document.documentElement.classList.add(theme);
		document.documentElement.setAttribute("data-theme", theme);
	</${"script"}>`;
</script>

<svelte:head>
	<title>{page.data.title}</title>
	{@html rawThemeScript}
	<FontManager />
	<link rel="icon" href={favicon} />
	<SEO />
</svelte:head>

{@render children()}
