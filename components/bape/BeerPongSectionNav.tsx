"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSyncExternalStore, type ReactNode } from "react"

import { pageTab, pageTabList } from "@/components/bape/BapePageChrome"
import { SectionNavTakeover } from "@/components/bape/SectionNavTakeover"
import { getNextBeerPongScheduleHref } from "@/lib/data/beerpong/schedule-dates-2027"
import { cn } from "@/lib/utils"

const items = [
  { href: "/beerpong", label: "Home" },
  { href: "/beerpong/schedule", label: "Schedule" },
  { href: "/bape/beerpong/teams", label: "Teams" },
  { href: "/bape/beerpong/history", label: "History" },
  { href: "/bape/beerpong/rules", label: "Rules" },
]

function subscribeToScheduleDate(onChange: () => void) {
  const interval = window.setInterval(onChange, 60_000)
  window.addEventListener("focus", onChange)
  return () => {
    window.clearInterval(interval)
    window.removeEventListener("focus", onChange)
  }
}

const getServerScheduleHref = () => "/beerpong/schedule/next"

export function BeerPongSectionNav({ mobileScheduleNav }: { mobileScheduleNav?: ReactNode }) {
  const pathname = usePathname()
  const scheduleHref = useSyncExternalStore(subscribeToScheduleDate, getNextBeerPongScheduleHref, getServerScheduleHref)
  const isScheduleDetail = pathname.startsWith("/beerpong/gameday/") || pathname === "/beerpong/playoffs"

  return (
    <SectionNavTakeover sport="beerpong" mobileSecondaryNav={mobileScheduleNav}>
      <nav aria-label="Beer Pong League" className={cn(pageTabList, "max-sm:gap-0")}>
        {items.map((item) => {
          const isCurrentPage = pathname === item.href
          const isActive = isCurrentPage || (item.label === "Schedule" && isScheduleDetail) ||
            (pathname.startsWith(`${item.href}/`) && (item.label !== "Home" || (!isScheduleDetail && pathname !== "/beerpong/schedule"))) ||
            (item.label === "History" && /\/beerpong\/(?:\d{4}-\d{4}|2023-turnbull-tournament)$/.test(pathname))

          return (
            <Link
              key={item.href}
              href={item.label === "Schedule" ? scheduleHref : item.href}
              prefetch={item.label === "Schedule" && scheduleHref === getServerScheduleHref() ? false : undefined}
              scroll={false}
              aria-current={isCurrentPage ? "page" : undefined}
              className={cn(
                pageTab,
                "max-sm:flex-auto max-sm:justify-center max-sm:px-1",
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
