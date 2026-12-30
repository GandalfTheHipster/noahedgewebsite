import { ArrowRight, CalendarDays } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { BapePageShell, BapePageTitle } from "@/components/bape/BapePageChrome"
import { BeerPongPageHeader } from "@/components/bape/BeerPongPageHeader"
import { beerPong2027Schedule } from "@/components/bape/BeerPongScheduleNav"
import { formatGamedayTime, gamedayHours } from "@/lib/data/beerpong/gameday-2027"

export const metadata: Metadata = {
  title: "2027 Schedule | Bape Beer Pong League",
  description: "Dates and fixtures for the 2027 Bape Beer Pong League regular season and playoffs.",
}

const fullDate = new Intl.DateTimeFormat("en-AU", { dateStyle: "full", timeZone: "UTC" })

export default function BeerPongSchedulePage() {
  return (
    <BapePageShell>
      <div className="space-y-6 sm:space-y-8">
        <BeerPongPageHeader titleAs="p" />
        <BapePageTitle><span className="max-sm:block max-sm:text-center">2027 Schedule</span></BapePageTitle>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {beerPong2027Schedule.map((event) => (
            <li key={event.href}>
              <Link href={event.href} className="group flex h-full flex-col gap-4 rounded-2xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                <div className="flex items-center justify-between gap-2 max-sm:relative max-sm:justify-center max-sm:px-6">
                  <h2 className="text-xl font-bold tracking-tight">{event.label}</h2>
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground max-sm:absolute max-sm:right-0" />
                </div>
                <div className="space-y-1 text-sm text-muted-foreground max-sm:text-center">
                  {event.date && (
                    <p className="flex items-center gap-2 font-medium max-sm:justify-center">
                      <CalendarDays aria-hidden="true" className="size-4 shrink-0" />
                      <time dateTime={event.date}>{fullDate.format(new Date(event.date))}</time>
                    </p>
                  )}
                  {event.date === null ? (
                    <p>{event.fixtures.length} sample games</p>
                  ) : "fixtures" in event ? (
                    <p>{formatGamedayTime(gamedayHours.start)}–{formatGamedayTime(gamedayHours.end)} · {event.fixtures.length} games</p>
                  ) : (
                    <p>Playoff bracket and standings</p>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </BapePageShell>
  )
}
