import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

import { OlympicWinnerNames } from "@/components/bape/OlympicWinnerNames"
import { OlympicsStatsFrame } from "@/components/bape/OlympicsStatsFrame"
import { eventGroups, type EventWinners } from "@/lib/data/olympics/event-winners"

const categoryEvents = [
  ["sports", "Sports", ["basketball", "cricket", "futsal", "pickleball", "sprint", "table-tennis", "two-square"]],
  ["video-games", "Video games", ["fifa-singles", "fifa-doubles", "mario-kart", "wii-bowling", "wii-tennis"]],
  ["food-and-drink", "Food & drink", ["beer-pong", "cooking", "individual-drinker", "team-drinking"]],
] as const

const categories = [
  ...categoryEvents.map(([id, name, ids]) => ({
    id,
    name,
    events: eventGroups.filter(([eventId]) => (ids as readonly string[]).includes(eventId)),
  })),
  {
    id: "other-games",
    name: "Other games",
    events: eventGroups.filter(([eventId]) => !categoryEvents.some(([, , ids]) => (ids as readonly string[]).includes(eventId))),
  },
].filter((category) => category.events.length > 0)

export default function OlympicsEventWinnersPage() {
  return (
    <OlympicsStatsFrame title="Event winners">
      <nav aria-label="Event categories" className="mb-6 grid grid-cols-2 gap-1 rounded-xl border bg-muted/30 p-1 sm:inline-flex sm:flex-wrap">
        {categories.map(({ id, name }) => (
          <a
            key={id}
            href={`#${id}`}
            className="rounded-lg px-3 py-2 text-center text-sm font-medium text-muted-foreground hover:bg-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {name}
          </a>
        ))}
      </nav>
      <div className="space-y-6 sm:space-y-8">
        {categories.map(({ id, name, events }) => (
          <section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-heading`} className="scroll-mt-20 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <h2 id={`${id}-heading`} className="mb-3 border-b pb-2 text-lg font-semibold tracking-tight sm:text-xl">
              {name}
            </h2>
            <div className="columns-1 gap-3 sm:columns-2 lg:columns-3 lg:gap-4">
              {events.map(([eventId, event]) => <EventWinnersCard key={eventId} eventId={eventId} event={event} />)}
            </div>
          </section>
        ))}
      </div>
    </OlympicsStatsFrame>
  )
}

function EventWinnersCard({ eventId, event }: { eventId: string; event: EventWinners }) {
  return (
    <article className="mb-3 inline-block w-full break-inside-avoid overflow-hidden rounded-xl border bg-card align-top lg:mb-4">
      <h3 className="border-b text-sm font-semibold tracking-tight sm:text-base">
        <Link
          href={`/bape/olympics/stats/event-winners/${eventId}`}
          className="group flex items-center gap-2 px-3 py-2 transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-md bg-muted/60">
            {event.emoji}
          </span>
          <span className="group-hover:underline">{event.name}</span>
          <ArrowUpRight aria-hidden="true" className="ml-auto size-4 shrink-0 text-muted-foreground" />
        </Link>
      </h3>
      <dl className="divide-y">
        {[...new Set(event.results.map(result => result.year))].map(year => {
          const results = event.results.filter((result) => result.year === year)

          return (
            <div key={year} className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-2 px-3 py-2.5">
              <dt className="w-fit rounded-md bg-muted/60 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-muted-foreground">
                {year}
              </dt>
              <dd className="grid gap-2 min-[480px]:grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))]">
                {results.map(({ division, winners, athletes }) => (
                  <div key={division ?? winners.join(", ")} className="min-w-0 text-sm">
                    {division && <p className="text-xs font-medium text-muted-foreground">{division}</p>}
                    <p className="break-words font-semibold leading-5"><OlympicWinnerNames names={winners} /></p>
                    {!!athletes?.length && (
                      <p className="mt-0.5 break-words text-xs leading-relaxed text-muted-foreground">
                        <OlympicWinnerNames names={athletes} />
                      </p>
                    )}
                  </div>
                ))}
              </dd>
            </div>
          )
        })}
      </dl>
    </article>
  )
}
