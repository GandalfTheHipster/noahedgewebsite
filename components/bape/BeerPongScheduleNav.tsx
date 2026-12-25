import Link from "next/link"

import { gamedays2027 } from "@/lib/data/beerpong/gameday-2027"
import { playoffs2027 } from "@/lib/data/beerpong/playoffs-2027"

type ScheduleEvent = (typeof gamedays2027)[number] | typeof playoffs2027

export const beerPong2027Schedule: ScheduleEvent[] = [...gamedays2027, playoffs2027]

export function BeerPongScheduleNav({ currentHref }: { currentHref: string }) {
  return (
    <nav aria-label="2027 season schedule" className="flex flex-wrap gap-2 border-b max-sm:gap-0">
      {beerPong2027Schedule.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          aria-current={href === currentHref ? "page" : undefined}
          className="border-b-2 border-transparent px-3 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:border-primary aria-[current=page]:text-foreground max-sm:inline-flex max-sm:min-h-11 max-sm:flex-auto max-sm:items-center max-sm:justify-center max-sm:whitespace-nowrap max-sm:px-2"
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}
