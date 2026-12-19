"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"
import { CupAnimation, TrophyAnimation } from "./sports-animations"
import styles from "./site-nav.module.css"

const navItems = [
  { href: "/", label: "Home" },
  { href: "/olympics", label: "Olympics", className: styles.olympics, Animation: TrophyAnimation },
  { href: "/beerpong", label: "Beer Pong", className: styles.beerPong, Animation: CupAnimation },
]

export function SiteNavLinks() {
  const pathname = usePathname()

  return (
    <nav aria-label="Main navigation" className="flex w-full items-center gap-1 text-sm font-medium md:w-auto">
      {navItems.map(({ href, label, className, Animation }) => {
        const isCurrentPage = pathname === href
        const isActive = isCurrentPage || (href !== "/" && (
          pathname.startsWith(`${href}/`) || pathname.startsWith(`/bape${href}/`)
        ))

        return (
          <Link
            key={href}
            href={href}
            aria-current={isCurrentPage ? "page" : undefined}
            className={cn(
              "relative flex flex-1 items-center justify-center whitespace-nowrap rounded-md px-2 py-2 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:flex-none md:px-3",
              isActive ? "bg-muted text-foreground" : "text-muted-foreground",
              className,
            )}
          >
            {label}
            {Animation && <Animation />}
          </Link>
        )
      })}
    </nav>
  )
}
