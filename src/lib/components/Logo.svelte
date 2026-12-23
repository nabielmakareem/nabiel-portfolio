<script lang="ts">
	interface Props {
		onclick?: () => void;
	}

	let { onclick }: Props = $props();
</script>

<a href="/" class="group flex items-center gap-2.5" aria-label="Nabiel Makareem — home" {onclick}>
	<span
		class="grid h-9 w-9 place-items-center rounded-xl bg-lime font-display text-lg font-extrabold text-void transition-transform duration-300 group-hover:rotate-[-8deg]"
		aria-hidden="true"
	>
		N
	</span>
	<span class="font-display text-lg font-bold tracking-tight text-cream">
		nabiel<span class="text-lime">.</span>
	</span>
</a>
