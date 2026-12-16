# Eric Anthony: Engineering Portfolio

## Project Overview
This repository contains the static engineering portfolio for Eric Anthony at `https://ericanthonywu.github.io/portfolio/`. The site presents verified production impact, career experience, technical stack specifications, and shipped software projects. Read `DESIGN.md` before you edit UI styles or layout structure.

## Tech Stack
- HTML5: Semantic document structure with Open Graph metadata and JSON-LD schema.
- Vanilla CSS: Dual-theme design tokens (`[data-theme="light"]` and `[data-theme="dark"]`) verified to WCAG AA contrast.
- Vanilla JavaScript: Zero third-party runtime dependencies. Handles theme switching, project search and filtering, mobile drawer navigation, email copy, and Web3Forms submission.
- PWA: Offline-capable `manifest.json` and `service-worker.js` scoped to `./` for GitHub Pages subpath deployment.

## Subpath and Maintenance Rules
1. Use relative `./` paths for all local assets, icons, scripts, stylesheets, and service worker registrations. GitHub Pages serves this repository under `/portfolio/`, while the client consulting site occupies the root `/`.
2. Update `CACHE_NAME` in `service-worker.js` whenever you ship asset changes.
3. Test both Light and Dark themes whenever you change any color token.
4. Keep `Plus Jakarta Sans` for UI text and `JetBrains Mono` for technical identifiers.
5. Do not display any personal phone or WhatsApp number on the public site.
6. Do not publish internal employer or client architecture blueprints or service topology diagrams on the public site.
