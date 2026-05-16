"use client"

import { useState } from "react"

// ShadCN components
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

// Nono custom components
import {
  Eyebrow, Divider, Section, Terminal, InlineCode,
  ThemeToggle, SocialLink, SpecialButton, NavBar, HouseStyleNavBar,
} from "@/components/nono"
import type { NavLinkItem } from "@/components/nono"
import { BookOpen, FileText, Users } from "lucide-react"

// Brand icons not available in lucide-react — inline SVG components
const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
)

const DiscordIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
)

const LinkedInIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

function ComponentLabel({ name }: { name: string }) {
  return (
    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3 font-mono">
      {name}
    </p>
  )
}

function DemoBlock({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="py-8">
      <ComponentLabel name={label} />
      <div className="flex flex-wrap gap-4 items-start">{children}</div>
    </div>
  )
}

const DEMO_NAV_LINKS: NavLinkItem[] = [
  { href: "#", label: "Blog", icon: FileText },
  { href: "#", label: "Team", icon: Users },
  { href: "#", label: "Docs", icon: BookOpen },
]

const DEMO_SOCIAL_LINKS: NavLinkItem[] = [
  { href: "#", label: "GitHub", tooltip: "View on GitHub", icon: GithubIcon },
  { href: "#", label: "Discord", tooltip: "Join Discord", icon: DiscordIcon },
]

const DEMO_CTA: NavLinkItem = { href: "#", label: "GitHub", icon: GithubIcon }

