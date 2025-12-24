<script module lang="ts">
	export interface Props {
		publishedTime: Date;
		modifiedTime?: Date;
		expirationTime?: Date;
		authors: string[];
		section: string;
		tags?: string[];
	}
</script>

<script lang="ts">
	const { section, authors, tags, publishedTime, modifiedTime, expirationTime }: Props = $props();
</script>

<meta property="article:section" content={section} />

{#each authors as author}
	<meta name="article:author" content={author} />
{/each}

{#if tags}
	{#each tags as tag}
		<meta name="article:tag" content={tag} />
	{/each}
{/if}

<meta property="og:article:published_time" content={publishedTime.toISOString()} />

{#if modifiedTime}
	<meta property="og:article:modified_time" content={modifiedTime.toISOString()} />
{/if}

{#if expirationTime}
	<meta property="og:article:expiration_time" content={expirationTime.toISOString()} />
{/if}
