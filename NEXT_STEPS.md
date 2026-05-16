# Next Steps

## Build `npx pjstyle init` CLI

Convert `~/.claude/commands/stylethis.md` logic into a Node.js CLI published to npm.

**What it does:** same as `/stylethis` — checks prerequisites, shows summary, copies files, patches layout.tsx and globals.css, installs next-themes.

**Structure:**
- `bin/pjstyle.js` — the CLI entry point
- `package.json` — add `"bin": { "pjstyle": "./bin/pjstyle.js" }`, publish to npm
- Source files to distribute live in this repo already

**Result:** `npx pjstyle init` works on any machine, no Claude Code required.

**Future optimisation (not now):** per-component install via a ShadCN-compatible registry (`npx shadcn add https://pjstyle.../r/nav-bar`). Registry handles components; CLI handles the rest.
