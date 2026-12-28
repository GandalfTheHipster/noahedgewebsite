"use client"

import { useId, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import DirectImage from "@/components/ui/DirectImage"
import { usePathname } from "next/navigation"

import { TrophyAnimation } from "@/components/sports-animations"
import { BEERPONG_LEAGUE_LOGO } from "@/lib/data/beerpong/beerpong"
import { cn } from "@/lib/utils"

export function SectionNavTakeover({
  children,
  sport,
  mobileSecondaryNav,
  hideMobileIcon = false,
}: {
  children: ReactNode
  sport: "olympics" | "beerpong"
  mobileSecondaryNav?: ReactNode
  hideMobileIcon?: boolean
}) {
  const anchor = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const [pinned, setPinned] = useState(false)
  const [bounds, setBounds] = useState({ height: 0, left: 0, width: 0 })
  const pathname = usePathname()
  const takeoverId = useId()

  useLayoutEffect(() => {
    const slot = anchor.current
    const nav = content.current
    if (!slot || !nav) return
    const updatePosition = () => {
      const top = slot.getBoundingClientRect().top
      setPinned(top <= 0 && slot.getClientRects().length > 0)
    }
    const updateSize = () => {
      const { left, width } = slot.getBoundingClientRect()
      setBounds({ height: nav.getBoundingClientRect().height, left, width })
      updatePosition()
    }
    const observer = new ResizeObserver(updateSize)
    observer.observe(slot)
    observer.observe(nav)
    updateSize()
    window.addEventListener("scroll", updatePosition, { passive: true })
    window.addEventListener("resize", updateSize)

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", updatePosition)
      window.removeEventListener("resize", updateSize)
    }
  }, [pathname])

  useLayoutEffect(() => {
    const slot = anchor.current
    if (!pinned || !slot?.getClientRects().length || slot.getBoundingClientRect().top > 0) return
    const mainNav = Array.from(document.querySelectorAll<HTMLElement>(".site-navigation"))
      .find((nav) => nav.getClientRects().length > 0)
    if (!mainNav) return

    // Cached routes can retain hidden DOM. Release the handoff when React hides the route.
    mainNav.dataset.sectionNavOwner = takeoverId
    return () => {
      if (mainNav.dataset.sectionNavOwner === takeoverId) delete mainNav.dataset.sectionNavOwner
    }
  }, [pathname, pinned, takeoverId])

  return (
    <div ref={anchor} style={pinned ? { height: bounds.height } : undefined} className="w-full min-w-0">
      <div
        data-section-nav-pinned={pinned || undefined}
        className={cn("bg-background/85 backdrop-blur-xl", pinned && "fixed inset-x-0 top-0 z-40")}
      >
        <div
          ref={content}
          style={pinned ? { marginLeft: bounds.left, width: bounds.width } : undefined}
        >
          <div className={cn("flex min-h-16 items-center gap-2 py-2 sm:gap-3", sport === "olympics" && "border-b border-border/70")}>
            <span
              aria-hidden="true"
              className={cn(
                "grid size-7 shrink-0 place-items-center sm:size-8",
                sport === "beerpong" && (pinned ? "max-sm:hidden" : "hidden"),
                hideMobileIcon && "max-sm:hidden",
              )}
            >
              {sport === "beerpong" ? (
                <DirectImage src={BEERPONG_LEAGUE_LOGO} alt="" width={32} height={32} className="size-full object-contain" />
              ) : (
                <TrophyAnimation besideTitle />
              )}
            </span>
            <div className="min-w-0 flex-1">{children}</div>
          </div>
          {mobileSecondaryNav && <div className="pb-2 sm:hidden">{mobileSecondaryNav}</div>}
        </div>
      </div>
    </div>
  )
}
