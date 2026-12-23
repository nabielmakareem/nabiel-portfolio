<script lang="ts">
	import { site } from '#lib/data/site';
	import Icon from './Icon.svelte';
	import Logo from './Logo.svelte';

	const year = new Date().getFullYear();

	const explore = [
		{ label: 'About', href: '/#about' },
		{ label: 'Services', href: '/#services' },
		{ label: 'Selected work', href: '/#work' },
		{ label: 'Process', href: '/#process' },
		{ label: 'FAQ', href: '/#faq' }
	];
</script>

<footer class="relative overflow-hidden border-t border-line">
	<div class="container-x relative z-10 pt-16 pb-10">
		<div class="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
			<div class="max-w-sm">
				<Logo />
				<p class="mt-5 text-sm leading-relaxed text-muted">
					{site.role} crafting fast, expressive digital experiences — from first pixel to final
					deploy.
				</p>
				<p class="mt-5 inline-flex items-center gap-2 text-sm text-cream">
					<span class="relative flex h-2 w-2">
						<span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60"
						></span>
						<span class="relative inline-flex h-2 w-2 rounded-full bg-lime"></span>
					</span>
					{site.availability}
				</p>
			</div>

			<div>
				<p class="font-mono text-xs uppercase tracking-[0.2em] text-muted">Explore</p>
				<ul class="mt-5 space-y-3">
					{#each explore as link (link.href)}
						<li>
							<a href={link.href} class="link-underline text-sm text-cream/85 hover:text-lime">
								{link.label}
							</a>
						</li>
					{/each}
				</ul>
			</div>

			<div>
				<p class="font-mono text-xs uppercase tracking-[0.2em] text-muted">Connect</p>
				<ul class="mt-5 space-y-3">
					<li>
						<a
							href="mailto:{site.email}"
							class="link-underline break-all text-sm text-cream/85 hover:text-lime"
						>
							{site.email}
						</a>
					</li>
					{#each site.socials as social (social.label)}
						<li>
							<a
								href={social.href}
								target={social.href.startsWith('http') ? '_blank' : undefined}
								rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
								class="link-underline inline-flex items-center gap-2 text-sm text-cream/85 hover:text-lime"
							>
								<Icon name={social.icon} size={15} />
								{social.label}
							</a>
						</li>
					{/each}
					<li>
						<a href="/contact" class="link-underline text-sm text-cream/85 hover:text-lime">
							Start a project
						</a>
					</li>
				</ul>
			</div>
		</div>

		<div
			class="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center"
		>
			<p>© {year} {site.name}. All rights reserved.</p>
			<p class="font-mono">Built with SvelteKit · Tailwind CSS · Deployed on Vercel</p>
		</div>
	</div>

	<div
		class="pointer-events-none relative -mt-6 select-none overflow-hidden text-center font-display text-[19vw] leading-[0.72] font-extrabold tracking-tighter"
		aria-hidden="true"
	>
		<span
			class="bg-gradient-to-b from-cream/[0.07] via-cream/[0.025] to-transparent bg-clip-text text-transparent"
		>
			NABIEL
		</span>
	</div>
</footer>
