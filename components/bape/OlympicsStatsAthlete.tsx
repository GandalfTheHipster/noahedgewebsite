"use client"

import { useEffect, useId, useRef, useState, type ReactElement } from "react"

import { PersonProfileButton } from "@/components/entity/PersonProfileButton"
import { cn } from "@/lib/utils"

export function OlympicsStatsAthlete({
  id,
  items,
  itemType,
  compactItems,
}: {
  id: number
  items: ReactElement[]
  itemType: "flags" | "titles"
  compactItems?: ReactElement[]
}) {
  const rowRef = useRef<HTMLDivElement>(null)
  const itemMeasureRef = useRef<HTMLSpanElement>(null)
  const compactMeasureRef = useRef<HTMLSpanElement>(null)
  const overflowId = useId()
  const [{ visibleCount, compact }, setLayout] = useState({ visibleCount: 0, compact: false })
  const [expanded, setExpanded] = useState(false)
  const itemWidthClass = itemType === "flags" ? "w-5" : "w-16"
  const compactWidthClass = "w-12"
  const inlineItems = compact && compactItems ? compactItems : items
  const hasOverflow = visibleCount < items.length
  const canCompact = Boolean(compactItems)

  useEffect(() => {
    const row = rowRef.current
    const itemMeasure = itemMeasureRef.current
    const compactMeasure = compactMeasureRef.current
    if (!row || !itemMeasure) return

    const updateVisibleCount = () => {
      const availableWidth = row.getBoundingClientRect().width
      const fullWidth = itemMeasure.getBoundingClientRect().width
      const { columnGap, minWidth } = window.getComputedStyle(row)
      const gap = parseFloat(columnGap)
      const moreWidth = parseFloat(minWidth)
      const compact = Boolean(compactMeasure) && availableWidth < items.length * (fullWidth + gap) - gap
      const itemWidth = compactMeasure && compact ? compactMeasure.getBoundingClientRect().width : fullWidth
      const fitsAll = availableWidth >= items.length * (itemWidth + gap) - gap
      const visibleCount = fitsAll
        ? items.length
        : Math.max(0, Math.floor((availableWidth - moreWidth) / (itemWidth + gap)))

      setLayout((current) => current.visibleCount === visibleCount && current.compact === compact
        ? current
        : { visibleCount, compact })
      if (fitsAll) setExpanded(false)
    }

    updateVisibleCount()
    const observer = new ResizeObserver(updateVisibleCount)
    observer.observe(row)
    observer.observe(itemMeasure)
    if (compactMeasure) observer.observe(compactMeasure)
    return () => observer.disconnect()
  }, [canCompact, items.length])

  return (
    <div className="min-w-0 pr-1">
      <div className="flex min-w-0 items-center gap-x-1.5 sm:gap-x-2">
        <PersonProfileButton
          bapeID={String(id)}
          compact
          labelMode="full"
          nameClassName="whitespace-normal break-words text-xs font-semibold leading-tight sm:text-sm"
          className="max-w-full justify-start gap-1.5 rounded-md border-0 bg-transparent p-0 shadow-none hover:translate-y-0 hover:bg-transparent hover:shadow-none sm:gap-2"
        />
        {!!items.length && (
          <div ref={rowRef} className="relative flex min-w-[1.25rem] flex-1 items-center gap-1">
            <span ref={itemMeasureRef} aria-hidden="true" className={cn("pointer-events-none invisible absolute h-0", itemWidthClass)} />
            {canCompact && (
              <span ref={compactMeasureRef} aria-hidden="true" className={cn("pointer-events-none invisible absolute h-0", compactWidthClass)} />
            )}
            {inlineItems.slice(0, visibleCount).map((item) => (
              <span key={item.key} className={cn("inline-flex shrink-0 justify-center", compact ? compactWidthClass : itemWidthClass)}>
                {item}
              </span>
            ))}
            {hasOverflow && (
              <button
                type="button"
                aria-label={`${expanded ? "Hide" : "Show"} remaining ${itemType}`}
                aria-expanded={expanded}
                aria-controls={overflowId}
                onClick={() => setExpanded(!expanded)}
                className="grid size-5 shrink-0 place-items-center rounded text-sm font-semibold leading-none text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span aria-hidden="true">…</span>
              </button>
            )}
          </div>
        )}
      </div>
      {hasOverflow && (
        <div id={overflowId} hidden={!expanded} className="pl-[2.125rem] sm:pl-9">
          <div className="flex flex-wrap items-center gap-1 pt-1">
            {items.slice(visibleCount)}
          </div>
        </div>
      )}
    </div>
  )
}
