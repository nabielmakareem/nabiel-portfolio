export const site = {
	name: 'Nabiel Makareem',
	shortName: 'Nabiel',
	initials: 'NM',
	role: 'Full-Stack Developer & UI Engineer',
	email: 'nabielmakareem10@gmail.com',
	location: 'Indonesia',
	timezone: 'GMT+7',
	availability: 'Available for freelance & collaborations',
	description:
		'Portfolio of Nabiel Makareem — a full-stack developer and design-minded builder crafting fast, expressive websites, web apps, and Web3 experiences with SvelteKit, TypeScript, and Tailwind CSS.',
	socials: [
		{ label: 'GitHub', href: 'https://github.com/nabielmakareem', icon: 'github' },
		{ label: 'Email', href: 'mailto:nabielmakareem10@gmail.com', icon: 'mail' }
	]
} as const;

export const navLinks = [
	{ label: 'Home', href: '/' },
	{ label: 'About', href: '/#about' },
	{ label: 'Services', href: '/#services' },
	{ label: 'Work', href: '/work' },
	{ label: 'Contact', href: '/contact' }
] as const;

export const stats = [
	{ value: '4+', label: 'Years writing code' },
	{ value: '30+', label: 'Projects & experiments' },
	{ value: '12+', label: 'Tools & frameworks' },
	{ value: '100%', label: 'Detail-obsessed' }
] as const;

export const marqueeSkills = [
	'SvelteKit',
	'TypeScript',
	'Tailwind CSS',
	'JavaScript',
	'Node.js',
	'Java',
	'Spring Boot',
	'Kotlin',
	'PostgreSQL',
	'REST APIs',
	'Figma',
	'UI / UX',
	'Git & GitHub',
	'Web3 Interfaces'
] as const;

export interface Service {
	number: string;
	icon: string;
	title: string;
	description: string;
	deliverables: string[];
	featured?: boolean;
}

export const services: Service[] = [
	{
		number: '01',
		icon: 'code',
		title: 'Web Development',
		description:
			'Fast, accessible, production-ready websites and apps built with SvelteKit, TypeScript, and modern tooling.',
		deliverables: ['SvelteKit / SPA', 'Responsive builds', 'SSR & SEO-ready'],
		featured: true
	},
	{
		number: '02',
		icon: 'pen',
		title: 'UI / UX Design',
		description:
			'Interfaces that feel obvious to use and impossible to forget — from wireframes to design systems and pixel-perfect handoff.',
		deliverables: ['Wireframes & flows', 'Design systems', 'Prototypes in Figma']
	},
	{
		number: '03',
		icon: 'cube',
		title: 'Web3 Experiences',
		description:
			'Landing pages, dashboards, and dApp interfaces that make decentralized products feel human, trustworthy, and easy to use.',
		deliverables: ['Landing pages', 'Wallet-ready UI', 'Data dashboards']
	},
	{
		number: '04',
		icon: 'server',
		title: 'Backend & APIs',
		description:
			'Reliable server-side logic, REST APIs, and databases with Java, Spring Boot, Node.js, and PostgreSQL.',
		deliverables: ['REST API design', 'Auth & validation', 'Database modelling']
	},
	{
		number: '05',
		icon: 'spark',
		title: 'Motion & Interaction',
		description:
			'Purposeful micro-interactions, scroll storytelling, and transitions that bring interfaces to life without slowing them down.',
		deliverables: ['Micro-interactions', 'Scroll storytelling', 'Page transitions']
	},
	{
		number: '06',
		icon: 'bolt',
		title: 'Performance & SEO',
		description:
			'Core Web Vitals, accessibility, and technical SEO baked in from the first commit so your site is found — and fast.',
		deliverables: ['Core Web Vitals', 'WCAG-friendly a11y', 'Meta & structured data']
	}
];

export interface ProcessStep {
	number: string;
	title: string;
	description: string;
	tags: string[];
}

export const processSteps: ProcessStep[] = [
	{
		number: '01',
		title: 'Discover',
		description:
			'We start with a conversation. Goals, audience, references, scope — I ask the questions that shape the right solution before anything gets built.',
		tags: ['Brief', 'Scope', 'Roadmap']
	},
	{
		number: '02',
		title: 'Design',
		description:
			'Structure first, then style. I map the user journey, design the interface, and align on the look and feel before writing a single line of code.',
		tags: ['Wireframes', 'UI design', 'Sign-off']
	},
	{
		number: '03',
		title: 'Build',
		description:
			'Clean, typed, component-driven code. You get regular previews, so there are no surprises at launch — only progress you can click through.',
		tags: ['SvelteKit', 'CMS / API', 'QA']
	},
	{
		number: '04',
		title: 'Launch & refine',
		description:
			'We ship, measure, and polish. Performance checks, responsive QA, analytics, and support after launch to keep everything running smoothly.',
		tags: ['Deploy', 'Performance', 'Support']
	}
];

export const toolbox = [
	{ label: 'Frontend', items: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'JavaScript'] },
	{ label: 'Backend', items: ['Node.js', 'Java', 'Spring Boot', 'PostgreSQL', 'REST APIs'] },
	{ label: 'Design & tools', items: ['Figma', 'Kotlin', 'Git & GitHub', 'Vercel'] }
] as const;

export interface FaqItem {
	question: string;
	answer: string;
}

export const faqs: FaqItem[] = [
	{
		question: 'What kind of projects do you take on?',
		answer:
			'Landing pages, company profiles, dashboards, web apps, and Web3 interfaces — from a single polished page to a complete product. If it lives on the web and needs to feel great, I am interested.'
	},
	{
		question: 'What does your tech stack look like?',
		answer:
			'For the frontend I reach for SvelteKit, TypeScript, and Tailwind CSS. On the backend I am comfortable with Node.js, Java / Spring Boot, Kotlin, and PostgreSQL. I pick the simplest stack that fits the problem.'
	},
	{
		question: 'Do you work with existing designs or from scratch?',
		answer:
			'Both. I can turn your Figma file into a pixel-accurate, responsive build, or design and build the whole experience from a blank canvas — starting with user flows and a clear visual direction.'
	},
	{
		question: 'How long does a typical project take?',
		answer:
			'A focused landing page usually takes 1–2 weeks; a multi-page site or web app takes 3–6 weeks depending on scope and how quickly feedback comes back. You will get a clear timeline before we start.'
	},
	{
		question: 'How do we start?',
		answer:
			'Send a short message through the contact form with your idea, timeline, and budget range. I will reply within 24–48 hours with next steps and a few questions to get the ball rolling.'
	}
];
