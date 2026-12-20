import type { BeerPongBracketMatch, BeerPongPlayoffMatch } from "./playoffs"

export const playoffs2027 = {
  label: "Playoffs",
  date: "2027-11-13",
  displayDate: "Nov 13",
  href: "/beerpong/playoffs",
}

type PlayoffResult = Pick<BeerPongPlayoffMatch, "teamA" | "teamB" | "scoreA" | "scoreB">

// Results are keyed by match ID and tied to the clubs that actually played.
const playoffResults: Partial<Record<string, PlayoffResult>> = {}

export function get2027PlayoffBracket(
  standings: { code: string; rank: number }[],
  results = playoffResults,
): BeerPongBracketMatch[] {
  const rankedTeams = new Map<number, string | null>()
  for (const { code, rank } of standings) {
    rankedTeams.set(rank, rankedTeams.has(rank) ? null : code)
  }

  function seed(rank: number) {
    return { code: rankedTeams.get(rank) ?? null, label: `Seed ${rank}` }
  }

  function winnerOf(match: BeerPongBracketMatch) {
    return { code: match.winner, label: `Winner of ${match.label}` }
  }

  function match(
    id: string,
    round: BeerPongBracketMatch["round"],
    label: string,
    a: { code: string | null; label: string },
    b: { code: string | null; label: string },
  ): BeerPongBracketMatch {
    const result = results[id]
    const recorded = result && result.teamA === a.code && result.teamB === b.code ? result : undefined
    const winner = recorded && recorded.scoreA !== recorded.scoreB
      ? recorded.scoreA > recorded.scoreB ? a.code : b.code
      : null

    return {
      id,
      round,
      label,
      teamA: a.code,
      teamB: b.code,
      placeholderA: a.label,
      placeholderB: b.label,
      scoreA: recorded?.scoreA ?? null,
      scoreB: recorded?.scoreB ?? null,
      winner,
    }
  }

  const quarterFinal1 = match("qf-1", "quarter-final", "Quarter Final 1", seed(6), seed(3))
  const quarterFinal2 = match("qf-2", "quarter-final", "Quarter Final 2", seed(5), seed(4))
  const semiFinal1 = match("sf-1", "semi-final", "Semi Final 1", seed(2), winnerOf(quarterFinal1))
  const semiFinal2 = match("sf-2", "semi-final", "Semi Final 2", winnerOf(quarterFinal2), seed(1))
  const grandFinal = match("gf", "grand-final", "Grand Final", winnerOf(semiFinal1), winnerOf(semiFinal2))

  return [quarterFinal1, quarterFinal2, semiFinal1, semiFinal2, grandFinal]
}

