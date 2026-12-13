"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

const items = [
  { href: "/bape/beerpong/2026-2027", label: "Home" },
  { href: "/bape/beerpong/teams", label: "Teams" },
  { href: "/bape/beerpong/history", label: "History" },
  { href: "/bape/beerpong/rules", label: "Rules" },
]

export function BeerPongSectionNav() {
  const pathname = usePathname()

  return (
    <nav aria-label="Beer Pong League" className="col-span-full flex flex-wrap items-center gap-1 sm:col-span-2 sm:col-start-1 sm:row-start-2">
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
              "inline-flex min-h-11 items-center rounded-md px-3 py-2 text-sm sm:min-h-0 font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground",
              isActive && "bg-muted text-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
