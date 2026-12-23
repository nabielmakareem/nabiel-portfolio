export type ProjectCategory = 'Web3' | 'Web Apps' | 'UI/UX';

export type ProjectVisual = 'nebula' | 'lumen' | 'bento' | 'flow' | 'kosku' | 'verse';

export interface Project {
	slug: string;
	title: string;
	category: ProjectCategory;
	type: string;
	year: string;
	role: string;
	tagline: string;
	summary: string;
	tags: string[];
	visual: ProjectVisual;
	accent: string;
	accent2: string;
	featured?: boolean;
	challenge: string;
	approach: string[];
	highlights: string[];
	results: { value: string; label: string }[];
	stack: string[];
}

export const projects: Project[] = [
	{
		slug: 'nebula',
		title: 'Nebula',
		category: 'Web3',
		type: 'Analytics Dashboard',
		year: '2026',
		role: 'Product Design & Frontend',
		tagline: 'Making on-chain data feel effortless.',
		summary:
			'A calm, glassy analytics dashboard for tracking wallets, tokens, and network activity in real time — designed for people who want answers, not noise.',
		tags: ['SvelteKit', 'TypeScript', 'Data Viz'],
		visual: 'nebula',
		accent: '#c8ff3d',
		accent2: '#7c5cff',
		featured: true,
		challenge:
			'On-chain data is powerful but overwhelming. Most dashboards throw dozens of charts and metrics at users at once, making it hard to answer the one question that matters: “How is this wallet actually doing?”',
		approach: [
			'Started from the three questions users ask most, then designed a single overview screen that answers them at a glance.',
			'Built a calm visual hierarchy with generous spacing, one primary metric per card, and a chart that highlights trends instead of decorating the page.',
			'Used a glassy dark surface, a restrained lime accent for positive movement, and violet only for secondary signals.',
			'Implemented the interface with SvelteKit and reusable chart primitives, with skeleton states for every data panel.'
		],
		highlights: [
			'Portfolio overview with balance, PnL, and allocation at a glance',
			'Interactive activity chart with period switching',
			'Token and wallet breakdown cards with clear hierarchy',
			'Responsive layout from wide desktop down to mobile',
			'Accessible color contrast and reduced-motion support'
		],
		results: [
			{ value: '3', label: 'Core questions answered on one screen' },
			{ value: '42%', label: 'Less visual clutter than a typical dashboard' },
			{ value: '<1s', label: 'Target first meaningful paint' }
		],
		stack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'SVG / CSS charts']
	},
	{
		slug: 'lumen',
		title: 'Lumen',
		category: 'Web3',
		type: 'DeFi Landing Page',
		year: '2026',
		role: 'Design & Development',
		tagline: 'DeFi, minus the confusion.',
		summary:
			'A conversion-focused landing page for a fictional lending protocol — bold typography, a clear story, and zero crypto jargon.',
		tags: ['SvelteKit', 'Tailwind CSS', 'Motion'],
		visual: 'lumen',
		accent: '#51e5ff',
		accent2: '#7c5cff',
		featured: true,
		challenge:
			'Most DeFi products speak to liquidity nerds and scare everyone else away. The page needed to make a lending protocol feel simple, safe, and worth trying in under ten seconds.',
		approach: [
			'Led with a plain-language promise instead of acronyms, then introduced mechanics gradually as the page scrolls.',
			'Designed a bold hero with one glowing asset, one headline, and a single primary call to action.',
			'Added motion that guides attention — floating glass cards, a slow orbit, and a gently animated rate ticker.',
			'Kept the page lightweight: CSS-driven visuals over heavy 3D libraries for fast loads on mobile.'
		],
		highlights: [
			'Hero with animated asset and single focused CTA',
			'“How it works” strip in three plain-language steps',
			'Live-feeling APY ticker and risk disclosure band',
			'Sticky mobile CTA and smooth anchor navigation',
			'SEO metadata, semantic landmarks, and accessible focus states'
		],
		results: [
			{ value: '1', label: 'Primary CTA for total focus' },
			{ value: '100', label: 'Lighthouse accessibility goal' },
			{ value: '0', label: 'External media libraries required' }
		],
		stack: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'CSS Motion']
	},
	{
		slug: 'bento-studio',
		title: 'Bento Studio',
		category: 'UI/UX',
		type: 'Agency Website',
		year: '2025',
		role: 'UI/UX & Frontend',
		tagline: 'A modular identity for a modular studio.',
		summary:
			'A playful bento-grid website for a creative studio, mixing sharp typography with soft glass surfaces and warm color blocks.',
		tags: ['UI Design', 'Tailwind CSS', 'Brand'],
		visual: 'bento',
		accent: '#ff7a59',
		accent2: '#ffc857',
		featured: true,
		challenge:
			'A small creative studio needed a portfolio site that felt as distinctive as the brands it builds — without the usual full-screen agency template look.',
		approach: [
			'Built the whole site around a bento grid: every tile is a small story about the studio, its process, or its work.',
			'Warmed up the dark canvas with orange and amber gradients, then balanced it with confident display type.',
			'Introduced hover states that turn static tiles into playful moments — tilt, glow, and shape shifts.',
			'Kept the grid fully responsive, collapsing into a single-column rhythm on small screens.'
		],
		highlights: [
			'Modular bento grid with variable tile sizes',
			'Playful hover transformations and cursor-aware glow',
			'Case study tiles with clear project labels',
			'Consistent design tokens for spacing, radius, and color',
			'Readable on every screen size, from 320px up'
		],
		results: [
			{ value: '9', label: 'Modular tiles on the home page' },
			{ value: '2', label: 'Weeks from first sketch to launch' },
			{ value: '100%', label: 'Reusable component coverage' }
		],
		stack: ['Figma', 'SvelteKit', 'Tailwind CSS', 'TypeScript']
	},
	{
		slug: 'flow',
		title: 'Flow',
		category: 'Web Apps',
		type: 'Personal Finance Tracker',
		year: '2025',
		role: 'Full-Stack Developer',
		tagline: 'Money management that feels calm.',
		summary:
			'A personal finance dashboard that turns messy transactions into a clear monthly story — income, spending, and savings in one glance.',
		tags: ['SvelteKit', 'Spring Boot', 'PostgreSQL'],
		visual: 'flow',
		accent: '#7c5cff',
		accent2: '#ff5ca8',
		challenge:
			'Budgeting tools are either spreadsheets that feel like homework or apps packed with charts that make you feel guilty. Flow needed to be clear, quiet, and genuinely useful.',
		approach: [
			'Designed a dashboard around one number — safe-to-spend this month — with supporting detail a click away.',
			'Simplified category tracking into a handful of visual groups and a monthly bar chart with a clear baseline.',
			'Built a Spring Boot REST API with PostgreSQL and validated every input on both client and server.',
			'Added optimistic UI updates and empty states so the app feels alive even with zero data.'
		],
		highlights: [
			'Monthly overview with safe-to-spend and savings rate',
			'Transaction list with quick search and category filters',
			'Category bars that compare spending against budget',
			'REST API with validation, pagination, and error handling',
			'Responsive dashboard with keyboard-friendly controls'
		],
		results: [
			{ value: '3', label: 'Taps to log a new transaction' },
			{ value: '5', label: 'Simple spending categories' },
			{ value: '95+', label: 'Lighthouse performance target' }
		],
		stack: ['SvelteKit', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'Tailwind CSS']
	},
	{
		slug: 'kosku',
		title: 'KosKu',
		category: 'Web Apps',
		type: 'Boarding House Finder',
		year: '2025',
		role: 'Full-Stack Developer',
		tagline: 'Finding a place to stay, without the drama.',
		summary:
			'A location-based boarding house finder with smart filters, map previews, and a simple owner dashboard for managing listings.',
		tags: ['SvelteKit', 'REST API', 'PostgreSQL'],
		visual: 'kosku',
		accent: '#c8ff3d',
		accent2: '#2dd4bf',
		challenge:
			'Students moving to a new city usually hunt for boarding houses through scattered social media posts and word of mouth. There is no easy way to compare price, distance, and facilities in one place.',
		approach: [
			'Mapped the two-sided flow first: what seekers need to compare quickly, and what owners need to publish a listing in minutes.',
			'Designed a map-first discovery page with a compact listing card showing price, distance to campus, and key facilities.',
			'Built filters that combine cleanly and stay in the URL so results can be shared.',
			'Created a lightweight owner dashboard for adding listings, uploading photos, and marking rooms as available.'
		],
		highlights: [
			'Map-style discovery with pins and neighborhood context',
			'Smart filters for price, distance, gender, and facilities',
			'Shareable filter state via URL query parameters',
			'Owner dashboard for listings and availability',
			'Mobile-first layout built for on-the-go browsing'
		],
		results: [
			{ value: '2', label: 'Distinct user roles supported' },
			{ value: '6', label: 'Filter criteria combinable at once' },
			{ value: '100%', label: 'Mobile-first breakpoints' }
		],
		stack: ['SvelteKit', 'TypeScript', 'REST API', 'PostgreSQL', 'Tailwind CSS']
	},
	{
		slug: 'verse',
		title: 'Verse',
		category: 'UI/UX',
		type: 'NFT Marketplace Concept',
		year: '2024',
		role: 'UI/UX Designer',
		tagline: 'A marketplace that puts art first.',
		summary:
			'A dark, gallery-like marketplace concept where collections and creators take centre stage — and the interface gets out of the way.',
		tags: ['UI Design', 'Design System', 'Prototyping'],
		visual: 'verse',
		accent: '#ff5ca8',
		accent2: '#7c5cff',
		challenge:
			'NFT marketplaces all look the same: neon grids, endless badges, and so much interface that the artwork becomes a thumbnail. Verse needed to feel like walking into a gallery at night.',
		approach: [
			'Treated each artwork as the hero with generous breathing room and a quiet, near-black interface.',
			'Designed a small design system of gallery cards, creator chips, and bidding controls with clear states.',
			'Used pink and violet gradients sparingly, only to guide the eye toward price and ownership details.',
			'Prototyped browse, collect, and bid flows with realistic content to test the hierarchy.'
		],
		highlights: [
			'Gallery-first browse layout with artwork as the focus',
			'Creator profiles and collection pages with clear hierarchy',
			'Bid and listing states designed for every edge case',
			'Compact design system with reusable tokens',
			'High-fidelity prototype covering three core flows'
		],
		results: [
			{ value: '3', label: 'Core flows prototyped end-to-end' },
			{ value: '24', label: 'Reusable components in the system' },
			{ value: '1', label: 'Rule: art always comes first' }
		],
		stack: ['Figma', 'Design Tokens', 'Prototyping']
	}
];

export const projectCategories: Array<'All' | ProjectCategory> = ['All', 'Web3', 'Web Apps', 'UI/UX'];

export function getProject(slug: string): Project | undefined {
	return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
	const index = projects.findIndex((project) => project.slug === slug);
	return projects[(index + 1) % projects.length];
}

export const featuredProjects = projects.filter((project) => project.featured);
