"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { pageTab, pageTabList } from "@/components/bape/BapePageChrome"
import { SectionNavTakeover } from "@/components/bape/SectionNavTakeover"
import { cn } from "@/lib/utils"

const items = [
  { href: "/beerpong", label: "Home" },
  { href: "/beerpong/schedule", label: "Schedule" },
  { href: "/bape/beerpong/teams", label: "Teams" },
  { href: "/bape/beerpong/history", label: "History" },
  { href: "/bape/beerpong/rules", label: "Rules" },
]

export function BeerPongSectionNav() {
  const pathname = usePathname()
  const isScheduleDetail = pathname.startsWith("/beerpong/gameday/") || pathname === "/beerpong/playoffs"

  return (
    <SectionNavTakeover sport="beerpong">
      <nav aria-label="Beer Pong League" className={pageTabList}>
        {items.map((item) => {
          const isCurrentPage = pathname === item.href
          const isActive = isCurrentPage || (item.label === "Schedule" && isScheduleDetail) ||
            (pathname.startsWith(`${item.href}/`) && (item.label !== "Home" || (!isScheduleDetail && pathname !== "/beerpong/schedule"))) ||
            (item.label === "History" && /\/beerpong\/\d{4}-\d{4}$/.test(pathname))

          return (
            <Link
              key={item.href}
              href={item.label === "Schedule" ? "/beerpong/schedule/next" : item.href}
              prefetch={item.label === "Schedule" ? false : undefined}
              scroll={false}
              aria-current={isCurrentPage ? "page" : undefined}
              className={cn(
                pageTab,
                isActive && "bg-muted font-semibold text-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
    </SectionNavTakeover>
  )
}
