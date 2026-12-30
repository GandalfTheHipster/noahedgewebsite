import type { BeerPongFixture } from "./BeerPongFixture"
import { BEERPONG_2027_TEAMS } from "./beerpong"
import { regularSeasonStarter } from "./gameday-2027"
import { publicGameScore, type CupShuffle, type PublicGameScore, type Shot } from "./live-scoring"

type SampleShot = [
  outcome: Shot,
  cup?: number | null,
  shuffle?: CupShuffle,
  shuffleCaller?: number,
]

type SampleGame = {
  teams: [string, string]
  attemptCount: number
  // One-based game shot numbers. Unlisted attempts are misses.
  highlights: Partial<Record<number, SampleShot>>
}

const sampleGames: SampleGame[] = [
  {
    teams: ["BAC", "WIL"],
    attemptCount: 100,
    highlights: {
      5: ["made", 1],
      12: ["made", 6],
      19: ["made", 2],
      26: ["made", 5],
      41: ["made", 3],
      52: ["made", 4],
      61: ["missed", null, "forward", 32],
      63: ["made", 1],
      73: ["made", 2],
      86: ["made", 1, "backward", 36],
      99: ["made", 3],
      100: ["redemption-missed"],
    },
  },
  {
    teams: ["DEM", "KOB"],
    attemptCount: 111,
    highlights: {
      1: ["made", 1],
      4: ["made", 1],
      18: ["made", 2],
      23: ["made", 3],
      40: ["made", 3],
      45: ["made", 5],
      56: ["made", 2, "traffic-lights", 9],
      78: ["made", 1],
      108: ["made", 3],
      109: ["redemption-made", 4],
      110: ["made", 1],
      111: ["redemption-missed"],
    },
  },
  {
    teams: ["HAR", "TAP"],
    attemptCount: 30,
    highlights: { 7: ["made", 1], 18: ["made", 6], 25: ["made", 4] },
  },
  {
    teams: ["WIL", "HAR"],
    attemptCount: 40,
    highlights: { 4: ["made", 1], 11: ["made", 1], 27: ["made", 2], 38: ["made", 2] },
  },
  { teams: ["TAP", "KOB"], attemptCount: 0, highlights: {} },
]

const teamRosters = new Map(BEERPONG_2027_TEAMS.map(({ code, players }) => [code, players]))
const shooterPatterns = [
  [0, 0, 0, 1, 1, 2, 3, 3, 3, 3],
  [0, 0, 1, 1, 1, 1, 2, 2, 2, 0],
]

const times = ["18:00", "18:00", "18:20", "18:20", "18:40"]
const demoGames = sampleGames.map(({ teams, attemptCount, highlights }, index) => {
  const [teamA, teamB] = teams
  const attempts = Array.from({ length: attemptCount }, (_, shotIndex) => {
    const side = (regularSeasonStarter + shotIndex) % 2
    const roster = teamRosters.get(teams[side]) ?? []
    const pattern = shooterPatterns[side]
    const teamAttempt = Math.floor(shotIndex / 2)
    const shooter = roster[pattern[teamAttempt % pattern.length] % roster.length] ?? null
    const [outcome, cup, shuffle, shuffleChooser] = highlights[shotIndex + 1] ?? ["missed"]
    return { outcome, cup: cup ?? null, shuffle: shuffle ?? null, shuffleChooser: shuffleChooser ?? null, shooter }
  })
  const score = publicGameScore({
    revision: attemptCount,
    shots: attempts.map(({ outcome }) => outcome),
    cupPositions: attempts.map(({ cup }) => cup),
    shuffles: attempts.map(({ shuffle }) => shuffle),
    shotShooters: attempts.map(({ shooter }) => shooter),
    shuffleChoosers: attempts.map(({ shuffleChooser }) => shuffleChooser),
  }, regularSeasonStarter)
  const completed = score.status === "final"
  const fixture = {
    round: 0,
    game: index + 1,
    teamA,
    teamB,
    scoreA: completed ? score.cups[0] : null,
    scoreB: completed ? score.cups[1] : null,
    status: completed ? "completed" : "upcoming",
    time: times[index],
    table: index % 2 + 1,
  } satisfies BeerPongFixture & { time: string; table: number }
  return { fixture, score }
})

export const testGameday2027 = {
  slug: "2027-test",
  label: "Test Gameday",
  date: null,
  displayDate: "Demo",
  href: "/beerpong/gameday/2027-test",
  fixtures: demoGames.map(({ fixture }) => fixture),
}

export const testGamedayScores: Record<number, PublicGameScore> = Object.fromEntries(
  demoGames.map(({ fixture, score }) => [fixture.game, score]),
)
