# Nabiel Makareem — Personal Portfolio

A dark, futuristic personal website for **Nabiel Makareem** — Full-Stack Developer & UI Engineer.
Designed with a Web3-agency aesthetic: near-black surfaces, glassmorphism, lime/violet/cyan neon accents, oversized display typography, bento-style project artwork, and subtle scroll reveals.

**Live:** https://nabiel-portfolio-mu.vercel.app

## Tech Stack

- [SvelteKit 3](https://svelte.dev/docs/kit) + [Svelte 5](https://svelte.dev/docs/svelte/overview) (runes mode)
- [Tailwind CSS 4](https://tailwindcss.com/) (CSS-first `@theme` tokens)
- TypeScript (strict)
- Vite 8
- `@sveltejs/adapter-vercel`
- Google Fonts: Syne (display), Manrope (body), JetBrains Mono (code/labels)

## Pages

| Route | Description |
| --- | --- |
| `/` | Homepage — hero with orb visual & stats, skills marquee, about + toolbox, services, selected work, process, FAQ, CTA band |
| `/work` | All projects with category filters (Web3, Web App, UI/UX) and live counts |
| `/work/[slug]` | Case study — preview artwork, challenge, approach, highlights, results, stack, next project |
| `/contact` | Contact form with server-side validation, honeypot, pending & success states |
| `/sitemap.xml`, `/robots.txt` | Dynamic SEO endpoints |
| any unknown route | Custom 404 / error page |

## Getting Started

Requires Node 24+.

```sh
npm install
npm run dev        # start dev server at http://localhost:5173
npm run check      # svelte-check (TypeScript + Svelte diagnostics)
npm run build      # production build
npm run preview    # preview the production build
```

## Customization

Most personal content lives in two data files:

- **`src/lib/data/site.ts`** — name, role, email, socials, navigation, hero stats, marquee skills, services, process steps, toolbox groups, FAQs.
- **`src/lib/data/projects.ts`** — project list, categories, taglines, case-study copy (challenge, approach, highlights, results, stack), and artwork keys/accent colors.

Other places worth knowing:

- **`src/routes/layout.css`** — design tokens (`@theme`), global base styles, buttons, glass, reveal/marquee/orb and card styles.
- **`src/lib/components/ProjectArt.svelte`** — the six CSS/SVG project visuals (`nebula`, `lumen`, `bento`, `flow`, `kosku`, `verse`).
- **`src/lib/components/Icon.svelte`** — inline SVG icon set.

> The six projects shipped here are self-initiated concepts/design studies, not claims of client work. Replace them with your real projects in `src/lib/data/projects.ts`.

## Contact Form & Email Delivery

The contact form is a SvelteKit form action (`src/routes/contact/+page.server.ts`) that:

1. Validates name, email, subject and message on the server, with a hidden honeypot field.
2. If `RESEND_API_KEY` is configured, sends the message through [Resend](https://resend.com/).
3. Otherwise returns `delivered: false` with a pre-filled `mailto:` link, and the browser opens the visitor's email app. No fake "sent" state.

Optional environment variables (e.g. in Vercel Project Settings → Environment Variables):

| Variable | Default | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | — | Enables real email delivery via Resend |
| `CONTACT_TO_EMAIL` | `nabielmakareem10@gmail.com` | Recipient inbox |
| `CONTACT_FROM_EMAIL` | `Portfolio <onboarding@resend.dev>` | Verified sender address in Resend |

## Deploying

The project is already linked to Vercel as `nabiel-portfolio` and deployed to production with:

```sh
vercel --prod
```

For a fresh Vercel project, run `vercel link` then `vercel --prod`.

## Project Structure

```text
src/
├── app.html                    # HTML shell, fonts, early JS class
├── env.ts                      # Private env schema (Resend config)
├── lib/
│   ├── actions/reveal.ts       # IntersectionObserver scroll-reveal attachments
│   ├── components/             # Header, Footer, Icon, Logo, Orb, CtaBand, ProjectArt, ProjectCard
│   └── data/                   # site.ts, projects.ts
└── routes/
    ├── +layout.svelte          # Header / main / Footer + favicon
    ├── +page.svelte            # Homepage
    ├── +error.svelte           # Error / 404 page
    ├── layout.css              # Tailwind + design system
    ├── work/                   # Project index + [slug] case studies
    ├── contact/                # Contact page + server action
    ├── robots.txt/+server.ts
    └── sitemap.xml/+server.ts
```
