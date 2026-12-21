"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { SectionNavTakeover } from "@/components/bape/SectionNavTakeover"
import { cn } from "@/lib/utils"

type OlympicsSectionNavProps = {
  year: string
  isUpcoming?: boolean
  hasCalendar?: boolean
}

export function OlympicsSectionNav({
  year,
  isUpcoming = false,
  hasCalendar = false,
}: OlympicsSectionNavProps) {
  const pathname = usePathname()
  const baseHref = `/bape/olympics/${year}`
  const items = [
    { href: baseHref, label: "Overview" },
    ...(!isUpcoming || year === "2026"
      ? [{ href: `${baseHref}/medaltable`, label: year === "2026" ? "Results" : "Medal Table" }]
      : []),
    ...(hasCalendar ? [{ href: `${baseHref}/calendar`, label: "Calendar" }] : []),
    ...(year !== "2026" ? [{ href: `${baseHref}/events`, label: "Events" }] : []),
    ...(!isUpcoming || year === "2026"
      ? [{ href: `${baseHref}/images`, label: "Images" }]
      : []),
  ]

  return (
    <SectionNavTakeover sport="olympics">
      <nav aria-label="Edition navigation" className="mx-auto flex w-full min-w-0 max-w-full flex-wrap justify-start gap-x-2">
        {items.map((item) => {
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              scroll={false}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "relative -mb-px min-w-fit flex-1 whitespace-nowrap border-b-2 border-transparent px-2 pb-3 pt-2 text-center text-sm font-medium text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:flex-none md:px-4 md:text-left",
                isActive &&
                  "border-foreground text-foreground",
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
