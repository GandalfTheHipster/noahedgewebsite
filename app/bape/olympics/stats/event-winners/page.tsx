import { ChevronDown } from "lucide-react"

import { BAPE_PROFILES } from "@/lib/data/BapeProfiles"
import { get2026OlympicCountry } from "@/lib/data/olympics/all-time"
import { BapePageShell } from "@/components/bape/BapePageChrome"
import { OlympicsStatsNav } from "@/components/bape/OlympicsStatsNav"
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
for (const profile of BAPE_PROFILES) {
  const country = get2026OlympicCountry(profile)
  if (!country) continue
  const roster = rosters2026.get(country.name) ?? []
  roster.push(`${profile.firstName} ${profile.lastName}`)
  rosters2026.set(country.name, roster)
}

const events = new Map<string, {
  name: string
  emoji: string
  results: { year: number; division?: string; winners: string; athletes?: string }[]
}>()

for (const { year, events: editionEvents } of editions) {
  for (const event of editionEvents) {
    if (event.status !== "completed") continue

    const gold = event.gold?.join(", ")
    const winner = event.winner || gold
    const athletes = gold === winner ? undefined : gold
    const roster = year === 2026 && winner ? rosters2026.get(winner) : undefined
    const results = event.divisions?.length
      ? event.divisions.flatMap((division) => {
          const team = division.goldMatch?.winner
          return team ? [{
            year,
            division: division.name,
            winners: team,
            athletes: division.players[team]?.filter(Boolean).join(", "),
          }] : []
        })
      : winner ? [{ year, winners: winner, athletes: athletes ?? roster?.join(", ") }] : []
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
  ["Sports", ["basketball", "cricket", "futsal", "pickleball", "sprint", "table-tennis", "two-square"]],
  ["Video games", ["fifa-singles", "fifa-doubles", "mario-kart", "wii-bowling", "wii-tennis"]],
  ["Food & drink", ["beer-pong", "cooking", "individual-drinker", "team-drinking"]],
] as const

const categories = [
  ...categoryEvents.map(([name, ids]) => ({
    name,
    events: eventGroups.filter(([id]) => (ids as readonly string[]).includes(id)),
  })),
  {
    name: "Other games",
    events: eventGroups.filter(([id]) => !categoryEvents.some(([, ids]) => (ids as readonly string[]).includes(id))),
  },
]

const archiveColumns = "md:grid md:grid-cols-[minmax(8rem,0.8fr)_repeat(3,minmax(0,1fr))] md:gap-5"

export default function OlympicsEventWinnersPage() {
  return (
    <BapePageShell>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-5 border-b border-border pb-6 pt-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-300">
            Bape Olympics · All-time
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Event winners</h1>
        </div>
        <OlympicsStatsNav />
      </header>

      <div className="border-b border-border">
        {categories.filter((category) => category.events.length).map((category, index) => (
          <details key={category.name} open={index === 0} className="group border-t border-border">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-semibold hover:text-amber-700 dark:hover:text-amber-300 [&::-webkit-details-marker]:hidden">
              {category.name}
              <ChevronDown aria-hidden="true" className="size-4 text-muted-foreground group-open:rotate-180" />
            </summary>

            <div className="pb-4">
              <div aria-hidden="true" className={`hidden rounded-lg bg-muted/60 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground ${archiveColumns}`}>
                <span>Event</span>
                {editions.map(({ year }) => <span key={year}>{year}</span>)}
              </div>
              <div className="divide-y divide-border">
                {category.events.map(([id, event]) => (
                  <section key={id} className={`px-3 py-4 ${archiveColumns}`}>
                    <h2 className="mb-3 flex items-start gap-2 font-semibold md:mb-0">
                      <span aria-hidden="true">{event.emoji}</span>
                      {event.name}
                    </h2>
                    {editions.map(({ year }) => {
                      const results = event.results.filter((result) => result.year === year)
                      if (!results.length) {
                        return <span key={year} aria-hidden="true" className="hidden text-muted-foreground md:block">–</span>
                      }

                      return (
                        <div key={year} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-2 py-1.5 md:block md:py-0">
                          <span className="text-xs font-semibold leading-5 tabular-nums text-muted-foreground md:sr-only">{year}</span>
                          <div className="space-y-2.5">
                            {results.map(({ division, winners, athletes }) => {
                              const country = getOlympicCountry(winners)
                              return (
                                <div key={division ?? winners} className="text-sm">
                                  {division && <p className="text-xs text-muted-foreground">{division}</p>}
                                  <p className="font-semibold">
                                    {country && <span aria-hidden="true" className="mr-1.5">{country.flag}</span>}
                                    {country?.name ?? winners}
                                  </p>
                                  {athletes && <p className="mt-0.5 leading-relaxed text-muted-foreground">{athletes}</p>}
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      )
                    })}
                  </section>
                ))}
              </div>
            </div>
          </details>
        ))}
      </div>
    </BapePageShell>
  )
}
