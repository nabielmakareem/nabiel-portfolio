<script lang="ts">
	interface Props {
		name: string;
		size?: number;
		class?: string;
		strokeWidth?: number;
	}

	let { name, size = 20, class: className = '', strokeWidth = 1.75 }: Props = $props();

	type Shape =
		| { tag: 'path'; d: string }
		| { tag: 'circle'; cx: number; cy: number; r: number }
		| { tag: 'rect'; x: number; y: number; width: number; height: number; rx?: number };

	const p = (d: string): Shape => ({ tag: 'path', d });

	const icons: Record<string, Shape[]> = {
		'arrow-up-right': [p('M7 17 17 7'), p('M7 7h10v10')],
		'arrow-right': [p('M5 12h14'), p('m13 6 6 6-6 6')],
		'arrow-down': [p('M12 5v14'), p('m6 13 6 6 6-6')],
		'arrow-left': [p('M19 12H5'), p('m11 18-6-6 6-6')],
		mail: [
			{ tag: 'rect', x: 2, y: 4, width: 20, height: 16, rx: 2 },
			p('m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7')
		],
		menu: [p('M4 7h16'), p('M4 12h16'), p('M4 17h16')],
		close: [p('M6 6l12 12'), p('M18 6 6 18')],
		check: [p('m5 12 5 5L20 7')],
		plus: [p('M12 5v14'), p('M5 12h14')],
		code: [p('m8 6-6 6 6 6'), p('m16 6 6 6-6 6'), p('m14 4-4 16')],
		pen: [p('M12 20h9'), p('M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z')],
		cube: [
			p(
				'M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z'
			),
			p('m3.3 7 8.7 5 8.7-5'),
			p('M12 22V12')
		],
		server: [
			{ tag: 'rect', x: 2, y: 2, width: 20, height: 8, rx: 2 },
			{ tag: 'rect', x: 2, y: 14, width: 20, height: 8, rx: 2 },
			p('M6 6h.01'),
			p('M6 18h.01')
		],
		spark: [
			p(
				'M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10Z'
			)
		],
		bolt: [p('M13 2 3 14h9l-1 8 10-12h-9l1-8Z')],
		'map-pin': [p('M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z'), { tag: 'circle', cx: 12, cy: 10, r: 3 }],
		send: [p('M22 2 11 13'), p('m22 2-7 20-4-9-9-4Z')],
		clock: [{ tag: 'circle', cx: 12, cy: 12, r: 10 }, p('M12 6v6l4 2')],
		external: [p('M15 3h6v6'), p('M10 14 21 3'), p('M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6')],
		'chevron-left': [p('m15 18-6-6 6-6')],
		star: [
			p(
				'm12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2Z'
			)
		],
		layers: [
			p(
				'M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z'
			),
			p('m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65'),
			p('m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65')
		],
		github: [
			p(
				'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12'
			)
		]
	};

	const filled = $derived(name === 'github');
	const shapes = $derived(icons[name] ?? []);
</script>

<svg
	xmlns="http://www.w3.org/2000/svg"
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill={filled ? 'currentColor' : 'none'}
	stroke={filled ? 'none' : 'currentColor'}
	stroke-width={filled ? undefined : strokeWidth}
	stroke-linecap="round"
	stroke-linejoin="round"
	class={className}
	aria-hidden="true"
	focusable="false"
>
	{#each shapes as shape, i (i)}
		{#if shape.tag === 'path'}
			<path d={shape.d} />
		{:else if shape.tag === 'circle'}
			<circle cx={shape.cx} cy={shape.cy} r={shape.r} />
		{:else}
			<rect x={shape.x} y={shape.y} width={shape.width} height={shape.height} rx={shape.rx} />
		{/if}
	{/each}
</svg>
