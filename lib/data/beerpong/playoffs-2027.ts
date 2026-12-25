import type { PublicGameScore } from "./live-scoring"
import type { BeerPongBracketMatch, BeerPongPlayoffMatch } from "./playoffs"

export { playoffs2027 } from "./schedule-dates-2027"

type PlayoffResult = Pick<BeerPongPlayoffMatch, "teamA" | "teamB" | "scoreA" | "scoreB">

export const playoffRound = 3
export const playoffStarter = 0
const playoffGames = { "qf-1": 1, "qf-2": 2, "sf-1": 3, "sf-2": 4, gf: 5 } as const
type PlayoffMatchId = keyof typeof playoffGames

export function getPlayoffFixture(match: Pick<BeerPongBracketMatch, "id" | "teamA" | "teamB">) {
  const { id, teamA, teamB } = match
  if (!teamA || !teamB || !Object.hasOwn(playoffGames, id)) return null
  const game = playoffGames[id as PlayoffMatchId]
  return { game, key: `${playoffRound}-${game}-${teamA}-${teamB}`, teamA, teamB }
}

export function get2027LivePlayoffBracket(
  standings: { code: string; rank: number }[],
  scores: Record<string, PublicGameScore>,
) {
  return get2027PlayoffBracket(standings, (fixture) => {
    const score = scores[fixture.key]
    if (score?.status !== "final") return undefined
    const [scoreA, scoreB] = score.cups
    return { ...fixture, scoreA, scoreB }
  })
}

export function get2027PlayoffBracket(
  standings: { code: string; rank: number }[],
  resultFor?: (fixture: NonNullable<ReturnType<typeof getPlayoffFixture>>) => PlayoffResult | undefined,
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
    id: PlayoffMatchId,
    round: BeerPongBracketMatch["round"],
    label: string,
    a: { code: string | null; label: string },
    b: { code: string | null; label: string },
  ): BeerPongBracketMatch {
    const fixture = getPlayoffFixture({ id, teamA: a.code, teamB: b.code })
    const result = fixture && resultFor?.(fixture)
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

