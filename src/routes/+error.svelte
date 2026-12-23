<script lang="ts">
	import { page } from '$app/state';
	import Icon from '#lib/components/Icon.svelte';

	const isNotFound = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{page.status} — {isNotFound ? 'Page not found' : 'Something went wrong'} · Nabiel Makareem</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="container-x relative flex min-h-[82vh] flex-col items-center justify-center pt-32 pb-20 text-center">
	<div class="hero-grid-bg" aria-hidden="true"></div>
	<p class="font-mono text-sm font-medium tracking-[0.25em] text-lime">{page.status}</p>
	<h1 class="mt-5 max-w-3xl font-display text-4xl leading-[1] font-extrabold tracking-tight sm:text-6xl">
		{#if isNotFound}
			Looks like this page <span class="gradient-text">got lost.</span>
		{:else}
			Something went <span class="gradient-text">sideways.</span>
		{/if}
	</h1>
	<p class="mt-6 max-w-md text-base leading-relaxed text-muted">
		{#if isNotFound}
			The page you are looking for does not exist, was moved, or is still an idea in progress.
		{:else}
			An unexpected error occurred. Try heading back home — or reach out if it keeps happening.
		{/if}
	</p>
	<div class="mt-9 flex flex-wrap justify-center gap-3">
		<a href="/" class="btn btn-primary">
			<Icon name="arrow-left" size={16} />
			Back to home
		</a>
		<a href="/work" class="btn btn-ghost">
			Browse my work
			<Icon name="arrow-up-right" size={16} />
		</a>
	</div>
</section>
