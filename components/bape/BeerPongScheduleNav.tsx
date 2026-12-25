import Link from "next/link"

import { gamedays2027 } from "@/lib/data/beerpong/gameday-2027"
import { playoffs2027 } from "@/lib/data/beerpong/playoffs-2027"

type ScheduleEvent = (typeof gamedays2027)[number] | typeof playoffs2027

export const beerPong2027Schedule: ScheduleEvent[] = [...gamedays2027, playoffs2027]

export function BeerPongScheduleNav({ currentHref }: { currentHref: string }) {
  return (
    <nav aria-label="2027 season schedule" className="flex flex-wrap border-b border-border/60 sm:w-fit sm:gap-4">
      {beerPong2027Schedule.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          aria-current={href === currentHref ? "page" : undefined}
          className="-mb-px inline-flex min-h-11 flex-auto items-center justify-center whitespace-nowrap border-b border-transparent px-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-[current=page]:border-foreground aria-[current=page]:text-foreground sm:flex-none sm:px-3 sm:text-sm"
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}
