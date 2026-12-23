<script lang="ts">
	import { reveal, revealDelay } from '#lib/actions/reveal';
	import { site } from '#lib/data/site';
	import Icon from './Icon.svelte';

	interface Props {
		title?: string;
		description?: string;
	}

	let {
		title = "Let's turn your idea into something real.",
		description = 'Have a project, a rough idea, or just a feeling that your website could do more? Tell me about it — I usually reply within 24–48 hours.'
	}: Props = $props();
</script>

<section class="container-x pb-6" aria-labelledby="cta-heading">
	<div
		{@attach reveal}
		class="reveal relative overflow-hidden rounded-[2rem] bg-lime px-6 py-14 text-void sm:px-10 md:rounded-[2.5rem] md:px-16 md:py-20"
	>
		<!-- Decorative background -->
		<div class="pointer-events-none absolute inset-0" aria-hidden="true">
			<div
				class="absolute -top-28 -right-24 h-80 w-80 rounded-full border-[1.5px] border-void/10"
			></div>
			<div
				class="absolute -top-16 -right-12 h-56 w-56 rounded-full border-[1.5px] border-void/10"
			></div>
			<div
				class="absolute -right-6 top-0 h-32 w-32 rounded-full bg-void/10 blur-2xl"
			></div>
			<div
				class="absolute -bottom-24 -left-16 h-72 w-72 rounded-full border-[1.5px] border-void/10"
			></div>
			<div
				class="absolute inset-0 bg-[linear-gradient(to_right,rgba(5,5,7,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(5,5,7,0.06)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
			></div>
			<svg
				class="absolute right-10 bottom-8 h-20 w-20 text-void/90 md:h-28 md:w-28"
				viewBox="0 0 100 100"
				fill="currentColor"
			>
				<path
					d="M50 0c3 27 20 44 50 50-30 6-47 23-50 50-3-27-20-44-50-50C30 44 47 27 50 0Z"
				/>
			</svg>
		</div>

		<div class="relative max-w-3xl">
			<p class="font-mono text-[0.72rem] font-medium uppercase tracking-[0.2em] text-void/70">
				Have a project in mind?
			</p>
			<h2
				id="cta-heading"
				class="mt-5 font-display text-4xl leading-[0.98] font-extrabold tracking-tight sm:text-5xl md:text-6xl"
			>
				{title}
			</h2>
			<p class="mt-6 max-w-xl text-base leading-relaxed text-void/75 md:text-lg">
				{description}
			</p>

			<div class="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
				<a href="/contact" class="btn btn-dark !px-6 !py-3.5">
					Start a project
					<Icon name="arrow-up-right" size={17} />
				</a>
				<a
					href="mailto:{site.email}"
					class="link-underline inline-flex items-center justify-center gap-2 px-2 py-2 text-sm font-bold text-void"
				>
					<Icon name="mail" size={17} />
					{site.email}
				</a>
			</div>
		</div>
	</div>
</section>
