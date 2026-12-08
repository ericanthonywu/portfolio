# Eric Anthony: Personal Portfolio Website

## Project Overview
This is a static personal portfolio website for Eric Anthony, a Senior Software Engineer specializing in backend development. The site is designed to attract recruiters and clients for freelance and full-time roles.

## Tech Stack
- HTML5: Semantic structure with SEO meta tags and Open Graph.
- Vanilla CSS: Custom design system with CSS custom properties, glassmorphism, and animations.
- Vanilla JavaScript: No frameworks for app logic. `script.js` is an IIFE of isolated init systems.
- GSAP 3.13 + ScrollTrigger + SplitText + ScrambleTextPlugin: Self-hosted in `vendor/`. Drives all scroll choreography and text reveals.
- Native scrolling: Anchor links use `window.scrollTo({behavior:'smooth'})`. Do not reintroduce scroll hijacking.
- WebGL (raw, no three.js): Hero aurora fragment shader (`initHeroAurora`) with a CSS-orb fallback when unavailable.
- Canvas 2D: Interactive hero node-mesh with traveling packets (`initHeroMesh`).
- PWA: Full Progressive Web App with `manifest.json` and `service-worker.js` using a network-first strategy.
- Lottie: `lottie-player` for hero and section accent animations.
- Web3Forms: Contact form email delivery (requires access key setup).

### Build steps after editing script.js
1. Run `npx terser script.js -c -m -o script.min.js` (`index.html` loads `script.min.js`).
2. Bump `CACHE_NAME` in `service-worker.js` so returning visitors get the new bundle.

### Animation architecture rules
- Never put `scroll-behavior: smooth` back on `html`. It turns load-time hash and scroll-restoration jumps into slow glides that ScrollTrigger interrupts mid-flight.
- Anchor and back-to-top links pass `behavior:'smooth'` explicitly in JS instead.
- Refresh always restarts at the top. The inline head script sets `history.scrollRestoration = 'manual'` because browser restoration races reveal and ScrollTrigger setup.
- Deep links (`#section`) still navigate via `restoreMidPageLoad()`, which fast-forwards animation-linked triggers born past their start and force-reveals stragglers after `ScrollTrigger.refresh()`.
- Callback-based systems (odometer counters, back-to-top) each run their own born-visible check. Any new reveal or trigger must handle the hash-load case.
- The snap assist (`initSnapAssist`) stays disarmed until initial scrolling settles. Any programmatic scroll must call `markProgrammaticScroll()` or the assist will hijack it.
- Scrubbed effects that must finish (such as the experience timeline) need end points where scroll-snap allows resting (`end: 'bottom bottom'`, not `'bottom 75%'`).
- All copy is sacred. Animations must never add, remove, or alter visible words.
- Content hiding is gated behind the `html.js` class, added by an inline head script with a 2.5s boot-guard. Crawlers and no-JS browsers always see everything.
- `prefers-reduced-motion` skips the preloader, canvases, and all GSAP motion. This is checked in JS and targeted CSS overrides.
- Touch devices skip the custom cursor, magnetic effects, and card tilt. Scroll reveals and canvases still run at reduced density.
- Any element GSAP animates needs `transition-property` excluding `transform` and `opacity` (see the override block in `styles.css`). A CSS transition on a GSAP-tweened property drags the tween and can corrupt `gsap.from()` end-values.
- Prefer `gsap.set(...)` plus `gsap.to(...)` with explicit values over `gsap.from()` for reveals. Explicit end values are immune to computed-style corruption.
- Use `clearProps` when inline styles from a reveal would override a CSS `:hover` transform (such as skills tags).

