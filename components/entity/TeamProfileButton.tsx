"use client"

import { useEffect, useRef, useState } from "react"
import DirectImage from "@/components/ui/DirectImage"

import { TeamLink } from "@/components/entity/TeamLink"
import { BEERPONG_TEAMS } from "@/lib/data/beerpong/beerpong"
import { cn } from "@/lib/utils"

type TeamProfileButtonProps = {
  code: string
  logo?: string
  className?: string
  compact?: boolean
  meta?: string
  badge?: string
  align?: "left" | "right"
  showMeta?: boolean
  labelMode?: TeamLabelMode
}

type TeamLabelMode = "full" | "short" | "code" | "icon"

export function TeamProfileButton({
  code,
  logo,
  className,
  compact = false,
  meta,
  badge,
  align = "left",
  showMeta = true,
  labelMode: fixedLabelMode,
}: TeamProfileButtonProps) {
  const linkRef = useRef<HTMLAnchorElement>(null)
  const [adaptiveLabelMode, setAdaptiveLabelMode] =
    useState<TeamLabelMode>("full")
  const team = BEERPONG_TEAMS.find((team) => team.code === code)

  useEffect(() => {
    const link = linkRef.current
    if (!link || !team || fixedLabelMode) return

    const fullWidth = 64 + team.name.length * 8
    const shortWidth = 62 + team.shortName.length * 8
    const codeWidth = 58 + team.code.length * 9

    function getAvailableWidth(element: HTMLAnchorElement) {
      const linkWidth = element.getBoundingClientRect().width
      const parentWidth =
        element.parentElement?.getBoundingClientRect().width ?? 0

      if (parentWidth <= linkWidth + 2) {
        return fullWidth
      }

      return Math.max(linkWidth, parentWidth)
    }

    function updateLabelMode(width: number) {
      if (width >= fullWidth) setAdaptiveLabelMode("full")
      else if (width >= shortWidth) setAdaptiveLabelMode("short")
      else if (width >= codeWidth) setAdaptiveLabelMode("code")
      else setAdaptiveLabelMode("icon")
    }

    updateLabelMode(getAvailableWidth(link))

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (entry) updateLabelMode(getAvailableWidth(link))
    })

    observer.observe(link)
    if (link.parentElement) observer.observe(link.parentElement)

    return () => observer.disconnect()
  }, [team, fixedLabelMode])

  if (!team) {
    return <span className={className ?? "font-medium"}>{code}</span>
  }

  const labelMode = fixedLabelMode ?? adaptiveLabelMode
  const visibleName =
    labelMode === "full"
      ? team.name
      : labelMode === "short"
        ? team.shortName
        : labelMode === "code"
          ? team.code
          : null

  return (
    <TeamLink
      ref={linkRef}
      code={code}
      className={cn(
        "group flex max-w-full min-w-0 items-center gap-3 overflow-hidden rounded-xl border bg-background px-3 py-2 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-foreground/30 hover:bg-muted/40 hover:no-underline hover:shadow-md",
        compact && "gap-2 rounded-lg border-0 bg-transparent p-0 shadow-none hover:translate-y-0 hover:bg-transparent hover:shadow-none",
        align === "right" && "flex-row-reverse text-right",
        labelMode === "icon" && "justify-center",
        className,
      )}
    >
      <DirectImage
        src={logo ?? team.logo}
        alt={team.name}
        width={compact ? 36 : 44}
        height={compact ? 36 : 44}
        className={cn(
          "shrink-0 object-contain",
          compact ? "h-9 w-9" : "h-11 w-11",
        )}
      />

      {visibleName ? (
        <span className="min-w-0 flex-1 overflow-hidden">
          <span
            className={cn(
              "flex min-w-0 items-center gap-2",
              align === "right" && "flex-row-reverse",
            )}
          >
            <span className="min-w-0 truncate text-sm font-semibold text-foreground group-hover:underline">
              {visibleName}
            </span>
            {badge && labelMode === "full" ? (
              <span className="shrink-0 rounded-full border bg-background px-2 py-0.5 text-[10px] font-semibold uppercase text-foreground">
                {badge}
              </span>
            ) : null}
          </span>
          {showMeta && labelMode !== "icon" ? (
            <span className="mt-0.5 block truncate text-xs text-muted-foreground">
              {meta ?? `${team.shortName} · ${team.code}`}
            </span>
          ) : null}
        </span>
      ) : null}
    </TeamLink>
  )
}
