import { getOlympicCountry } from "./countries"
import { OLYMPICS_2021_DATA } from "./olympics-2021"
import { OLYMPICS_2023_DATA } from "./olympics-2023"
import { OLYMPICS_2026_DATA } from "./olympics-2026"

type TeamEditionResult = {
  year: string
  points: number
  pointsAvailable: number
  pointsShare: number
  medalShare: number
  index: number
  title: boolean
}

export type OlympicTeamRanking = {
  name: string
  flag?: string
  gold: number
  silver: number
  bronze: number
  titles: number
  averageIndex: number
  results: TeamEditionResult[]
}

export function getOlympicTeamRankings() {
  const editions = [OLYMPICS_2021_DATA, OLYMPICS_2023_DATA, OLYMPICS_2026_DATA]
  const teams = new Map<string, OlympicTeamRanking>()

  for (const edition of editions) {
    const table = edition.medalTable
    const pointsAvailable = table.reduce((sum, team) => sum + team.pts, 0)
    const medalsAwarded = table.reduce((sum, team) => sum + team.gold + team.silver + team.bronze, 0)
    if (!pointsAvailable || !medalsAwarded) continue

    for (const entry of table) {
      const country = getOlympicCountry(entry.name)
      const name = country?.name ?? entry.name
      const team = teams.get(name) ?? {
        name, flag: country?.flag, gold: 0, silver: 0, bronze: 0,
        titles: 0, averageIndex: 0, results: [],
      }
      const pointsShare = entry.pts / pointsAvailable
      const title = entry.name === edition.winner
      team.gold += entry.gold
      team.silver += entry.silver
      team.bronze += entry.bronze
      team.titles += Number(title)
      team.results.push({
        year: edition.date,
        points: entry.pts,
        pointsAvailable,
        pointsShare,
        medalShare: (entry.gold + entry.silver + entry.bronze) / medalsAwarded,
        index: 100 * pointsShare * table.length,
        title,
      })
      teams.set(name, team)
    }
  }

  return [...teams.values()].map(team => ({
    ...team,
    averageIndex: team.results.reduce((sum, result) => sum + result.index, 0) / team.results.length,
  })).sort((a, b) => b.averageIndex - a.averageIndex || b.titles - a.titles || a.name.localeCompare(b.name))
}
