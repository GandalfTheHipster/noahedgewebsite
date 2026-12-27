"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { SectionNavTakeover } from "@/components/bape/SectionNavTakeover"
import { cn } from "@/lib/utils"

const items = [
  { href: "/bape/olympics/stats/spotlight", label: "Fun Stats" },
  { href: "/bape/olympics/stats", allTime: true, label: "Medal Table" },
  { href: "/bape/olympics/stats/teams", allTime: true, label: "Team Rankings" },
  { href: "/bape/olympics/stats/titles", allTime: true, label: "Title Rankings" },
  { href: "/bape/olympics/stats/event-winners", allTime: true, label: "Event Results" },
]

export function OlympicsStatsNav() {
  const pathname = usePathname()

  return (
    <SectionNavTakeover sport="olympics" hideMobileIcon>
      <nav aria-label="Olympics statistics" className="flex gap-x-3 overflow-x-auto sm:flex-wrap sm:overflow-visible md:gap-x-7">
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
                "flex min-h-11 shrink-0 items-center gap-1 whitespace-nowrap border-b-2 border-transparent py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                isActive && "border-foreground text-foreground",
              )}
            >
              {item.allTime && <span className="hidden md:inline">All-Time</span>}
              {item.label}
            </Link>
          )
        })}
      </nav>
    </SectionNavTakeover>
  )
}
