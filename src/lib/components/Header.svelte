<script lang="ts">
	import { page } from '$app/state';
	import { navLinks } from '#lib/data/site';
	import Icon from './Icon.svelte';
	import Logo from './Logo.svelte';

	let menuPath = $state<string | null>(null);
	let scrolled = $state(false);

	const routeKey = $derived(page.url.pathname + page.url.hash);
	// Derived from the route, so navigating anywhere closes the menu automatically.
	const open = $derived(menuPath !== null && menuPath === routeKey);

	const closeMenu = () => {
		menuPath = null;
	};
	const toggleMenu = () => {
		menuPath = open ? null : routeKey;
	};

	const isActive = (href: string) => {
		const path = page.url.pathname;
		if (href === '/') return path === '/';
		if (href.startsWith('/#')) return path === '/' && page.url.hash === href.slice(1);
		return path === href || path.startsWith(href + '/');
	};

	// Lock page scroll while the mobile menu is open.
	$effect(() => {
		document.body.style.overflow = open ? 'hidden' : '';
		return () => {
			document.body.style.overflow = '';
		};
	});
</script>

<svelte:window
	onscroll={() => (scrolled = window.scrollY > 24)}
	onkeydown={(event) => {
		if (event.key === 'Escape') closeMenu();
	}}
/>

<header class="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
	<div
		class="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-5 {scrolled || open
			? 'border-line/80 bg-void/80 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl'
			: 'border-transparent bg-transparent'}"
	>
		<Logo onclick={closeMenu} />

		<nav class="hidden items-center gap-0.5 md:flex" aria-label="Primary">
			{#each navLinks as link (link.href)}
				{const active = $derived(isActive(link.href))}
				<a
					href={link.href}
					aria-current={active ? 'page' : undefined}
					class="rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 {active
						? 'bg-white/[0.06] text-cream'
						: 'text-muted hover:text-cream'}"
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<div class="flex items-center gap-2">
			<a href="/contact" class="btn btn-primary hidden !px-5 !py-2.5 !text-[0.82rem] md:inline-flex">
				Let's talk
				<Icon name="arrow-up-right" size={16} />
			</a>
			<button
				type="button"
				class="grid h-10 w-10 place-items-center rounded-xl border border-line bg-panel text-cream transition-colors hover:border-lime/40 md:hidden"
				aria-label={open ? 'Close menu' : 'Open menu'}
				aria-expanded={open}
				aria-controls="mobile-menu"
				onclick={toggleMenu}
			>
				<Icon name={open ? 'close' : 'menu'} size={20} />
			</button>
		</div>
	</div>

	{#if open}
		<div
			id="mobile-menu"
			class="mx-auto mt-2 max-w-6xl rounded-2xl border border-line bg-ink/95 p-4 shadow-2xl backdrop-blur-xl md:hidden"
		>
			<nav class="flex flex-col" aria-label="Mobile">
				{#each navLinks as link (link.href)}
					{const active = $derived(isActive(link.href))}
					<a
						href={link.href}
						aria-current={active ? 'page' : undefined}
						onclick={closeMenu}
						class="flex items-center justify-between rounded-xl px-4 py-3 font-display text-lg font-bold transition-colors {active
							? 'bg-lime/10 text-lime'
							: 'text-cream hover:bg-white/[0.04]'}"
					>
						{link.label}
						<Icon name="arrow-up-right" size={18} class="opacity-50" />
					</a>
				{/each}
			</nav>
			<a href="/contact" class="btn btn-primary mt-3 w-full" onclick={closeMenu}>
				Start a project
				<Icon name="arrow-up-right" size={16} />
			</a>
		</div>
	{/if}
</header>
