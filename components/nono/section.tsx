import { cn } from "@/lib/utils"

interface SectionProps {
  children: React.ReactNode
  className?: string
  /** Removes the default max-width constraint */
  full?: boolean
}

export function Section({ children, className, full = false }: SectionProps) {
  return (
    <section
      className={cn(
        "w-full px-6 py-20",
        !full && "max-w-4xl mx-auto",
        className
      )}
    >
      {children}
    </section>
  )
}
