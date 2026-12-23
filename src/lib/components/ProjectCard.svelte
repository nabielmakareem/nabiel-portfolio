<script lang="ts">
	import type { Project } from '#lib/data/projects';
	import Icon from './Icon.svelte';
	import ProjectArt from './ProjectArt.svelte';

	interface Props {
		project: Project;
		featured?: boolean;
	}

	let { project, featured = false }: Props = $props();
</script>

<a
	href="/work/{project.slug}"
	class="project-card group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-panel/50 p-3 {featured
		? 'lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-stretch'
		: ''}"
	aria-label="{project.title} — {project.type} case study"
>
	<div
		class="relative overflow-hidden rounded-[1.3rem] border border-white/5 {featured
			? 'aspect-[16/10] lg:aspect-auto lg:min-h-[27rem]'
			: 'aspect-[16/10]'}"
	>
		<ProjectArt visual={project.visual} accent={project.accent} accent2={project.accent2} />
		<span
			class="absolute top-4 left-4 z-10 rounded-full border border-white/15 bg-void/60 px-3 py-1.5 font-mono text-[0.68rem] font-medium tracking-[0.14em] text-cream uppercase backdrop-blur-md"
		>
			{project.category}
		</span>
	</div>

	<div
		class="flex flex-1 flex-col justify-between gap-6 {featured
			? 'p-4 sm:p-6 lg:p-8'
			: 'px-2.5 pt-6 pb-2.5 sm:px-3'}"
	>
		<div>
			<div class="flex items-center gap-3 font-mono text-[0.72rem] tracking-[0.12em] text-muted uppercase">
				<span>{project.type}</span>
				<span class="h-1 w-1 rounded-full bg-muted/60"></span>
				<span>{project.year}</span>
			</div>

			<h3
				class="mt-3 font-display font-extrabold tracking-tight text-cream transition-colors duration-300 group-hover:text-lime {featured
					? 'text-3xl sm:text-4xl'
					: 'text-2xl sm:text-[1.7rem]'}"
			>
				{project.title}
			</h3>

			<p class="mt-2.5 text-sm leading-relaxed text-muted {featured ? 'sm:text-base' : ''}">
				{project.tagline}
			</p>

			{#if featured}
				<p class="mt-4 hidden max-w-lg text-sm leading-relaxed text-cream/70 lg:block">
					{project.summary}
				</p>
			{/if}

			<ul class="mt-5 flex flex-wrap gap-2" aria-label="Technologies and skills">
				{#each project.tags as tag (tag)}
					<li
						class="rounded-full border border-line bg-white/[0.025] px-3 py-1 text-[0.72rem] font-medium text-cream/70"
					>
						{tag}
					</li>
				{/each}
			</ul>
		</div>

		<div class="flex items-center justify-between gap-4">
			<span class="text-sm font-semibold text-cream/85">View case study</span>
			<span
				class="project-arrow grid h-10 w-10 place-items-center rounded-full border border-line bg-white/[0.03] text-cream"
			>
				<Icon name="arrow-up-right" size={18} />
			</span>
		</div>
	</div>
</a>
