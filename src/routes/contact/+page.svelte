<script lang="ts">
	import { enhance } from '$app/forms';
	import type { SubmitFunction } from '$app/forms';
	import { reveal, revealDelay } from '#lib/actions/reveal';
	import Icon from '#lib/components/Icon.svelte';
	import { site } from '#lib/data/site';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();

	type ContactValues = {
		name?: string;
		email?: string;
		subject?: string;
		message?: string;
	};

	type ContactResult = {
		success?: boolean;
		delivered?: boolean;
		name?: string;
		mailto?: string;
		errors?: Record<string, string>;
		values?: ContactValues;
	};

	const subjects = ['Project inquiry', 'Freelance work', 'Collaboration', 'Just saying hi'];

	const result = $derived((form ?? null) as unknown as ContactResult | null);
	const errors = $derived(result?.errors ?? {});
	const values = $derived(result?.values ?? {});

	let submitting = $state(false);

	const submit: SubmitFunction = () => {
		submitting = true;

		return async ({ result, update }) => {
			submitting = false;
			const mailto =
				result.type === 'success' && result.data && typeof result.data.mailto === 'string'
					? result.data.mailto
					: null;

			await update();

			if (mailto) {
				window.location.href = mailto;
			}
		};
	};

	const details = [
		{ icon: 'mail', label: 'Email', value: site.email, href: `mailto:${site.email}` },
		{ icon: 'map-pin', label: 'Location', value: `${site.location} · ${site.timezone}`, href: null },
		{ icon: 'clock', label: 'Response time', value: 'Usually within 24–48 hours', href: null }
	];

	const goodFit = [
		'Landing pages & company profiles',
		'Web apps, dashboards & internal tools',
		'Web3 interfaces & product concepts',
		'UI/UX design & design systems'
	];
</script>

<svelte:head>
	<title>Contact — Let's build something great · Nabiel Makareem</title>
	<meta
		name="description"
		content="Get in touch with Nabiel Makareem for freelance projects, collaborations, or full-stack web development work. Usually replies within 24–48 hours."
	/>
	<meta property="og:title" content="Contact — Nabiel Makareem" />
	<meta
		property="og:description"
		content="Have a project in mind? Tell me about it — I usually reply within 24–48 hours."
	/>
	<meta property="og:type" content="website" />
</svelte:head>

