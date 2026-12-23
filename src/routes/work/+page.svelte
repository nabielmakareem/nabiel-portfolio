<script lang="ts">
	import { reveal, revealDelay } from '#lib/actions/reveal';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import { projects, projectCategories } from '#lib/data/projects';
	import type { ProjectCategory } from '#lib/data/projects';

	let filter = $state<'All' | ProjectCategory>('All');

	const filtered = $derived(
		filter === 'All' ? projects : projects.filter((project) => project.category === filter)
	);

	const counts = $derived(
		Object.fromEntries(
			projectCategories.map((category) => [
				category,
				category === 'All'
					? projects.length
					: projects.filter((project) => project.category === category).length
			])
		) as Record<'All' | ProjectCategory, number>
	);
</script>

<svelte:head>
	<title>Work — Selected projects · Nabiel Makareem</title>
	<meta
		name="description"
		content="Selected work by Nabiel Makareem — Web3 interfaces, web apps, and UI/UX projects built with SvelteKit, TypeScript, Spring Boot, and a lot of care."
	/>
	<meta property="og:title" content="Work — Selected projects · Nabiel Makareem" />
	<meta
		property="og:description"
		content="Web3 interfaces, web apps, and UI/UX projects — from first pixel to final deploy."
	/>
	<meta property="og:type" content="website" />
</svelte:head>

<section class="relative overflow-hidden pt-36 pb-14 md:pt-44 md:pb-16">
	<div class="hero-grid-bg" aria-hidden="true"></div>
	<div class="hero-glow-violet" aria-hidden="true"></div>

	<div class="container-x relative">
		<p class="eyebrow">Portfolio</p>
		<h1
			class="mt-6 max-w-4xl font-display text-[clamp(2.9rem,8vw,5.8rem)] leading-[0.92] font-extrabold tracking-[-0.04em]"
		>
			Work that <span class="gradient-text">works.</span>
		</h1>
		<div class="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
			<p class="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
				A selection of self-initiated concepts and builds across Web3, web apps, and interface design.
				Every project starts with a real problem and ends with something people can actually use.
			</p>
			<dl class="flex shrink-0 gap-8">
				<div>
					<dd class="font-display text-3xl font-extrabold tracking-tight text-lime">
						{projects.length}
					</dd>
					<dt class="mt-1 font-mono text-[0.68rem] tracking-[0.16em] text-muted uppercase">
						Projects
					</dt>
				</div>
				<div>
					<dd class="font-display text-3xl font-extrabold tracking-tight text-lime">3</dd>
					<dt class="mt-1 font-mono text-[0.68rem] tracking-[0.16em] text-muted uppercase">
						Disciplines
					</dt>
				</div>
				<div>
					<dd class="font-display text-3xl font-extrabold tracking-tight text-lime">24/7</dd>
					<dt class="mt-1 font-mono text-[0.68rem] tracking-[0.16em] text-muted uppercase">
						Curiosity
					</dt>
				</div>
			</dl>
		</div>
	</div>
</section>

<section class="section !pt-6" aria-label="Project list">
	<div class="container-x">
		<div class="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by category">
			{#each projectCategories as category (category)}
				{const active = $derived(filter === category)}
				<button
					type="button"
					aria-pressed={active}
					onclick={() => (filter = category)}
					class="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 {active
						? 'border-lime bg-lime text-void shadow-[0_10px_30px_-12px_rgba(200,255,61,0.55)]'
						: 'border-line bg-white/[0.02] text-cream/75 hover:border-lime/40 hover:text-cream'}"
				>
					{category}
					<span
						class="rounded-full px-1.5 py-0.5 font-mono text-[0.65rem] {active
							? 'bg-void/10 text-void'
							: 'bg-white/[0.06] text-muted'}"
					>
						{counts[category]}
					</span>
				</button>
			{/each}
		</div>

		<p class="mt-6 font-mono text-xs tracking-[0.14em] text-muted uppercase" aria-live="polite">
			Showing {filtered.length} of {projects.length} projects
			{filter === 'All' ? '' : `· ${filter}`}
		</p>

		<div class="mt-8 grid gap-5 md:grid-cols-2">
			{#each filtered as project, i (project.slug)}
				<div {@attach revealDelay((i % 2) * 80)} class="reveal h-full">
					<ProjectCard {project} />
				</div>
			{/each}
		</div>

		{#if filtered.length === 0}
			<p class="mt-10 rounded-2xl border border-line bg-panel/50 p-8 text-center text-muted">
				No projects in this category yet — check back soon.
			</p>
		{/if}
	</div>
</section>

<CtaBand
	title="Like what you see? Let's build your next thing."
	description="Whether it's a landing page, a full web app, or a Web3 interface, I'd love to hear what you have in mind."
/>
