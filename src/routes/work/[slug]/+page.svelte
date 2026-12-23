<script lang="ts">
	import { reveal, revealDelay } from '#lib/actions/reveal';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import ProjectArt from '#lib/components/ProjectArt.svelte';
	import { site } from '#lib/data/site';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const project = $derived(data.project);
	const next = $derived(data.next);
	const title = $derived(`${project.title} — ${project.type} · ${site.name}`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={project.summary} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={project.summary} />
	<meta property="og:type" content="article" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<article>
	<header class="relative overflow-hidden pt-32 pb-10 md:pt-40">
		<div class="hero-grid-bg" aria-hidden="true"></div>
		<div class="hero-glow-violet" aria-hidden="true"></div>

		<div class="container-x relative">
			<a
				href="/work"
				class="link-underline inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-cream"
			>
				<Icon name="arrow-left" size={16} />
				All work
			</a>

			<div class="mt-8 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
				<div>
					<p class="eyebrow">{project.category} · {project.type} · {project.year}</p>
					<h1
						class="mt-5 font-display text-[clamp(3rem,9vw,6.2rem)] leading-[0.9] font-extrabold tracking-[-0.045em]"
					>
						{project.title}
					</h1>
					<p class="mt-5 max-w-2xl font-display text-2xl leading-tight font-bold text-cream/90 sm:text-3xl">
						{project.tagline}
					</p>
				</div>

				<dl class="glass grid grid-cols-2 gap-x-6 gap-y-5 rounded-3xl p-6">
					<div>
						<dt class="font-mono text-[0.65rem] tracking-[0.18em] text-muted uppercase">Role</dt>
						<dd class="mt-1.5 text-sm font-semibold text-cream">{project.role}</dd>
					</div>
					<div>
						<dt class="font-mono text-[0.65rem] tracking-[0.18em] text-muted uppercase">Year</dt>
						<dd class="mt-1.5 text-sm font-semibold text-cream">{project.year}</dd>
					</div>
					<div>
						<dt class="font-mono text-[0.65rem] tracking-[0.18em] text-muted uppercase">
							Category
						</dt>
						<dd class="mt-1.5 text-sm font-semibold text-cream">{project.category}</dd>
					</div>
					<div>
						<dt class="font-mono text-[0.65rem] tracking-[0.18em] text-muted uppercase">
							Timeline
						</dt>
						<dd class="mt-1.5 text-sm font-semibold text-cream">Self-initiated</dd>
					</div>
				</dl>
			</div>
		</div>
	</header>

	<section class="container-x" aria-label="Project preview">
		<div
			class="relative overflow-hidden rounded-[1.75rem] border border-line bg-panel/60 p-2 sm:rounded-[2.25rem] sm:p-3"
		>
			<div class="aspect-[16/10] overflow-hidden rounded-[1.3rem] sm:aspect-[16/9] sm:rounded-[1.75rem]">
				<ProjectArt visual={project.visual} accent={project.accent} accent2={project.accent2} />
			</div>
		</div>
	</section>

	<section class="section" aria-label="Case study">
		<div class="container-x">
			<div class="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
				<div {@attach reveal} class="reveal lg:sticky lg:top-28 lg:self-start">
					<p class="eyebrow">The challenge</p>
					<h2 class="mt-5 font-display text-3xl leading-[1.05] font-extrabold tracking-tight sm:text-4xl">
						What needed solving.
					</h2>
					<p class="mt-6 text-base leading-relaxed text-muted">{project.challenge}</p>

					<ul class="mt-8 flex flex-wrap gap-2" aria-label="Stack and skills">
						{#each project.stack as tech (tech)}
							<li
								class="rounded-full border border-line bg-white/[0.025] px-3.5 py-1.5 text-xs font-medium text-cream/80"
							>
								{tech}
							</li>
						{/each}
					</ul>
				</div>

				<div>
					<div {@attach revealDelay(80)} class="reveal">
						<p class="eyebrow">The approach</p>
						<h2 class="mt-5 font-display text-3xl leading-[1.05] font-extrabold tracking-tight sm:text-4xl">
							How I built it.
						</h2>
						<ol class="mt-8 space-y-5">
							{#each project.approach as item, i (i)}
								<li class="flex gap-4">
									<span
										class="mt-0.5 grid h-8 w-8 flex-none place-items-center rounded-full border border-line bg-panel font-mono text-[0.7rem] font-medium text-lime"
									>
										{String(i + 1).padStart(2, '0')}
									</span>
									<p class="text-sm leading-relaxed text-cream/80 sm:text-[0.95rem]">{item}</p>
								</li>
							{/each}
						</ol>
					</div>

					<div
						{@attach revealDelay(140)}
						class="reveal mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3"
					>
						{#each project.results as result (result.label)}
							<div class="bg-panel/80 px-6 py-7">
								<p class="font-display text-3xl font-extrabold tracking-tight text-lime sm:text-4xl">
									{result.value}
								</p>
								<p class="mt-2 text-sm leading-snug text-muted">{result.label}</p>
							</div>
						{/each}
					</div>
				</div>
			</div>

			<div
				{@attach reveal}
				class="reveal mt-16 grid gap-8 rounded-[2rem] border border-line bg-ink/50 p-7 sm:p-10 lg:grid-cols-[0.8fr_1.2fr]"
			>
				<div>
					<p class="eyebrow">Highlights</p>
					<h2 class="mt-5 font-display text-3xl leading-[1.05] font-extrabold tracking-tight">
						What was delivered.
					</h2>
					<p class="mt-4 max-w-sm text-sm leading-relaxed text-muted">
						{project.summary}
					</p>
				</div>
				<ul class="grid gap-x-8 gap-y-4 sm:grid-cols-2">
					{#each project.highlights as item (item)}
						<li class="flex items-start gap-3 text-sm leading-relaxed text-cream/85">
							<span
								class="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-lime/15 text-lime"
							>
								<Icon name="check" size={12} strokeWidth={2.5} />
							</span>
							{item}
						</li>
					{/each}
				</ul>
			</div>

			<div {@attach reveal} class="reveal mt-16">
				<a
					href="/work/{next.slug}"
					class="project-card group flex flex-col justify-between gap-8 rounded-[2rem] border border-line bg-panel/50 p-7 sm:flex-row sm:items-center sm:p-10"
				>
					<div>
						<p class="font-mono text-[0.68rem] tracking-[0.18em] text-muted uppercase">
							Next project
						</p>
						<h2
							class="mt-3 font-display text-3xl font-extrabold tracking-tight transition-colors group-hover:text-lime sm:text-5xl"
						>
							{next.title}
						</h2>
						<p class="mt-2 text-sm text-muted">{next.type} · {next.year}</p>
					</div>
					<span
						class="project-arrow grid h-14 w-14 flex-none place-items-center rounded-full border border-line bg-white/[0.03] text-cream"
					>
						<Icon name="arrow-up-right" size={22} />
					</span>
				</a>
			</div>
		</div>
	</section>
</article>

<CtaBand
	title="Have a project like this in mind?"
	description="Tell me about the problem you're solving and where you want to take it. I'll help you shape the right digital experience for it."
/>