<section class="relative overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32">
	<div class="hero-grid-bg" aria-hidden="true"></div>
	<div class="hero-glow-violet" aria-hidden="true"></div>
	<div class="hero-glow-lime" aria-hidden="true"></div>

	<div class="container-x relative">
		<div class="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
			<!-- Left column: intro + details -->
			<div {@attach reveal} class="reveal">
				<p class="eyebrow">Contact</p>
				<h1
					class="mt-6 font-display text-[clamp(2.8rem,6.4vw,4.8rem)] leading-[0.94] font-extrabold tracking-[-0.04em]"
				>
					Let's make something <span class="gradient-text">great.</span>
				</h1>
				<p class="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
					Have a project, a rough idea, or just a feeling that your website could do more? Tell me
					about it. I read every message personally and usually reply within 24–48 hours.
				</p>

				<div
					class="mt-8 inline-flex items-center gap-2.5 rounded-full border border-lime/25 bg-lime/[0.06] px-4 py-2 text-xs font-medium text-cream/85"
				>
					<span class="relative flex h-2 w-2">
						<span
							class="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70"
						></span>
						<span class="relative inline-flex h-2 w-2 rounded-full bg-lime"></span>
					</span>
					{site.availability}
				</div>

				<dl class="mt-10 space-y-3">
					{#each details as item (item.label)}
						<div
							class="glass flex items-center gap-4 rounded-2xl p-4 transition-colors duration-300 hover:border-lime/25"
						>
							<span
								class="grid h-11 w-11 flex-none place-items-center rounded-xl border border-line bg-void/60 text-lime"
							>
								<Icon name={item.icon} size={19} />
							</span>
							<div class="min-w-0">
								<dt class="font-mono text-[0.65rem] tracking-[0.18em] text-muted uppercase">
									{item.label}
								</dt>
								<dd class="mt-1 truncate text-sm font-semibold text-cream">
									{#if item.href}
										<a href={item.href} class="link-underline hover:text-lime">{item.value}</a>
									{:else}
										{item.value}
									{/if}
								</dd>
							</div>
						</div>
					{/each}
				</dl>

				<div class="mt-10">
					<p class="font-mono text-[0.68rem] tracking-[0.18em] text-muted uppercase">
						Good fit for
					</p>
					<ul class="mt-4 grid gap-2.5">
						{#each goodFit as item (item)}
							<li class="flex items-start gap-2.5 text-sm text-cream/80">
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

				<div class="mt-10 flex flex-wrap items-center gap-3">
					{#each site.socials as social (social.label)}
						<a
							href={social.href}
							target={social.href.startsWith('http') ? '_blank' : undefined}
							rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
							class="btn btn-ghost !px-4 !py-2.5 !text-xs"
						>
							<Icon name={social.icon} size={15} />
							{social.label}
						</a>
					{/each}
				</div>
			</div>

			<!-- Right column: form / success state -->
			<div {@attach revealDelay(120)} class="reveal">
				{#if result?.success}
					<div class="glass relative overflow-hidden rounded-[2rem] p-8 sm:p-10">
						<div
							class="pointer-events-none absolute -top-24 -right-20 h-56 w-56 rounded-full bg-lime/20 blur-3xl"
							aria-hidden="true"
						></div>
						<span
							class="relative grid h-14 w-14 place-items-center rounded-2xl bg-lime text-void shadow-[0_12px_40px_-10px_rgba(200,255,61,0.5)]"
						>
							<Icon name="check" size={26} strokeWidth={2.5} />
						</span>
						<h2 class="relative mt-6 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
							Thanks, {result.name || 'friend'}!
						</h2>
						{#if result.delivered}
							<p class="relative mt-4 text-sm leading-relaxed text-muted sm:text-base">
								Your message is in my inbox. I'll get back to you within 24–48 hours — usually
								sooner. Talk soon!
							</p>
						{:else}
							<p class="relative mt-4 text-sm leading-relaxed text-muted sm:text-base">
								Your message is validated and your email app should be opening with it ready to
								send. If nothing happens, email me directly at
								<a href="mailto:{site.email}" class="link-underline text-lime">{site.email}</a>.
							</p>
						{/if}
						<div class="relative mt-8 flex flex-wrap gap-3">
							<a href="/" class="btn btn-primary">
								Back to home
								<Icon name="arrow-up-right" size={16} />
							</a>
							<a href="/contact" data-sveltekit-reload class="btn btn-ghost">
								Send another message
							</a>
						</div>
					</div>
				{:else}
					<form
						method="POST"
						class="glass relative overflow-hidden rounded-[2rem] p-6 sm:p-8 md:p-10"
						{@attach enhance(submit)}
					>
						<div
							class="pointer-events-none absolute -top-28 -right-24 h-64 w-64 rounded-full bg-violet/20 blur-3xl"
							aria-hidden="true"
						></div>

						<div class="relative flex items-start justify-between gap-4">
							<div>
								<h2 class="font-display text-2xl font-bold tracking-tight sm:text-3xl">
									Tell me about your project
								</h2>
								<p class="mt-2 text-sm text-muted">
									Fields marked with <span class="text-lime">*</span> are required.
								</p>
							</div>
							<span
								class="hidden h-11 w-11 flex-none place-items-center rounded-xl border border-line bg-void/60 text-lime sm:grid"
							>
								<Icon name="send" size={19} />
							</span>
						</div>

						{#if errors.form}
							<p
								role="alert"
								class="relative mt-6 rounded-2xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200"
							>
								{errors.form}
							</p>
						{/if}

						<!-- Honeypot field for bots -->
						<div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
							<label for="website">Website</label>
							<input id="website" name="website" type="text" tabindex="-1" autocomplete="off" />
						</div>

						<div class="relative mt-8 grid gap-5 sm:grid-cols-2">
							<div>
								<label for="name" class="mb-2 block text-xs font-semibold tracking-wide text-cream/85">
									Name <span class="text-lime">*</span>
								</label>
								<input
									id="name"
									name="name"
									type="text"
									autocomplete="name"
									required
									minlength="2"
									maxlength="100"
									placeholder="Your name"
									class="field"
									value={values.name ?? ''}
									aria-invalid={errors.name ? 'true' : undefined}
									aria-describedby={errors.name ? 'name-error' : undefined}
								/>
								{#if errors.name}
									<p id="name-error" class="mt-2 text-xs text-red-300">{errors.name}</p>
								{/if}
							</div>

							<div>
								<label for="email" class="mb-2 block text-xs font-semibold tracking-wide text-cream/85">
									Email <span class="text-lime">*</span>
								</label>
								<input
									id="email"
									name="email"
									type="email"
									autocomplete="email"
									required
									placeholder="you@example.com"
									class="field"
									value={values.email ?? ''}
									aria-invalid={errors.email ? 'true' : undefined}
									aria-describedby={errors.email ? 'email-error' : undefined}
								/>
								{#if errors.email}
									<p id="email-error" class="mt-2 text-xs text-red-300">{errors.email}</p>
								{/if}
							</div>
						</div>

						<div class="relative mt-5">
							<label for="subject" class="mb-2 block text-xs font-semibold tracking-wide text-cream/85">
								What is this about? <span class="text-lime">*</span>
							</label>
							<select
								id="subject"
								name="subject"
								required
								class="field"
								aria-invalid={errors.subject ? 'true' : undefined}
								aria-describedby={errors.subject ? 'subject-error' : undefined}
							>
								{#each subjects as subject (subject)}
									<option
										value={subject}
										selected={values.subject ? values.subject === subject : subject === subjects[0]}
									>
										{subject}
									</option>
								{/each}
							</select>
							{#if errors.subject}
								<p id="subject-error" class="mt-2 text-xs text-red-300">{errors.subject}</p>
							{/if}
						</div>

						<div class="relative mt-5">
							<label for="message" class="mb-2 block text-xs font-semibold tracking-wide text-cream/85">
								Your message <span class="text-lime">*</span>
							</label>
							<textarea
								id="message"
								name="message"
								rows="6"
								required
								minlength="10"
								maxlength="5000"
								placeholder="Tell me a little about your idea, goals, timeline, and budget range…"
								class="field resize-y"
								aria-invalid={errors.message ? 'true' : undefined}
								aria-describedby={errors.message ? 'message-error' : undefined}
								value={values.message ?? ''}
							></textarea>
							{#if errors.message}
								<p id="message-error" class="mt-2 text-xs text-red-300">{errors.message}</p>
							{/if}
						</div>

						<div class="relative mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
							<button type="submit" class="btn btn-primary w-full !px-6 !py-3.5 sm:w-auto" disabled={submitting}>
								{#if submitting}
									<span
										class="h-4 w-4 animate-spin rounded-full border-2 border-void/30 border-t-void"
										aria-hidden="true"
									></span>
									Sending…
								{:else}
									Send message
									<Icon name="send" size={16} />
								{/if}
							</button>
							<p class="text-xs leading-relaxed text-muted">
								No spam, no newsletters — just a reply from a real human.
							</p>
						</div>
					</form>
				{/if}
			</div>
		</div>
	</div>
</section>
