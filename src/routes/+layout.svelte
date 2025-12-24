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
		document.documentElement.setAttribute("data-theme", setTheme || system);
	</${"script"}>`;
</script>

<svelte:head>
	<title>{page.data.title}</title>
	{@html rawThemeScript}
	<FontManager />
	<link rel="icon" href={favicon} />
	<SEO {...page.data.seoObject} />
</svelte:head>

{@render children()}