export default function DemoPage() {
  const [sheetOpen, setSheetOpen] = useState(false)

  return (
    <>
      <HouseStyleNavBar
        brand="pjstyle"
        navLinks={DEMO_NAV_LINKS}
        socialLinks={DEMO_SOCIAL_LINKS}
        ctaButton={DEMO_CTA}
      />

      <main className="max-w-4xl mx-auto px-6 py-20 space-y-0">

      {/* ── Hero ───────────────────────────────────────────────── */}
      <div className="mb-16">
        <Eyebrow>pjstyle / component demo</Eyebrow>
        <h1 className="text-7xl font-light tracking-tighter leading-none mt-4 mb-6">
          Design System
        </h1>
        <p className="text-base text-muted-foreground max-w-xl leading-relaxed">
          All components from this template, named and rendered. Every element
          below maps directly to a component you can import and use.
        </p>
      </div>

      <Divider />

      {/* ── Nono: Eyebrow ──────────────────────────────────────── */}
      <DemoBlock label="nono / Eyebrow">
        <div>
          <Eyebrow>section label</Eyebrow>
          <Eyebrow>another eyebrow</Eyebrow>
        </div>
      </DemoBlock>

      <Divider />

      {/* ── Nono: Divider ──────────────────────────────────────── */}
      <DemoBlock label="nono / Divider">
        <div className="w-full">
          <Divider />
        </div>
      </DemoBlock>

      <Divider />

      {/* ── Nono: Section ──────────────────────────────────────── */}
      <DemoBlock label="nono / Section">
        <div className="border border-border w-full p-0">
          <Section className="py-8 bg-(--nono-surface)">
            <p className="text-sm text-muted-foreground">
              This content sits inside a{" "}
              <InlineCode>&lt;Section&gt;</InlineCode> — it applies{" "}
              <InlineCode>max-w-4xl</InlineCode>,{" "}
              <InlineCode>mx-auto</InlineCode>, and{" "}
              <InlineCode>px-6 py-20</InlineCode> by default.
            </p>
          </Section>
        </div>
      </DemoBlock>

      <Divider />

      {/* ── Nono: Terminal ─────────────────────────────────────── */}
      <DemoBlock label="nono / Terminal">
        <Terminal prompt="$" className="w-full max-w-md">
          npx shadcn@latest add button
        </Terminal>
        <Terminal className="w-full max-w-md">
          <span className="text-[oklch(73%_0.18_150)]">✓</span> Component added
          successfully
        </Terminal>
      </DemoBlock>

      <Divider />

      {/* ── Nono: InlineCode ───────────────────────────────────── */}
      <DemoBlock label="nono / InlineCode">
        <p className="text-base leading-relaxed">
          Use <InlineCode>nono-theme.css</InlineCode> to override ShadCN tokens.
          Import it after <InlineCode>shadcn/tailwind.css</InlineCode> in{" "}
          <InlineCode>globals.css</InlineCode>.
        </p>
      </DemoBlock>

      <Divider />

      {/* ── ShadCN: Button ─────────────────────────────────────── */}
      <DemoBlock label="shadcn / Button">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button disabled>Disabled</Button>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
      </DemoBlock>

      <Divider />

      {/* ── ShadCN: Badge ──────────────────────────────────────── */}
      <DemoBlock label="shadcn / Badge">
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="destructive">Destructive</Badge>
      </DemoBlock>

      <Divider />

      {/* ── ShadCN: Separator ──────────────────────────────────── */}
      <DemoBlock label="shadcn / Separator">
        <div className="w-full space-y-4">
          <div className="flex items-center gap-4 text-sm">
            <span>Left</span>
            <Separator orientation="vertical" className="h-4" />
            <span>Right</span>
          </div>
          <Separator orientation="horizontal" />
        </div>
      </DemoBlock>

      <Divider />

      {/* ── ShadCN: Card ───────────────────────────────────────── */}
      <DemoBlock label="shadcn / Card">
        <Card className="w-72">
          <CardHeader>
            <CardTitle>Card Title</CardTitle>
            <CardDescription>Card description goes here.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Card body content.
            </p>
          </CardContent>
          <CardFooter className="gap-2">
            <Button size="sm">Action</Button>
            <Button size="sm" variant="outline">Cancel</Button>
          </CardFooter>
        </Card>
      </DemoBlock>

      <Divider />

      {/* ── ShadCN: Dialog ─────────────────────────────────────── */}
      <DemoBlock label="shadcn / Dialog">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open Dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Dialog Title</DialogTitle>
              <DialogDescription>
                Dialog description. Explain what this action does.
              </DialogDescription>
            </DialogHeader>
            <p className="text-sm text-muted-foreground">
              Dialog body content goes here.
            </p>
            <DialogFooter>
              <Button>Confirm</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DemoBlock>

      <Divider />

      {/* ── ShadCN: DropdownMenu ───────────────────────────────── */}
      <DemoBlock label="shadcn / DropdownMenu">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Open Menu</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Item One</DropdownMenuItem>
            <DropdownMenuItem>Item Two</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">
              Destructive
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </DemoBlock>

      <Divider />

      {/* ── ShadCN: Tooltip ────────────────────────────────────── */}
      <DemoBlock label="shadcn / Tooltip">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline">Hover me</Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Tooltip content</p>
          </TooltipContent>
        </Tooltip>
      </DemoBlock>

      <Divider />

      {/* ── ShadCN: Sheet ──────────────────────────────────────── */}
      <DemoBlock label="shadcn / Sheet">
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger asChild>
            <Button variant="outline">Open Sheet</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Sheet Title</SheetTitle>
              <SheetDescription>
                Sheet description. Slides in from the right.
              </SheetDescription>
            </SheetHeader>
            <div className="mt-6 space-y-4">
              <p className="text-sm text-muted-foreground">
                Sheet body content.
              </p>
              <Button onClick={() => setSheetOpen(false)}>Close</Button>
            </div>
          </SheetContent>
        </Sheet>
      </DemoBlock>

      <Divider />

      {/* ── ShadCN: NavigationMenu ─────────────────────────────── */}
      <DemoBlock label="shadcn / NavigationMenu">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Getting Started</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="p-4 w-48 space-y-2">
                  <li>
                    <NavigationMenuLink
                      href="#"
                      className="block text-sm py-1 text-muted-foreground hover:text-foreground"
                    >
                      Introduction
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink
                      href="#"
                      className="block text-sm py-1 text-muted-foreground hover:text-foreground"
                    >
                      Installation
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink
                href="#"
                className="text-sm px-4 py-2 text-muted-foreground hover:text-foreground"
              >
                Docs
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </DemoBlock>

      <Divider />

      {/* ── Typography scale ───────────────────────────────────── */}
      <DemoBlock label="typography scale">
        <div className="space-y-4 w-full">
          <p className="text-9xl font-light tracking-tighter leading-none">Aa</p>
          <p className="text-7xl font-light tracking-tighter leading-none">Display</p>
          <p className="text-3xl font-medium tracking-tight">Heading</p>
          <p className="text-2xl font-medium tracking-tight">Subheading</p>
          <p className="text-base leading-relaxed">
            Body — GeistMono is the default font across the entire system, not just code.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Small / muted — descriptions and secondary labels.
          </p>
          <p className="text-xs uppercase tracking-wider text-muted-foreground">
            Label — uppercase, wide tracking
          </p>
        </div>
      </DemoBlock>

      <Divider />

      {/* ── Color tokens ───────────────────────────────────────── */}
      <DemoBlock label="color tokens">
        <div className="grid grid-cols-2 gap-3 w-full sm:grid-cols-4">
          {[
            ["bg-background", "background"],
            ["bg-[var(--background-secondary)]", "background-secondary"],
            ["bg-primary", "primary (accent)"],
            ["bg-secondary", "secondary"],
            ["bg-muted", "muted"],
            ["bg-(--nono-surface)", "nono-surface"],
            ["bg-(--nono-terminal-bg)", "terminal-bg"],
            ["bg-(--nono-code-bg)", "code-bg"],
          ].map(([cls, label]) => (
            <div key={label} className="flex flex-col gap-1">
              <div className={`h-10 w-full border border-border ${cls}`} />
              <p className="text-xs text-muted-foreground truncate">{label}</p>
            </div>
          ))}
        </div>
      </DemoBlock>

      <Divider />

      {/* ── Nono: ThemeToggle ──────────────────────────────────── */}
      <DemoBlock label="nono / ThemeToggle">
        <ThemeToggle />
        <p className="text-sm text-muted-foreground self-center">
          Initialises to system preference. One click toggles light ↔ dark.
        </p>
      </DemoBlock>

      <Divider />

      {/* ── Nono: SocialLink ───────────────────────────────────── */}
      <DemoBlock label="nono / SocialLink">
        {([
          { href: "#", label: "GitHub", tooltip: "View source on GitHub", icon: GithubIcon },
          { href: "#", label: "Discord", tooltip: "Join our Discord", icon: DiscordIcon },
          { href: "#", label: "LinkedIn", tooltip: "Connect on LinkedIn", icon: LinkedInIcon },
        ] as NavLinkItem[]).map((item) => (
          <SocialLink key={item.label} item={item} />
        ))}
      </DemoBlock>

      <Divider />

      {/* ── Nono: SpecialButton ────────────────────────────────── */}
      <DemoBlock label="nono / SpecialButton">
        <SpecialButton item={{ href: "#", label: "GitHub", icon: GithubIcon }} />
        <SpecialButton item={{ href: "#", label: "Docs", icon: BookOpen }} />
      </DemoBlock>

      <Divider />

      {/* ── Nono: NavBar (primitive) ───────────────────────────── */}
      <DemoBlock label="nono / NavBar">
        <div className="w-full border border-border">
          <NavBar className="static">
            <NavBar.Left>
              <span className="text-sm font-bold font-mono">brand</span>
            </NavBar.Left>
            <NavBar.Center>
              <a href="#" className="text-xs uppercase tracking-wider font-mono text-muted-foreground hover:text-foreground px-3 py-1.5 transition-colors flex items-center gap-1.5">
                <FileText size={14} /> Blog
              </a>
              <a href="#" className="text-xs uppercase tracking-wider font-mono text-muted-foreground hover:text-foreground px-3 py-1.5 transition-colors flex items-center gap-1.5">
                <Users size={14} /> Team
              </a>
            </NavBar.Center>
            <NavBar.Right>
              <SocialLink item={{ href: "#", label: "GitHub", icon: GithubIcon }} />
              <ThemeToggle />
              <SpecialButton item={{ href: "#", label: "GitHub", icon: GithubIcon }} />
            </NavBar.Right>
          </NavBar>
        </div>
        <p className="text-xs text-muted-foreground mt-2 w-full">
          Raw layout primitive — you compose Left / Center / Right yourself.
        </p>
      </DemoBlock>

      <Divider />

      {/* ── Nono: HouseStyleNavBar ─────────────────────────────── */}
      <DemoBlock label="nono / HouseStyleNavBar">
        <div className="w-full border border-border">
          <HouseStyleNavBar
            className="static"
            brand="pjstyle"
            navLinks={[
              { href: "#", label: "Blog", icon: FileText },
              { href: "#", label: "Team", icon: Users },
              { href: "#", label: "Docs", icon: BookOpen },
            ]}
            socialLinks={[
              { href: "#", label: "GitHub", tooltip: "View on GitHub", icon: GithubIcon },
              { href: "#", label: "Discord", tooltip: "Join Discord", icon: DiscordIcon },
            ]}
            ctaButton={{ href: "#", label: "GitHub", icon: GithubIcon }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-2 w-full">
          Prescriptive variant — pass props, get nono styling for free.
        </p>
      </DemoBlock>

    </main>
    </>
  )
}
