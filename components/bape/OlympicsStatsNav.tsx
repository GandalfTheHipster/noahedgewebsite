"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

const items = [
  { href: "/bape/olympics/stats/spotlight", label: "Fun Stats" },
  { href: "/bape/olympics/stats", label: "All-Time Medal Table" },
  { href: "/bape/olympics/stats/teams", label: "All-Time Team Rankings" },
  { href: "/bape/olympics/stats/titles", label: "All-Time Title Rankings" },
  { href: "/bape/olympics/stats/event-winners", label: "All-Time Event Results" },
]

export function OlympicsStatsNav() {
  const pathname = usePathname()

  return (
    <nav aria-label="Olympics statistics" className="-mb-px flex flex-wrap gap-x-5 sm:gap-x-7">
      {items.map((item) => {
        const isCurrentPage = pathname === item.href
        const isActive = isCurrentPage || (item.href === "/bape/olympics/stats/event-winners" && pathname.startsWith(`${item.href}/`))

        return (
          <Link
            key={item.href}
            href={item.href}
            scroll={false}
            aria-current={isCurrentPage ? "page" : undefined}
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
