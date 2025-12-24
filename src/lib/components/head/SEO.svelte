<script module lang="ts">
	import type { Props as OgpArticleTagsProps } from "$lib/components/head/OgpArticleTags.svelte";

	export interface Props {
		ogpSitename: string;
		ogpBase: Record<"title" | "type" | "description", string>;
		ogpImage: Record<"url" | "alt" | "type", string>;
		ogpArticle?: OgpArticleTagsProps;
	}
</script>

<script lang="ts">
	import { page } from "$app/state";
  import OgpArticleTags from "$lib/components/head/OgpArticleTags.svelte";

	const { ogpSitename, ogpBase, ogpImage, ogpArticle }: Props = $props();
	const cleanedPath =
		page.url.pathname.length > 1 ? page.url.pathname.slice(0, -1) : page.url.pathname;
</script>

<!-- @TODO: Check this -->
<link rel="canonical" href={`${page.url.origin}${cleanedPath}`} />
<!-- @TODO: fix sitemap.xml/+server.ts -->
<link rel="sitemap" href="/sitemap-index.xml" />
<!-- <link
	rel="alternate"
	href={`${Astro.url.origin}/rss.xml`}
	type="application/rss+xml"
	title={`${OGP_SITENAME} - RSS`}
/> -->

<meta name="description" content={ogpBase.description} />
<!-- @TODO: fix robots.txt along with super-sitemap -->
<meta name="robots" content="index, follow" />

<meta name="og:site_name" content={ogpSitename} />
<meta name="og:title" content={`${ogpSitename} - ${ogpBase.title}`} />
<meta name="og:type" content={ogpBase.type} />
<meta name="og:url" content={`${page.url.origin}${cleanedPath}`} />

<meta property="og:image" content={ogpImage.url} />
<meta property="og:image:type" content={ogpImage.type} />
<meta property="og:image:alt" content={ogpImage.alt} />

{#if ogpArticle}
	<OgpArticleTags {...ogpArticle} />
{/if}
