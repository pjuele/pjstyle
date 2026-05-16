# pjstyle

nono.sh-inspired Next.js design system — monospace, sharp corners, terracotta accent — with ShadCN theming and a `/stylethis` Claude Code command.

## What this is

A Next.js + Tailwind + ShadCN project pre-configured with the [nono.sh](https://nono.sh/) aesthetic:

- **GeistMono as the default body font** — not just for code
- **Sharp corners everywhere** — `--radius: 0`, globally enforced
- **Single accent color** — terracotta `#e8734a`, used sparingly
- **Warm off-white / near-black backgrounds** with hairline borders
- **Light and dark mode** — initialises to system preference, one-click toggle
- **ShadCN** for accessibility primitives (focus, ARIA, keyboard nav), fully re-themed

## Using in a new project

If you use Claude Code, run `/stylethis` from any Next.js + Tailwind + ShadCN project and it will copy the design system in automatically.

For manual setup see [USAGE.md](USAGE.md).

## Stack

- [Next.js](https://nextjs.org/) (App Router)
- [Tailwind CSS](https://tailwindcss.com/) v4
- [ShadCN](https://ui.shadcn.com/) (Nova preset, Radix base)
- [Geist](https://vercel.com/font) (via `next/font/google`)
- [next-themes](https://github.com/pacocoursey/next-themes)
- [Lucide](https://lucide.dev/) icons

## Components

### Custom (`components/nono/`)

| Component | Description |
|---|---|
| `Eyebrow` | Small uppercase label above a heading |
| `Divider` | Hairline separator |
| `Section` | Content wrapper — `max-w-4xl`, `mx-auto`, `px-6 py-20` |
| `Terminal` | Dark-bg code/terminal block with optional prompt prefix |
| `InlineCode` | Inline code span |
| `ThemeToggle` | Sun/moon toggle, system-preference default |
| `SocialLink` | Icon-only link with tooltip |
| `SpecialButton` | Outlined link button with icon + label |
| `NavBar` | Layout primitive with Left / Center / Right slots |
| `HouseStyleNavBar` | Prescriptive nav — pass props, get nono style |

### ShadCN (pre-installed and themed)

Button, Badge, Separator, Card, Dialog, DropdownMenu, NavigationMenu, Sheet, Tooltip

## Demo

```bash
npm run dev
```

Open `http://localhost:3000` — the home page shows every component named and rendered.

## Docs

- [USAGE.md](USAGE.md) — full manual: setup, components, theming, gotchas
- [NEXT_STEPS.md](NEXT_STEPS.md) — planned `npx pjstyle init` CLI
