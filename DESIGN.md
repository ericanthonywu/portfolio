# Design Direction: Eric Anthony Engineering Portfolio

## Design Read
Reading this as: senior backend and AI systems engineering portfolio for CTOs, hiring managers, and technical recruiters, in an editorial systems-blueprint language aligned with ericanthonywu.github.io, dial ENERGY 2 / RHYTHM 3 / MOTION 1.

## Dials
- Dial: ENERGY 2 / RHYTHM 3 / MOTION 1
- Identity Motif: The EA Slate-and-Cobalt specification bar (a 3px royal cobalt bottom rule on the EA monogram and top rule on primary architectural panels, paired with numbered monospace specification indices).

## Brand Alignment & Theme Strategy (R-21, R-34)
- Dual first-class themes (Light and Dark) controlled by an instant header toggle with `localStorage` persistence and `prefers-color-scheme` fallback.
- Light theme matches `ericanthonywu.github.io` directly (`#f8fafc` slate page, `#ffffff` surface, `#0f172a` ink, `#1d4ed8` royal cobalt accent) so visitors moving between both sites experience one coherent brand.
- Dark theme uses deep architectural slate (`#0b1120` page, `#111827` surface, `#172033` elevated blueprint panel, `#f1f5f9` ink, `#60a5fa` cobalt text accent, `#1d4ed8` solid CTA fill) for engineers reviewing technical diagrams at night.

## Verified Color Tokens (R-25, R-29)

### Light Theme (`[data-theme="light"]`)
- `--bg-page`: `#f8fafc`
- `--bg-surface`: `#ffffff`
- `--bg-subtle`: `#eef2f6`
- `--ink-primary`: `#0f172a` (17.06:1 on page, 17.85:1 on surface)
- `--ink-secondary`: `#334155` (9.20:1 on subtle)
- `--ink-muted`: `#475569` (6.74:1 on subtle)
- `--accent-solid`: `#1d4ed8` (6.70:1 with `#ffffff` button text)
- `--accent-solid-hover`: `#1e40af` (8.72:1 with `#ffffff` button text)
- `--accent-text`: `#1d4ed8` (6.70:1 on surface)
- `--accent-tint`: `#eff6ff` with `#1e40af` text (8.01:1)
- `--status-tint`: `#ecfdf5` with `#065f46` text (7.29:1)
- `--border-subtle`: `#cbd5e1`
- `--border-control`: `#64748b` (4.23:1 minimum non-text contrast across all light surfaces)

### Dark Theme (`[data-theme="dark"]`)
- `--bg-page`: `#0b1120`
- `--bg-surface`: `#111827`
- `--bg-subtle`: `#172033`
- `--ink-primary`: `#f1f5f9` (17.19:1 on page, 16.19:1 on surface)
- `--ink-secondary`: `#cbd5e1` (10.96:1 on subtle)
- `--ink-muted`: `#94a3b8` (6.34:1 on subtle, 6.92:1 on surface)
- `--accent-solid`: `#1d4ed8` (6.70:1 with `#ffffff` button text)
- `--accent-solid-hover`: `#2563eb` (5.17:1 with `#ffffff` button text)
- `--accent-text`: `#60a5fa` (6.40:1 on subtle, 6.98:1 on surface)
- `--accent-tint`: `#172554` with `#93c5fd` text (8.15:1)
- `--status-tint`: `#062c22` with `#34d399` text (7.85:1)
- `--border-subtle`: `#1e293b`
- `--border-control`: `#7588a3` (4.50:1 minimum non-text contrast across all dark surfaces)

## Typography (R-06)
- Primary UI & Prose: `Plus Jakarta Sans` (400, 500, 600, 700, 800) to match `ericanthonywu.github.io` and reflect Jakarta engineering roots with crisp geometric legibility.
- Technical Monospace: `JetBrains Mono` (500, 600) strictly for Title Case section indices (`01 / System Architecture`), system diagram node labels, latency metrics, date ranges, and stack identifiers without wide-tracking ALL-CAPS shouting.

## Written Reasons for Major Visual Decisions (R-31)
- Color palette: Slate neutrals plus one royal cobalt accent unify the developer portfolio with the client consulting domain while keeping WCAG AA contrast above 6.3:1 for text and 4.2:1 for control borders in both themes.
- Layout rhythm (RHYTHM 3): Six distinct section compositions prevent template repetition (1: asymmetric hero + production metrics ledger, 2: interactive tabbed SVG architecture blueprint viewer, 3: two-column sticky career timeline ledger, 4: horizontal specification matrix for tech stack, 5: searchable and filterable 12-project index with empty state, 6: compact academic strip + split contact form).
- Architecture SVG diagrams: Inline theme-aware SVGs replace decorative Lottie animations so senior reviewers can inspect real service topology, message queues, and payment flows.
- Motion (MOTION 1): Instant CSS transitions on interactive states (150ms to 220ms) keep the page responsive, eliminate scroll hijacking, and respect `prefers-reduced-motion`.
- Radii scale (R-11): Structured radii (`6px` tags/inputs, `10px` buttons/monogram, `14px` specification panels) distinguish controls from containers without uniform pill shapes.
- Glassmorphism & elevation (R-10, R-12, R-13): Backdrop blur appears only on the sticky top header (1 element), glow is absent, and subtle shadow marks only elevated interactive controls.
