"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"
import { CupAnimation, PortraitAnimation, TrophyAnimation } from "./sports-animations"
import styles from "./site-nav.module.css"

const navItems = [
  { href: "/", label: "Home", className: styles.home, Animation: PortraitAnimation },
  { href: "/olympics", label: "Olympics", className: styles.olympics, Animation: TrophyAnimation },
  { href: "/beerpong", label: "Beer Pong", className: styles.beerPong, Animation: CupAnimation },
]

export function SiteNavLinks() {
  const pathname = usePathname()

  return (
    <nav aria-label="Main navigation" className="flex w-full items-center gap-1 text-sm font-medium md:w-auto md:gap-1.5">
      {navItems.map(({ href, label, className, Animation }) => {
        const isCurrentPage = pathname === href
        const isActive = isCurrentPage || (href !== "/" && (
          pathname.startsWith(`${href}/`) || pathname.startsWith(`/bape${href}/`)
        ))

        return (
          <Link
            key={href}
            href={href}
            aria-current={isCurrentPage ? "page" : isActive ? "location" : undefined}
            className={cn(
              "relative flex min-h-11 min-w-0 flex-1 items-center justify-center whitespace-nowrap rounded-lg px-2 py-2 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring max-[360px]:text-[13px] md:min-h-9 md:flex-none md:px-3 md:py-1.5",
              isActive ? "bg-muted text-foreground ring-1 ring-inset ring-border/60" : "text-muted-foreground",
              className,
            )}
          >
            {label}
            <Animation />
          </Link>
        )
      })}
    </nav>
  )
}
