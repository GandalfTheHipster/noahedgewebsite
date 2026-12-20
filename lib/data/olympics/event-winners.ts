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
for (const profile of BAPE_PROFILES) {
  const name = `${profile.firstName} ${profile.lastName}`
  const country = get2026OlympicCountry(profile)
  if (!country) continue
  const roster = rosters2026.get(country.name) ?? []
  roster.push(name)
  rosters2026.set(country.name, roster)
}

export type EventWinners = {
  name: string
  emoji: string
  results: { year: number; division?: string; winners: string[]; athletes?: string[]; nations: string[] }[]
}

export function getIndividualEventWinner({ winners, athletes, nations }: EventWinners["results"][number]) {
  const names = new Set(athletes?.length ? athletes : winners)
  if (names.size !== 1) return

  const [name] = names
  if (!getOlympicCountry(name)) return { name, nation: nations.length === 1 ? nations[0] : undefined }
}

const events = new Map<string, EventWinners>()
const profilesByName = new Map(BAPE_PROFILES.map(profile => [
  `${profile.firstName} ${profile.lastName}`,
  profile,
]))

for (const { year, events: editionEvents, medalTable } of editions) {
  const countries = medalTable.map(entry => getOlympicCountry(entry.name))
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
    group.results.push(...results.map(result => ({
      ...result,
      nations: [...new Set(result.winners.flatMap(winner => {
        const country = getOlympicCountry(winner)
        if (country) return [country.name]

        const profile = profilesByName.get(winner)
        const teams = countries.filter(team => team && profile?.country.includes(team.rosterFlag ?? team.flag))
        return teams.length === 1 && teams[0] ? [teams[0].name] : []
      }))],
    })))
    events.set(id, group)
  }
}

export const eventGroups = [...events].sort(([, a], [, b]) => a.name.localeCompare(b.name))
