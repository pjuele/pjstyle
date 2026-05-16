# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Goal

This repo is a style template extracted from [nono.sh](https://nono.sh/) — a minimalist, monospace-first developer site. The goal is to reproduce its design system as a reusable starting point for new websites.

See [NEXT_STEPS.md](NEXT_STEPS.md) for the planned `npx pjstyle init` CLI — a Node.js script that installs this design system into any Next.js project, replacing the current Claude Code-only `/stylethis` command.

## Design System: nono.sh

### Aesthetic

**Technical minimalism / developer-brutalist:**
- Monospace font (`GeistMono`) used as the *base body font*, not just for code
- Zero border-radius everywhere (sharp corners), except `rounded-full` on avatar images
- Single accent color — terracotta-orange `#e8734a` — used only on CTAs and selections
- No shadows, no gradients (only a transparent accent glow overlay)
- Section dividers are hairline `h-px` lines using border color tokens
- Uppercase + wide letter-spacing for all labels, nav items, eyebrows

### Tech Stack (source site)

- **Next.js App Router**
- **Tailwind CSS** (utility-first, default 4px base)
- **Lucide** icons
- **Geist** typeface (self-hosted via Next.js, no external CDN)
- **Prism / prism-react-renderer** with Night Owl theme for code blocks

### CSS Custom Properties (Design Tokens)

All tokens live on `[data-theme="light"]` / `[data-theme="dark"]`.

**Light theme:**
```css
--background: #f9f9f7;
--background-secondary: #fafafa;
--surface: #00000005;
--surface-hover: #0000000a;
--foreground: #1a1a1a;
--muted: #888;
--muted-strong: #555;
--accent: #e8734a;
--accent-hover: #d4623b;
--accent-glow: #e8734a14;
--border: #0000001a;
--border-strong: #0003;
--code-bg: #f0f0ee;
--code-text: #1a1a1a;
--code-border: #0000001a;
--terminal-bg: #1a1a1a;
--terminal-text: #d4d4d4;
--terminal-border: #00000026;
--selection-bg: #e8734a33;
--selection-color: #1a1a1a;
--btn-primary-bg: #e8734a;
--btn-primary-text: #fff;
--btn-primary-hover: #d4623b;
```

**Dark theme (overrides):**
```css
--background: #111110;
--background-secondary: #191918;
--surface: #ffffff08;
--surface-hover: #ffffff0f;
--foreground: #e8e8e8;
--muted-strong: #aaa;
--accent-hover: #f0845e;
--accent-glow: #e8734a1f;
--border: #ffffff1a;
--border-strong: #fff3;
--code-bg: #0a0a0a;
--code-text: #d4d4d4;
--code-border: #ffffff1a;
--terminal-bg: #0a0a0a;
--terminal-border: #ffffff1a;
--selection-bg: #e8734a4d;
--selection-color: white;
--btn-primary-hover: #f0845e;
```

**Base body override:**
```css
body { letter-spacing: -0.01em; }
```

### Typography

**Fonts:**
- `GeistMono` — body, labels, nav, everything (monospace as default)
- `GeistSans` — available via `--font-sans`, used for display headings

**Font stack:**
```css
font-family: var(--font-mono), ui-monospace, monospace;
```

**Scale (Tailwind):**
- Display: `text-9xl` (128px), `text-8xl` (96px), `text-7xl` (72px) — hero only
- Headings: `text-3xl` (30px), `text-2xl` (24px)
- Body: `text-base` (16px), `text-sm` (14px)
- Labels/captions: `text-xs` (12px)

**Letter spacing patterns:**
- Hero headlines: `tracking-tighter` (-0.05em)
- Section headings, buttons: `tracking-tight` (-0.025em)
- Nav items, labels (uppercase): `tracking-wider` (0.05em)
- Section eyebrow labels: `tracking-[0.2em]`
- Footer column headings: `tracking-[0.15em]`

**Line height:**
- Hero display text: `leading-none` (1)
- Body copy and code: `leading-relaxed` (1.625)

**Font weights used:** `font-light` (300), `font-medium` (500), `font-semibold` (600), `font-bold` (700)

### Syntax Highlighting (Night Owl theme colors)

```
keywords / operators:  rgb(127, 219, 202)
punctuation:           rgb(199, 146, 234)
strings:               rgb(173, 219, 103)
builtins / functions:  rgb(130, 170, 255)
class names:           rgb(255, 203, 139)
namespaces:            rgb(178, 204, 214)
base code text:        #d6deeb
```

### Layout

**Container widths (centered with `mx-auto`):**
- Main content sections: `max-w-4xl` (896px)
- Nav / footer: `max-w-6xl` (1152px)
- Body copy paragraphs: `max-w-2xl` (672px) or `max-w-xl` (576px)
- Install snippet: `max-w-md` (448px)

**Section horizontal padding:** `px-6` (24px), no full-bleed sections

**Primary layout tool:** Flexbox (`flex`, `flex-col`, `items-center`, `justify-between`)

**Grid** used for multi-column feature grids: `grid grid-cols-2 md:grid-cols-3`, `grid md:grid-cols-5`

### Spacing Rhythm

Key vertical spacing for sections: `py-16` (64px), `py-20` (80px), `py-24` (96px)

Section headline margin-bottom: `mb-8` (32px) to `mb-16` (64px)

### Component Patterns

**Buttons (primary):**
```
bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]
hover:bg-[var(--btn-primary-hover)]
px-4 py-2 text-sm tracking-tight font-medium
no border-radius (sharp corners)
```

**Code / terminal blocks:**
```
bg-[var(--terminal-bg)] text-[var(--terminal-text)]
border border-[var(--terminal-border)]
font-mono leading-relaxed
no border-radius
```

**Inline code:**
```
bg-[var(--code-bg)] text-[var(--code-text)]
border border-[var(--code-border)]
px-1 py-0.5 text-sm
```

**Section dividers:** `<div class="h-px bg-[var(--border)]" />`

**Eyebrow labels (above section headings):**
```
text-xs uppercase tracking-[0.2em] text-[var(--muted)] font-mono
```

**Nav items:**
```
text-xs uppercase tracking-wider font-mono text-[var(--muted-strong)]
hover:text-[var(--foreground)]
```

**CTA section (outline style — no background):**
```
border border-[var(--border)] p-8 (no bg fill)
```
