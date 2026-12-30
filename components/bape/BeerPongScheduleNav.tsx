import Link from "next/link"

import { gamedays2027 } from "@/lib/data/beerpong/gameday-2027"
import { playoffs2027 } from "@/lib/data/beerpong/playoffs-2027"
import { testGameday2027 } from "@/lib/data/beerpong/test-gameday"

type ScheduleEvent = typeof testGameday2027 | (typeof gamedays2027)[number] | typeof playoffs2027

export const beerPong2027Schedule: ScheduleEvent[] = [testGameday2027, ...gamedays2027, playoffs2027]

export function BeerPongScheduleNav({ currentHref }: { currentHref: string }) {
  return (
    <nav aria-label="2027 season schedule" className="grid w-full grid-cols-4 gap-1 max-sm:mt-2 max-sm:rounded-xl max-sm:bg-muted/50 max-sm:p-1 sm:flex sm:gap-4 sm:border-b sm:border-border/60">
      {beerPong2027Schedule.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          aria-current={href === currentHref ? "page" : undefined}
          className="inline-flex min-h-11 items-center justify-center px-1 text-center text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-[current=page]:text-foreground max-sm:rounded-lg max-sm:aria-[current=page]:bg-background sm:-mb-px sm:border-b sm:border-transparent sm:px-3 sm:text-sm sm:aria-[current=page]:border-foreground"
        >
          {label}
        </Link>
      ))}
    </nav>
  )
}