## File Structure
```
/Users/ericanthony/Projects/ericanthony/
├── index.html          # Main HTML, all sections in single page
├── styles.css          # Complete stylesheet with responsive breakpoints
├── script.js           # All interactivity, animations, PWA registration
├── manifest.json       # PWA manifest
├── service-worker.js   # Offline-capable service worker
├── AGENTS.md           # This file
├── animations/
│   ├── hero-coding.json        # Hero section: animated terminal with typing code lines
│   ├── skills-network.json     # Skills section: orbiting network nodes constellation
│   ├── experience-rocket.json  # Experience section: rocket with flame trail
│   └── contact-envelope.json   # Contact section: animated envelope with letter
└── icons/
    ├── icon-72x72.svg
    ├── icon-96x96.svg
    ├── icon-128x128.svg
    ├── icon-144x144.svg
    ├── icon-152x152.svg
    ├── icon-192x192.svg
    ├── icon-384x384.svg
    └── icon-512x512.svg
```

## Design System

### Color Tokens
| Token | Value | Usage |
|-------|-------|-------|
| `--bg-primary` | `#0a0a0f` | Main background |
| `--bg-secondary` | `#111118` | Alternate sections |
| `--bg-tertiary` | `#1a1a24` | Deeper elements |
| `--accent-primary` | `#6c5ce7` | Primary purple |
| `--accent-secondary` | `#a29bfe` | Lighter purple |
| `--text-primary` | `#f0f0f5` | Headings |
| `--text-secondary` | `#8888a0` | Body text |
| `--success` | `#00b894` | Active and available indicators |

### Typography
- Primary: Inter (Google Fonts) for all UI text.
- Monospace: JetBrains Mono for labels, dates, and code-like elements.

### Responsive Breakpoints
| Breakpoint | Target |
|------------|--------|
| ≤1024px | Tablet landscape |
| ≤900px | Tablet portrait |
| ≤768px | Mobile (hamburger nav) |
| ≤480px | Small mobile |
| ≤360px | Very small devices |
| max-height: 500px + landscape | Landscape mobile |

## Page Sections
1. Hero: Name, typed title animation, CTA buttons, stats counters, and Lottie animation.
2. About (01): Bio and 4 highlight cards (Scalable Architecture, Full-Stack Capable, Team Leadership, Engineering Mindset).
3. Skills (02): 5 categories: Languages, Frameworks, Databases, Cloud, and Specializations.
4. Experience (03): Timeline covering GoTo/GoPay, Noice, 1Engage, Ajaib, Halodoc, and PT Inovatif.
5. Portfolio (04): 12 project cards including The Luxe Week, 1Engage, Niosoapp, Splitoff, Socialbread, Blanjaseru, Edodon, Optics POS, GoPay Insurance, Noice, Halodoc, and Ajaib.
6. Education (05): Universitas Tarumanagara, Purwadhika, and SMK Immanuel.
7. Contact (06): Info panel and Web3Forms contact form with mailto fallback.
8. Footer: Logo and copyright.

## Contact Form Setup
The contact form uses Web3Forms (free tier). To activate:
1. Go to https://web3forms.com.
2. Enter email `ericanthonywu89@gmail.com`.
3. Check email for the access key.
4. Replace the `access_key` value in `script.js` inside the contact form submit handler.

Fallback: If the key is not set, the form falls back to `mailto:` and opens the user email client.

