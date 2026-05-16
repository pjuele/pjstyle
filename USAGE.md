# USAGE.md

How to use this design system in a new project.

## Table of Contents

- [What this is](#what-this-is)
- [Files to copy](#files-to-copy)
- [Setup steps](#setup-steps)
- [Dark mode and ThemeProvider](#dark-mode-and-themeprovider)
- [Custom nono components](#custom-nono-components)
- [ShadCN components](#shadcn-components)
- [Theming](#theming)
- [Typography](#typography)
- [Adding more ShadCN components](#adding-more-shadcn-components)
- [Known gotchas](#known-gotchas)

---

## What this is

A Next.js + Tailwind + ShadCN project pre-configured with the nono.sh aesthetic:
monospace body font, sharp corners, single terracotta accent (`#e8734a`), warm
off-white / near-black backgrounds, hairline borders.

ShadCN handles accessibility (focus management, ARIA, keyboard nav). The visual
tokens override ShadCN's defaults so every component renders in the nono style
automatically.

---

## Files to copy

When starting a new project, copy these into it:

| File | Purpose |
|---|---|
| `app/nono-theme.css` | Authoritative token file — edit this, nothing else, for theme changes |
| `app/globals.css` | Wires Tailwind + ShadCN + nono-theme together |
| `app/layout.tsx` | Root layout — includes `ThemeProvider`, `TooltipProvider`, and Geist font setup |
| `components/nono/` | Custom nono components |
| `components/ui/` | ShadCN components (already themed) |
| `lib/utils.ts` | ShadCN `cn()` utility |
| `components.json` | ShadCN config — needed for `npx shadcn add` to work correctly |

---

## Setup steps

1. Scaffold a new Next.js project with TypeScript and Tailwind.
2. Run `npx shadcn@latest init -y --template next --base radix --css-variables --preset nova`.
3. Run `npm install next-themes`.
4. Copy the files listed above into your project.
5. In `globals.css`, confirm the import order is:
   ```css
   @import "tailwindcss";
   @import "tw-animate-css";
   @import "shadcn/tailwind.css";
   @import "./nono-theme.css";   /* must be last */
   ```
6. In `app/layout.tsx`, confirm the `<html>` tag has `suppressHydrationWarning` and the provider nesting order is correct:
   ```tsx
   <html lang="en" className={...} suppressHydrationWarning>
     <body>
       <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
         <TooltipProvider>{children}</TooltipProvider>
       </ThemeProvider>
     </body>
   </html>
   ```
   `suppressHydrationWarning` on `<html>` is required — `next-themes` injects a `style` attribute client-side to set `color-scheme`, which doesn't exist in the server-rendered HTML. Without this flag React logs a hydration mismatch warning and may fail to attach event handlers.

---

## Dark mode and ThemeProvider

Dark mode is handled by `next-themes`. It is configured in `layout.tsx` with:

- `attribute="class"` — adds/removes the `dark` class on `<html>`, which triggers `nono-theme.css`'s `.dark` token overrides
- `defaultTheme="system"` — initialises to the OS preference
- `enableSystem` — watches for OS preference changes at runtime
- `disableTransitionOnChange` — prevents a flash of unstyled content when switching

**`ThemeToggle` component** handles the UI for switching. It reads `resolvedTheme`
(the actual applied theme after system preference is resolved) rather than `theme`
(which might be `"system"`), so the icon is always correct.

It renders nothing during SSR (returns a blank placeholder) to avoid a hydration
mismatch — this is intentional, not a bug.

```tsx
import { ThemeToggle } from "@/components/nono"

// Drop it anywhere — in a nav, a footer, a settings panel
<ThemeToggle />
```

---

## Custom nono components

All in `components/nono/`. Import from the barrel:

```tsx
import {
  Eyebrow, Divider, Section, Terminal, InlineCode,
  ThemeToggle, SocialLink, SpecialButton, NavBar, HouseStyleNavBar
} from "@/components/nono"
import type { NavLinkItem } from "@/components/nono"
```

### `<Eyebrow>`

Small uppercase label above a heading.

```tsx
<Eyebrow>section label</Eyebrow>
```

### `<Divider>`

Full-width hairline separator using the `--border` token.

```tsx
<Divider />
```

### `<Section>`

Content wrapper with `max-w-4xl`, `mx-auto`, `px-6 py-20`. Pass `full` to
remove the max-width constraint.

```tsx
<Section>...</Section>
<Section full>...</Section>
```

### `<Terminal>`

Dark-background code/terminal block. Pass `prompt` for a prefix character.

```tsx
<Terminal prompt="$">npm install</Terminal>
<Terminal>output text here</Terminal>
```

### `<InlineCode>`

Inline code span with code-bg and border.

```tsx
<p>Edit <InlineCode>nono-theme.css</InlineCode> to change tokens.</p>
```

### `<ThemeToggle>`

See [Dark mode and ThemeProvider](#dark-mode-and-themeprovider) above.

### `NavLinkItem` type

The shared data shape used by `SocialLink`, `SpecialButton`, and `HouseStyleNavBar`:

```ts
interface NavLinkItem {
  href: string
  label: string                                      // used as aria-label and fallback tooltip
  icon?: React.ComponentType<{ size?: number }>      // any SVG component accepting a size prop
  tooltip?: string                                   // shown in tooltip; falls back to label
}
```

`icon` accepts both Lucide icons and plain SVG function components — Lucide doesn't
include brand icons (GitHub, Discord, etc.), so those need to be inline SVG components.

### `<SocialLink>`

Icon-only link with a tooltip. Intended for social media icons in a nav or footer.

```tsx
<SocialLink item={{ href: "https://github.com/you", label: "GitHub", icon: GithubIcon, tooltip: "View on GitHub" }} />
```

### `<SpecialButton>`

Outlined link button with icon + text label. Used for a primary CTA in the nav
(e.g. a GitHub repo link, a "Get started" link).

```tsx
<SpecialButton item={{ href: "https://github.com/you/repo", label: "GitHub", icon: GithubIcon }} />
```

### `<NavBar>`

Pure layout primitive. Handles sticky positioning, `max-w-6xl` centering, `h-12`
height, and a hairline bottom border. Zero opinions about content — compose
`NavBar.Left`, `NavBar.Center`, and `NavBar.Right` inside it.

```tsx
<NavBar>
  <NavBar.Left>
    <span className="text-sm font-bold font-mono">brand</span>
  </NavBar.Left>
  <NavBar.Center>
    {/* nav links */}
  </NavBar.Center>
  <NavBar.Right>
    <ThemeToggle />
    <SocialLink item={...} />
    <SpecialButton item={...} />
  </NavBar.Right>
</NavBar>
```

### `<HouseStyleNavBar>`

Prescriptive variant. Pass structured props and get the nono nav look with no
manual composition. Use this in most projects; reach for `NavBar` only when you
need to break out of the prescribed layout.

```tsx
<HouseStyleNavBar
  brand="my site"
  navLinks={[
    { href: "/blog", label: "Blog", icon: FileText },
    { href: "/docs", label: "Docs", icon: BookOpen },
  ]}
  socialLinks={[
    { href: "https://github.com/you", label: "GitHub", tooltip: "View on GitHub", icon: GithubIcon },
    { href: "https://discord.gg/...", label: "Discord", tooltip: "Join Discord", icon: DiscordIcon },
  ]}
  ctaButton={{ href: "https://github.com/you/repo", label: "GitHub", icon: GithubIcon }}
/>
```

Props:

| Prop | Type | Default | Description |
|---|---|---|---|
| `brand` | `React.ReactNode` | required | Logo or brand name on the left |
| `navLinks` | `NavLinkItem[]` | `[]` | Center nav links — uppercase monospace, optional icon |
| `socialLinks` | `NavLinkItem[]` | `[]` | Icon-only links before the theme toggle |
| `ctaButton` | `NavLinkItem` | — | Outlined button at the far right |
| `showThemeToggle` | `boolean` | `true` | Show/hide the dark/light toggle |

---

## ShadCN components

Already installed and themed. Import from `@/components/ui/`:

```tsx
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet"
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink } from "@/components/ui/navigation-menu"
```

**`TooltipProvider` is required** and already in `layout.tsx`. If you replace the
root layout, keep `TooltipProvider` wrapping `{children}` — `Tooltip` and
`SocialLink` will silently fail without it.

All ShadCN component files are copied into your repo (not installed as a package),
so they never auto-update. To add new ones:

```bash
npx shadcn@latest add <component-name>
```

If `npx shadcn add` regenerates `globals.css` and removes your changes, restore
the `@import "./nono-theme.css"` line at the end of the imports block.

---

## Theming

**One rule: edit `nono-theme.css` only. Never edit `globals.css` for visual changes.**

`nono-theme.css` defines tokens for both `:root` (light) and `.dark`. Every
ShadCN and nono component reads from these tokens. Changing a value here changes
it system-wide.

The nono-specific tokens (not part of ShadCN's standard set) are prefixed `--nono-*`:

| Token | Used for |
|---|---|
| `--nono-surface` | Subtle surface tint on cards/sections |
| `--nono-surface-hover` | Hover state for surface elements |
| `--nono-terminal-bg` | `<Terminal>` background |
| `--nono-terminal-text` | `<Terminal>` text |
| `--nono-code-bg` | `<InlineCode>` background |
| `--nono-code-text` | `<InlineCode>` text |
| `--nono-accent-hover` | Accent color on hover |
| `--nono-accent-glow` | Transparent accent overlay |
| `--nono-muted-strong` | Slightly stronger than `--muted-foreground` |
| `--nono-border-strong` | Higher-opacity border |
| `--nono-selection-bg` | Text selection highlight |

---

## Typography

The body font is `GeistMono` — monospace as the default everywhere, not just code.
This is intentional and is the core of the nono.sh aesthetic.

`GeistSans` is available via `var(--font-geist-sans)` when you need a proportional
font for a specific element.

Key patterns:

```tsx
// Hero display
<h1 className="text-7xl font-light tracking-tighter leading-none">...</h1>

// Section heading
<h2 className="text-3xl font-medium tracking-tight">...</h2>

// Eyebrow label (use the component — raw classes shown for reference)
<p className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-mono">...</p>

// Nav / label items
<span className="text-xs uppercase tracking-wider text-muted-foreground">...</span>

// Body copy
<p className="text-base leading-relaxed max-w-xl">...</p>
```

---

## Adding more ShadCN components

```bash
npx shadcn@latest add <component-name>
```

New components use the tokens already defined in `nono-theme.css` and render in
the nono style with no extra work.

---

## Known gotchas

**Always use `localhost` for local dev, not the network IP.**
`next-themes` stores the current theme in `localStorage`, which is scoped to the
origin. Accessing the app via the local network IP (e.g. `192.168.1.x`) is a
different origin — `localStorage` returns nothing, theme hydration fails, and
React event handlers may not attach. Always use `http://localhost:<port>`.

**`NavLinkItem` keys must be unique within a list.**
`HouseStyleNavBar` and any map over `NavLinkItem[]` uses `item.label` as the React
key. If two items share the same label React will warn and behaviour is undefined.
Labels don't need to be globally unique — just unique within the same `navLinks`
or `socialLinks` array.

**Sharp corners on ShadCN components.**
The Nova preset hardcodes `rounded-*` Tailwind classes directly in component files,
which don't respond to `--radius: 0`. The global `* { border-radius: 0 !important }`
override in `nono-theme.css` handles this. If you ever intentionally want rounded
corners on a specific element, use `!rounded-<value>` to override the override.
