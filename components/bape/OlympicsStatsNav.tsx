"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

const items = [
  { href: "/bape/olympics/stats", label: "Medals" },
  { href: "/bape/olympics/stats/titles", label: "Titles" },
  { href: "/bape/olympics/stats/event-winners", label: "Event winners" },
]

export function OlympicsStatsNav() {
  const pathname = usePathname()

  return (
    <nav aria-label="Olympics statistics" className="-mb-px flex flex-wrap gap-x-5 sm:gap-x-7">
      {items.map((item) => {
        const isActive = pathname === item.href

        return (
          <Link
            key={item.href}
            href={item.href}
            scroll={false}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "border-b-2 border-transparent py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
              isActive && "border-foreground text-foreground",
            )}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
