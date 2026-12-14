import { Fragment } from "react"

import { OlympicsStatsFrame } from "@/components/bape/OlympicsStatsFrame"
import { EntityTrigger } from "@/components/entity/EntityTrigger"
import { BAPE_PROFILES } from "@/lib/data/BapeProfiles"
import { get2026OlympicCountry } from "@/lib/data/olympics/all-time"
import { getOlympicCountry } from "@/lib/data/olympics/countries"
import { OLYMPICS_2021_DATA } from "@/lib/data/olympics/olympics-2021"
import { OLYMPICS_2023_DATA } from "@/lib/data/olympics/olympics-2023"
import { OLYMPICS_2026_DATA } from "@/lib/data/olympics/olympics-2026"

const editions = [
  { year: 2026, ...OLYMPICS_2026_DATA },
  { year: 2023, ...OLYMPICS_2023_DATA },
  { year: 2021, ...OLYMPICS_2021_DATA },
]

const rosters2026 = new Map<string, string[]>()
const profileIds = new Map<string, string>()
for (const profile of BAPE_PROFILES) {
  const name = `${profile.firstName} ${profile.lastName}`
  profileIds.set(name, String(profile.bapeID))
  const country = get2026OlympicCountry(profile)
  if (!country) continue
  const roster = rosters2026.get(country.name) ?? []
  roster.push(name)
  rosters2026.set(country.name, roster)
}

type EventWinners = {
  name: string
  emoji: string
  results: { year: number; division?: string; winners: string[]; athletes?: string[] }[]
}

const events = new Map<string, EventWinners>()

for (const { year, events: editionEvents } of editions) {
  for (const event of editionEvents) {
    if (event.status !== "completed") continue

    const gold = event.gold ?? []
    const winners = event.winner ? [event.winner] : gold
    const roster = year === 2026 && winners.length === 1 ? rosters2026.get(winners[0]) : undefined
    const athletes = event.winner && gold.length && gold.join(", ") !== event.winner ? gold : roster
    const results = event.divisions?.length
      ? event.divisions.flatMap((division) => {
          const team = division.goldMatch?.winner
          return team ? [{
            year,
            division: division.name,
            winners: [team],
            athletes: division.players[team]?.filter((name): name is string => Boolean(name)),
          }] : []
        })
      : winners.length ? [{ year, winners, athletes }] : []
    if (!results.length) continue

    const id = event.id === "drinking"
      ? (year === 2023 ? "individual-drinker" : "team-drinking")
      : event.id === "indoor-soccer" ? "futsal"
      : event.id === "handball" ? "two-square" : event.id
    const group = events.get(id) ?? {
      name: id === "team-drinking" ? "Team Drinking" : id === "individual-drinker" ? "Individual Drinking" : event.name,
      emoji: id === "team-drinking" ? "🍻" : event.emoji,
      results: [],
    }
    group.results.push(...results)
    events.set(id, group)
  }
}

const eventGroups = [...events].sort(([, a], [, b]) => a.name.localeCompare(b.name))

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
              {events.map(([eventId, event]) => <EventWinnersCard key={eventId} event={event} />)}
            </div>
          </section>
        ))}
      </div>
    </OlympicsStatsFrame>
  )
}

function EventWinnersCard({ event }: { event: EventWinners }) {
  return (
    <article className="mb-3 inline-block w-full break-inside-avoid overflow-hidden rounded-xl border bg-card align-top lg:mb-4">
      <h3 className="flex items-center gap-2 border-b px-3 py-2 text-sm font-semibold tracking-tight sm:text-base">
        <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-md bg-muted/60">
          {event.emoji}
        </span>
        {event.name}
      </h3>
      <dl className="divide-y">
        {editions.map(({ year }) => {
          const results = event.results.filter((result) => result.year === year)
          if (results.length === 0) return null

          return (
            <div key={year} className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-2 px-3 py-2.5">
              <dt className="w-fit rounded-md bg-muted/60 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-muted-foreground">
                {year}
              </dt>
              <dd className="grid gap-2 min-[480px]:grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))]">
                {results.map(({ division, winners, athletes }) => (
                  <div key={division ?? winners.join(", ")} className="min-w-0 text-sm">
                    {division && <p className="text-xs font-medium text-muted-foreground">{division}</p>}
                    <p className="break-words font-semibold leading-5"><WinnerNames names={winners} /></p>
                    {!!athletes?.length && (
                      <p className="mt-0.5 break-words text-xs leading-relaxed text-muted-foreground">
                        <WinnerNames names={athletes} />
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

function WinnerNames({ names }: { names: string[] }) {
  return names.map((name, index) => {
    const country = getOlympicCountry(name)
    const id = country?.name ?? profileIds.get(name)

    return (
      <Fragment key={name}>
        {index > 0 && ", "}
        {id ? (
          <EntityTrigger
            type={country ? "country" : "person"}
            id={id}
            className="max-w-full rounded-sm text-inherit underline decoration-muted-foreground/40 underline-offset-2 hover:decoration-current"
          >
            {country && <span aria-hidden="true" className="mr-1.5">{country.flag}</span>}
            {country?.name ?? name}
          </EntityTrigger>
        ) : name}
      </Fragment>
    )
  })
}
