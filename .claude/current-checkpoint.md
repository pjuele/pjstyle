# Checkpoint — pjstyle

## Project State

A complete Next.js + Tailwind + ShadCN design system template, styled after nono.sh (minimalist, monospace-first, sharp corners, single terracotta accent #e8734a).

The project is fully working and running at `http://localhost:3003`.

## What's Built

### Core theme
- `app/nono-theme.css` — authoritative token file (light + dark, oklch values). **Only file to edit for theme changes.**
- `app/globals.css` — imports Tailwind, ShadCN, then nono-theme last (cascade order matters)
- `app/layout.tsx` — Geist fonts, ThemeProvider (next-themes), TooltipProvider, `suppressHydrationWarning` on `<html>`

### Custom nono components (`components/nono/`)
- `Eyebrow` — small uppercase label
- `Divider` — hairline separator
- `Section` — content wrapper with max-w-4xl, mx-auto, px-6 py-20
- `Terminal` — dark-bg code block with optional prompt prefix
- `InlineCode` — inline code span
- `ThemeToggle` — sun/moon toggle, initialises to system preference
- `SocialLink` — icon-only link with tooltip, uses NavLinkItem type
- `SpecialButton` — outlined link button with icon + text (e.g. GitHub button)
- `NavBar` — pure layout primitive with Left/Center/Right slots
- `HouseStyleNavBar` — prescriptive variant, takes props, enforces nono style
- `types.ts` — `NavLinkItem` type (`href`, `label`, `icon?`, `tooltip?`)
- `index.ts` — barrel export for all of the above

### ShadCN components installed and themed
Button, Badge, Separator, Card, Dialog, DropdownMenu, NavigationMenu, Sheet, Tooltip — all render sharp corners via global `* { border-radius: 0 !important }` in nono-theme.css.

### Demo page (`app/page.tsx`)
Shows every component named and rendered. HouseStyleNavBar at the top as a real sticky nav.

### Docs
- `USAGE.md` — human-readable manual covering all components, setup steps, theming, gotchas
- `CLAUDE.md` — agent instructions + pointer to NEXT_STEPS.md
- `NEXT_STEPS.md` — plan for `npx pjstyle init` CLI

### Slash command
`~/.claude/commands/stylethis.md` — `/stylethis` command available in any project. Checks prerequisites, shows summary, copies nono files into target project. User edited it to also unconditionally run `npx shadcn@latest add tooltip`.

## Key Technical Decisions

- **Token format**: oklch (Tailwind v4 native) — hex values documented in comments for reference
- **Dark mode**: `next-themes` with `attribute="class"`, `defaultTheme="system"`. Requires `suppressHydrationWarning` on `<html>` or React logs hydration mismatch.
- **Sharp corners**: ShadCN Nova preset hardcodes `rounded-*` classes, so `* { border-radius: 0 !important }` in nono-theme.css overrides globally. `.rounded-full` preserved for avatars.
- **Brand icons**: Lucide dropped GitHub/Discord/LinkedIn. Use inline SVG function components. `NavLinkItem.icon` type is `React.ComponentType<{ size?: number }>` (not `LucideIcon`) to accommodate both.
- **Keys in nav maps**: use `item.label` not `item.href` as React key — demo uses `href="#"` throughout which causes duplicate key errors.
- **Body font**: GeistMono is the default body font (not just code). GeistSans available via `var(--font-geist-sans)`.
- **Local dev**: always use `localhost`, not the network IP. next-themes uses localStorage which is origin-scoped.

## Gotchas Documented in USAGE.md
1. `suppressHydrationWarning` on `<html>` required for next-themes
2. `key` must use `item.label` not `item.href` in nav link maps
3. Sharp corners need `!important` override — ShadCN Nova hardcodes `rounded-*`
4. Always use `localhost` for dev, not network IP

## Next Steps
Build `npx pjstyle init` CLI — Node.js script that does what `/stylethis` does, published to npm. Details in `NEXT_STEPS.md`. This repo would contain both the design system and the CLI that installs it.

## User Preferences (technical)
- No fluff in responses
- Spartan communication
- Prefers composition-based components over prop-heavy APIs, but appreciates a prescriptive "house style" variant alongside the primitive
- Wants all discovered gotchas documented in USAGE.md immediately
