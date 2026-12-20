"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { pageTab, pageTabList } from "@/components/bape/BapePageChrome"
import { cn } from "@/lib/utils"

const items = [
  { href: "/beerpong", label: "Home" },
  { href: "/bape/beerpong/teams", label: "Teams" },
  { href: "/bape/beerpong/history", label: "History" },
  { href: "/bape/beerpong/rules", label: "Rules" },
]

export function BeerPongSectionNav() {
  const pathname = usePathname()

  return (
    <nav aria-label="Beer Pong League" className={pageTabList}>
      {items.map((item) => {
        const isCurrentPage = pathname === item.href
        const isActive = isCurrentPage || pathname.startsWith(`${item.href}/`) || (item.label === "History" && /\/beerpong\/\d{4}-\d{4}$/.test(pathname) && pathname !== items[0].href)

        return (
          <Link
            key={item.href}
            href={item.href}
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
  )
}
