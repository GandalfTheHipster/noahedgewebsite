"use client"

import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import Image from "next/image"
import { usePathname } from "next/navigation"

import { TrophyAnimation } from "@/components/sports-animations"
import { BEERPONG_LEAGUE_LOGO } from "@/lib/data/beerpong/beerpong"
import { cn } from "@/lib/utils"

export function SectionNavTakeover({
  children,
  sport,
}: {
  children: ReactNode
  sport: "olympics" | "beerpong"
}) {
  const anchor = useRef<HTMLDivElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const [pinned, setPinned] = useState(false)
  const [bounds, setBounds] = useState({ height: 0, left: 0, width: 0 })
  const pathname = usePathname()

  useLayoutEffect(() => {
    const slot = anchor.current
    const nav = content.current
    if (!slot || !nav) return
    const mainNav = document.querySelector<HTMLElement>(".site-navigation")
    const title = slot.closest("main")?.querySelector("[data-page-title], h1")

    const updatePosition = () => {
      const top = slot.getBoundingClientRect().top
      const titleTop = title?.getBoundingClientRect().top
      const mainNavHeight = mainNav?.offsetHeight ?? 0
      const fadeEnd = titleTop === undefined ? 0 : Math.max(0, window.scrollY + titleTop - mainNavHeight - 8)
      const remaining = titleTop === undefined ? top / 48 : (fadeEnd - window.scrollY) / Math.max(1, Math.min(96, fadeEnd))
      const progress = Math.min(1, Math.max(0, remaining))
      const opacity = Math.log1p(7 * progress) / Math.log(8)
      mainNav?.toggleAttribute("data-site-nav-faded", progress === 0)
      if (opacity === 1) {
        mainNav?.style.removeProperty("--site-nav-opacity")
      } else {
        mainNav?.style.setProperty("--site-nav-opacity", String(opacity))
      }
      setPinned(top <= 0)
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
      mainNav?.style.removeProperty("--site-nav-opacity")
      mainNav?.removeAttribute("data-site-nav-faded")
    }
  }, [pathname])

  return (
    <div ref={anchor} style={pinned ? { height: bounds.height } : undefined} className="w-full min-w-0">
      <div
        data-section-nav-pinned={pinned || undefined}
        className={cn("bg-background/85 backdrop-blur-xl", pinned && "fixed inset-x-0 top-0 z-40")}
      >
        <div
          ref={content}
          style={pinned ? { marginLeft: bounds.left, width: bounds.width } : undefined}
          className="flex min-h-16 items-center gap-2 border-b border-border/70 py-2 sm:gap-3"
        >
          <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center sm:size-8">
            {sport === "beerpong" ? (
              <Image src={BEERPONG_LEAGUE_LOGO} alt="" width={32} height={32} className="size-full object-contain" />
            ) : (
              <TrophyAnimation besideTitle />
            )}
          </span>
          <div className="min-w-0 flex-1">{children}</div>
        </div>
      </div>
    </div>
  )
}
