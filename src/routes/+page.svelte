<script lang="ts">
	import { reveal, revealDelay } from '#lib/actions/reveal';
	import CtaBand from '#lib/components/CtaBand.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Orb from '#lib/components/Orb.svelte';
	import ProjectCard from '#lib/components/ProjectCard.svelte';
	import {
		faqs,
		marqueeSkills,
		processSteps,
		services,
		site,
		stats,
		toolbox
	} from '#lib/data/site';
	import { featuredProjects } from '#lib/data/projects';

	const points = [
		'Pixel-perfect, responsive builds',
		'Clear communication, no jargon',
		'Performance & accessibility baked in',
		'Curious about Web3 & new tech'
	];

	const title = `${site.name} — ${site.role}`;
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={site.description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={site.description} />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={site.description} />
</svelte:head>

<!-- ================================== Hero ================================== -->
<section class="hero-section" aria-labelledby="hero-heading">
	<div class="hero-grid-bg" aria-hidden="true"></div>
	<div class="hero-glow-violet" aria-hidden="true"></div>
	<div class="hero-glow-lime" aria-hidden="true"></div>

	<div class="container-x relative">
		<div class="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-6">
			<div>
				<p
					class="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1.5 rounded-full border border-line bg-white/[0.03] px-2 py-1.5 text-xs font-medium text-cream/80 backdrop-blur sm:pr-4"
				>
					<span
						class="inline-flex items-center gap-1.5 rounded-full bg-lime/10 px-2.5 py-1 font-mono text-[0.65rem] tracking-[0.12em] text-lime uppercase"
					>
						<span class="relative flex h-1.5 w-1.5">
							<span
								class="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70"
							></span>
							<span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime"></span>
						</span>
						Open to work
					</span>
					Hi, I'm Nabiel — welcome to my corner of the web
				</p>

				<h1
					id="hero-heading"
					class="mt-7 font-display text-[clamp(2.75rem,7vw,5.4rem)] leading-[0.94] font-extrabold tracking-[-0.035em] text-cream"
				>
					I build <span class="gradient-text">digital experiences</span> that feel like the future.
				</h1>

				<p class="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
					Full-stack developer &amp; design-minded builder from {site.location}. I turn ambitious ideas
					into fast, expressive websites and products with SvelteKit, TypeScript, and a mild obsession
					with detail.
				</p>

				<div class="mt-9 flex flex-wrap items-center gap-3">
					<a href="/work" class="btn btn-primary !px-6 !py-3.5">
						Explore my work
						<Icon name="arrow-down" size={17} />
					</a>
					<a href="/contact" class="btn btn-ghost !px-6 !py-3.5">
						Let's work together
						<Icon name="arrow-up-right" size={17} />
					</a>
				</div>

				<div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
					<span class="inline-flex items-center gap-2">
						<Icon name="map-pin" size={16} class="text-lime" />
						{site.location} · {site.timezone}
					</span>
					<a
						href="mailto:{site.email}"
						class="link-underline inline-flex items-center gap-2 hover:text-cream"
					>
						<Icon name="mail" size={16} class="text-lime" />
						{site.email}
					</a>
				</div>
			</div>

			<div class="relative">
				<Orb />
			</div>
		</div>

		<dl
			class="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-20 md:grid-cols-4"
		>
			{#each stats as stat (stat.label)}
				<div class="flex flex-col-reverse bg-void/85 px-6 py-6 sm:py-7">
					<dt class="mt-1 text-sm text-muted">{stat.label}</dt>
					<dd class="font-display text-3xl font-extrabold tracking-tight text-cream sm:text-4xl">
						{stat.value}
					</dd>
				</div>
			{/each}
		</dl>
	</div>
</section>

<!-- ================================= Marquee ================================ -->
<div class="marquee border-y border-line bg-ink/60 py-5">
	<span class="sr-only">Skills and tools: {marqueeSkills.join(', ')}</span>
	<div class="marquee-track" aria-hidden="true">
		{#each [0, 1] as group (group)}
			<div class="marquee-group">
				{#each marqueeSkills as skill (skill)}
					<span
						class="flex items-center gap-7 pr-7 font-display text-lg font-bold tracking-tight text-cream/80 uppercase sm:text-xl"
					>
						{skill}
						<Icon name="spark" size={15} class="text-lime" />
					</span>
				{/each}
			</div>
		{/each}
	</div>
</div>

<!-- ================================== About ================================= -->
<section id="about" class="section relative" aria-labelledby="about-heading">
	<div class="container-x grid gap-14 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16">
		<div {@attach reveal} class="reveal">
			<p class="eyebrow">01 — About me</p>
			<h2
				id="about-heading"
				class="mt-5 font-display text-4xl leading-[1.03] font-extrabold tracking-tight sm:text-5xl"
			>
				Developer by logic.<br /><span class="gradient-text">Designer by instinct.</span>
			</h2>
			<p class="mt-6 text-base leading-relaxed text-muted">
				I'm Nabiel — a full-stack developer who cares just as much about how a product looks and feels
				as how it works under the hood. My sweet spot is where clean engineering meets thoughtful
				design.
			</p>
			<p class="mt-4 text-base leading-relaxed text-muted">
				Over the last few years I've built everything from responsive landing pages and bento-grid
				websites to Spring Boot APIs and mobile apps. I like problems that need both sides of the
				brain: a solid data model on one side, a delightful interaction on the other.
			</p>

			<ul class="mt-8 grid gap-3 sm:grid-cols-2">
				{#each points as point (point)}
					<li class="flex items-start gap-2.5 text-sm text-cream/85">
						<span
							class="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-lime/15 text-lime"
						>
							<Icon name="check" size={12} strokeWidth={2.5} />
						</span>
						{point}
					</li>
				{/each}
			</ul>

			<a href="/contact" class="btn btn-ghost mt-9">
				Let's build together
				<Icon name="arrow-up-right" size={16} />
			</a>
		</div>

		<div class="flex flex-col gap-5">
			<div {@attach revealDelay(100)} class="reveal glass overflow-hidden rounded-3xl">
				<div class="flex items-center justify-between border-b border-line/80 px-5 py-3.5">
					<div class="flex items-center gap-2" aria-hidden="true">
						<span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]"></span>
						<span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]"></span>
						<span class="h-2.5 w-2.5 rounded-full bg-[#28c840]"></span>
					</div>
					<span class="font-mono text-xs text-muted">nabiel.ts</span>
					<span class="font-mono text-[0.65rem] tracking-widest text-lime uppercase">● live</span>
				</div>
				<pre
					class="overflow-x-auto p-5 font-mono text-[0.76rem] leading-7 text-cream/85 sm:p-6 sm:text-[0.82rem]"><code><span class="text-muted">// always shipping, always learning</span>
<span class="text-violet">const</span> <span class="text-cyan">nabiel</span> = &#123;
  role: <span class="text-lime">'Full-Stack Developer'</span>,
  focus: [<span class="text-lime">'Web Apps'</span>, <span class="text-lime">'UI/UX'</span>, <span class="text-lime">'Web3'</span>],
  stack: [<span class="text-lime">'SvelteKit'</span>, <span class="text-lime">'TypeScript'</span>, <span class="text-lime">'Tailwind'</span>, <span class="text-lime">'Java'</span>],
  values: [<span class="text-lime">'clarity'</span>, <span class="text-lime">'speed'</span>, <span class="text-lime">'craft'</span>],
  status: <span class="text-lime">'open to new projects'</span>,
&#125; <span class="text-violet">as const</span>;</code></pre>
			</div>

			<div {@attach revealDelay(180)} class="reveal glass rounded-3xl p-6 sm:p-7">
				<div class="flex items-center justify-between gap-4">
					<h3 class="font-display text-lg font-bold tracking-tight">Toolbox</h3>
					<Icon name="layers" size={18} class="text-lime" />
				</div>
				<div class="mt-5 space-y-5">
					{#each toolbox as group (group.label)}
						<div>
							<p class="font-mono text-[0.68rem] tracking-[0.18em] text-muted uppercase">
								{group.label}
							</p>
							<ul class="mt-3 flex flex-wrap gap-2">
								{#each group.items as item (item)}
									<li
										class="rounded-lg border border-line bg-void/50 px-3 py-1.5 text-xs font-medium text-cream/85 transition-colors hover:border-lime/40 hover:text-lime"
									>
										{item}
									</li>
								{/each}
							</ul>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>

<!-- ================================= Services =============================== -->
<section
	id="services"
	class="section relative overflow-hidden border-y border-line bg-ink/40"
	aria-labelledby="services-heading"
>
	<div
		class="pointer-events-none absolute top-1/2 left-1/2 -z-0 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/10 blur-[110px]"
		aria-hidden="true"
	></div>

	<div class="container-x relative">
		<div
			{@attach reveal}
			class="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end"
		>
			<div>
				<p class="eyebrow">02 — What I do</p>
				<h2
					id="services-heading"
					class="mt-5 font-display text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-5xl"
				>
					From first pixel<br class="hidden sm:block" />
					to final deploy.
				</h2>
			</div>
			<p class="max-w-sm text-base leading-relaxed text-muted">
				One person, end-to-end. I design how it should feel, then build it so it loads fast, works
				everywhere, and is easy to maintain.
			</p>
		</div>

		<div class="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{#each services as service, i (service.number)}
				<article
					{@attach revealDelay(i * 70)}
					class="reveal service-card glass flex flex-col rounded-3xl p-6 sm:p-7 {service.featured
						? 'border-lime/25'
						: ''}"
				>
					<div class="flex items-start justify-between">
						<span
							class="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-void/60 text-lime"
						>
							<Icon name={service.icon} size={22} />
						</span>
						<span class="font-mono text-xs text-muted">{service.number}</span>
					</div>
					<h3 class="mt-6 font-display text-xl font-bold tracking-tight text-cream">
						{service.title}
					</h3>
					<p class="mt-3 flex-1 text-sm leading-relaxed text-muted">{service.description}</p>
					<ul class="mt-6 space-y-2 border-t border-line/70 pt-5">
						{#each service.deliverables as item (item)}
							<li class="flex items-center gap-2 text-xs text-cream/70">
								<span class="h-1 w-1 flex-none rounded-full bg-lime"></span>
								{item}
							</li>
						{/each}
					</ul>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- ================================== Work ================================== -->
<section id="work" class="section" aria-labelledby="work-heading">
	<div class="container-x">
		<div
			{@attach reveal}
			class="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end"
		>
			<div>
				<p class="eyebrow">03 — Selected work</p>
				<h2
					id="work-heading"
					class="mt-5 max-w-2xl font-display text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-5xl"
				>
					Projects with purpose <span class="text-muted">(and a little personality).</span>
				</h2>
			</div>
			<a href="/work" class="btn btn-ghost self-start md:self-auto">
				View all projects
				<Icon name="arrow-up-right" size={16} />
			</a>
		</div>

		<div class="mt-14 grid gap-5 lg:grid-cols-2">
			{#each featuredProjects as project, i (project.slug)}
				<div
					{@attach revealDelay((i % 2) * 100)}
					class="reveal h-full {i === 0 ? 'lg:col-span-2' : ''}"
				>
					<ProjectCard {project} featured={i === 0} />
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ================================= Process ================================ -->
<section
	id="process"
	class="section relative border-t border-line bg-ink/40"
	aria-labelledby="process-heading"
>
	<div class="container-x grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
		<div {@attach reveal} class="reveal lg:sticky lg:top-28 lg:self-start">
			<p class="eyebrow">04 — How I work</p>
			<h2
				id="process-heading"
				class="mt-5 font-display text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-5xl"
			>
				A calm process for bold ideas.
			</h2>
			<p class="mt-6 max-w-md text-base leading-relaxed text-muted">
				No black boxes, no endless email chains. You always know what's happening, what's next, and
				where your project stands.
			</p>
			<div class="mt-8 flex items-center gap-3 rounded-2xl border border-line bg-white/[0.02] p-4">
				<span class="grid h-10 w-10 flex-none place-items-center rounded-xl bg-lime/10 text-lime">
					<Icon name="clock" size={18} />
				</span>
				<p class="text-sm text-cream/80">
					<span class="font-semibold text-cream">Typical reply time:</span> within 24–48 hours.
				</p>
			</div>
		</div>

		<ol>
			{#each processSteps as step, i (step.number)}
				<li
					{@attach revealDelay(i * 80)}
					class="reveal relative grid grid-cols-[auto_1fr] gap-4 pb-8 last:pb-0 sm:gap-6"
				>
					<div class="flex flex-col items-center">
						<span
							class="grid h-12 w-12 flex-none place-items-center rounded-full border border-line bg-panel font-mono text-xs font-medium text-lime"
						>
							{step.number}
						</span>
						{#if i < processSteps.length - 1}
							<span
								class="mt-2 w-px flex-1 bg-gradient-to-b from-line via-line to-transparent"
							></span>
						{/if}
					</div>
					<div
						class="rounded-3xl border border-line bg-panel/50 p-6 transition-colors duration-300 hover:border-lime/25 sm:p-7"
					>
						<div class="flex flex-wrap items-center justify-between gap-3">
							<h3 class="font-display text-2xl font-bold tracking-tight">{step.title}</h3>
							<span class="font-mono text-[0.68rem] tracking-[0.16em] text-muted uppercase">
								Step {step.number}
							</span>
						</div>
						<p class="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
							{step.description}
						</p>
						<ul class="mt-5 flex flex-wrap gap-2">
							{#each step.tags as tag (tag)}
								<li
									class="rounded-full border border-line bg-void/50 px-3 py-1 text-[0.72rem] text-cream/70"
								>
									{tag}
								</li>
							{/each}
						</ul>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<!-- =================================== FAQ ================================== -->
<section id="faq" class="section" aria-labelledby="faq-heading">
	<div class="container-x max-w-3xl">
		<div {@attach reveal} class="reveal text-center">
			<p class="eyebrow justify-center">05 — FAQ</p>
			<h2
				id="faq-heading"
				class="mt-5 font-display text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-5xl"
			>
				Questions, answered.
			</h2>
			<p class="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">
				Still curious about something? Send me a message — I'm happy to talk it through.
			</p>
		</div>

		<div {@attach revealDelay(100)} class="reveal mt-10">
			{#each faqs as faq, i (faq.question)}
				<details name="faq" class="faq-item group" open={i === 0}>
					<summary
						class="flex cursor-pointer items-center justify-between gap-6 py-5 text-left"
					>
						<span
							class="font-display text-lg font-bold tracking-tight text-cream transition-colors group-hover:text-lime sm:text-xl"
						>
							{faq.question}
						</span>
						<span
							class="faq-icon grid h-9 w-9 flex-none place-items-center rounded-full border border-line text-cream"
						>
							<Icon name="plus" size={16} />
						</span>
					</summary>
					<p class="max-w-2xl pr-4 pb-6 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
						{faq.answer}
					</p>
				</details>
			{/each}
		</div>
	</div>
</section>

<CtaBand />