## Key Features
- Preloader: `<EA />` with progress bar, once per session, curtain-wipe into hero intro.
- Hero intro timeline: SplitText char-cascade title (per-char gradient preserved via `preserveNameGradient`), plus staggered badge, description, buttons, and stats.
- WebGL aurora and node mesh: Cursor-reactive hero background. Click or tap fires packets between nodes with an expanding broadcast wave that runs every 8s.
- Custom cursor: Dot and lagging ring that morphs over interactive elements on fine pointers.
- Cursor constellation trail: Site-wide canvas (`initCursorTrail`, screen-blended, z 1300) where cursor movement leaves linked fading nodes.
- Hero title ripple: After the intro, hovering the h1 lifts characters in a gaussian wave (`enableTitleRipple`).
- Rolling-text hover: Hero buttons roll letters up on hover (`initRollingLinks` builds duplicate spans, aria-labels preserve accessibility). Nav links are excluded at Eric's request.
- Energy border: Featured portfolio cards get a rotating conic-gradient ring on hover (CSS `@property --ea-angle`). Do not reintroduce hover scrambles on content text.
- Section title parallax: Titles drift ±28px against scroll for depth. Velocity-skew was removed because Eric dislikes scroll-feel modifiers.
- Odometer stats: Hero counters are rolling digit columns (`buildOdometer`) with aria-labels carrying the real values.
- Hero title proximity glow: The char ripple also casts a cursor-following text-shadow glow.
- Hero Lottie tilt: The terminal leans toward the cursor on desktop.
- Gyroscope parallax: Hero background shifts with device tilt on Android. iOS is skipped to avoid the permission prompt.
- Smart nav: Header hides scrolling down past 400px and returns scrolling up. It never hides with the drawer open.
- Timeline dot ignite: Hovering an experience card lights its timeline dot using CSS only.
- Back-to-top: Injected node-styled button that appears after 600px.
- Konami code: ↑↑↓↓←→←→BA triggers a 4s mesh system overload with packet storm, waves, and burst.
- Footer reveal: Uses the catch-all batch. Its start threshold must stay near `'top 98%'` or bottom-hugging elements never trigger.
- Section snap: Native CSS `scroll-snap-type: y mandatory` on `html` with `scroll-snap-align: start` and `scroll-margin-top: 60px` per `section[id]`, plus `scroll-snap-align: end` on `.footer`.
- Section snap behavior: Bidirectional and gesture-integrated, requested by Eric for faster section transitions. Anchor links use `scrollIntoView` to land on the same snap geometry. Do not replace it with a JS version. The fallback for `mandatory` is `proximity`.
- Magnetic elements: Buttons, nav links, and contact rows attract toward the cursor.
- Tilt and spotlight cards: Portfolio, about, education, and skills cards tilt in 3D with pointer-tracked glow.
- Scroll choreography: ScrollTrigger reveals per section, including scramble-in labels, masked title lines, skills tag pops, education flip-ups, and word-by-word About paragraphs.
- Experience timeline: Progress line draws on scroll with a glowing packet riding it, and dots ignite as passed.
- Nav: Scroll-spy and sliding magic-line indicator on desktop, with staggered drawer links on mobile.
- Scroll progress bar: Gradient bar at the viewport top.
- Counter animation: Stats count up with eased cubic animation.
- Typed text effect: Hero subtitle cycles through roles.
- Contact form: Ripple on submit, packet burst on success, and Web3Forms plus mailto fallback.
- Mobile nav: Hamburger menu with slide-in drawer.
- Experience accordion: Cards collapse on mobile and stay expanded on desktop.
- PWA: Installable, offline-capable, with a themed splash screen and precached vendor libs.
- Lottie: Self-hosted JSON animations via `lottie-player` in Hero, Skills, Experience, and Contact sections.

## Personal Information
- Name: Eric Anthony
- Email: ericanthonywu89@gmail.com
- LinkedIn: https://www.linkedin.com/in/ericanthonywu/
- Do not display the WhatsApp number on the website.

## Content Guidelines
- Tone: Professional, approachable, and confident.
- Focus: Backend engineering expertise with full-stack capability.
- Goal: Attract freelance clients and full-time recruiters.
- Keywords: Scalable, production-ready, clean architecture, performance optimization.
- Experience: 7+ years (computed dynamically from 2019 in `index.html`), 10+ projects, 5+ companies.

## Deployment Notes
- Static site that deploys to Vercel, Netlify, GitHub Pages, or any static host.
- Service worker requires HTTPS in production.
- For local development, run `python3 -m http.server 8080` or any static server.
- Manifest paths assume root deployment (all paths start with `/`).
