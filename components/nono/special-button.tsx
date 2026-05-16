import { cn } from "@/lib/utils"
import type { NavLinkItem } from "./types"

interface SpecialButtonProps {
  item: NavLinkItem
  className?: string
}

export function SpecialButton({ item, className }: SpecialButtonProps) {
  const { href, label, icon: Icon } = item

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "flex items-center gap-1.5 px-3 py-1.5",
        "border border-border",
        "text-xs font-mono tracking-tight text-foreground",
        "hover:bg-(--nono-surface-hover)",
        "transition-colors",
        className
      )}
    >
      {Icon && <Icon size={14} />}
      {label}
    </a>
  )
}
