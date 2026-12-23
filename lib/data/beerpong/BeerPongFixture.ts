export type BeerPongFixtureStatus = "completed" | "upcoming"

export type BeerPongFixture = {
  round: number
  game: number
  teamA: string
  teamB: string
  // Scores count the cups remaining on each team's side.
  scoreA: number | null
  scoreB: number | null
  status: BeerPongFixtureStatus
}

export type CompletedBeerPongFixture = BeerPongFixture & {
  scoreA: number
  scoreB: number
}

export function getCompletedBeerPongRounds(fixtures: BeerPongFixture[]) {
  const rounds = new Map<number, CompletedBeerPongFixture[]>()

  for (const fixture of fixtures) {
    const { round, scoreA, scoreB, status } = fixture
    if (status !== "completed" || scoreA === null || scoreB === null) continue

    const matches = rounds.get(round) ?? []
    matches.push({ ...fixture, scoreA, scoreB })
    rounds.set(round, matches)
  }

  return [...rounds.entries()].sort(([a], [b]) => a - b).map(([round, matches]) => ({
    round,
    matches: matches.sort((a, b) => a.game - b.game),
  }))
}

export const BEERPONG_FIXTURES: BeerPongFixture[] = [
  {
    round: 1,
    game: 1,
    teamA: "TUR",
    teamB: "HAR",
    scoreA: 0,
    scoreB: 3,
    status: "completed",
  },
  {
    round: 1,
    game: 2,
    teamA: "DEM",
    teamB: "KOB",
    scoreA: 3,
    scoreB: 0,
    status: "completed",
  },
  {
    round: 1,
    game: 3,
    teamA: "PCK",
    teamB: "TAP",
    scoreA: 0,
    scoreB: 3,
    status: "completed",
  },
  {
    round: 1,
    game: 4,
    teamA: "TUR",
    teamB: "KOB",
    scoreA: 1,
    scoreB: 0,
    status: "completed",
  },
  {
    round: 1,
    game: 5,
    teamA: "PCK",
    teamB: "HAR",
    scoreA: 0,
    scoreB: 2,
    status: "completed",
  },
  {
    round: 1,
    game: 6,
    teamA: "TAP",
    teamB: "DEM",
    scoreA: 0,
    scoreB: 1,
    status: "completed",
  },
  {
    round: 1,
    game: 7,
    teamA: "TUR",
    teamB: "PCK",
    scoreA: 1,
    scoreB: 0,
    status: "completed",
  },
  {
    round: 1,
    game: 8,
    teamA: "TAP",
    teamB: "KOB",
    scoreA: 4,
    scoreB: 0,
    status: "completed",
  },
  {
    round: 1,
    game: 9,
    teamA: "DEM",
    teamB: "HAR",
    scoreA: 0,
    scoreB: 3,
    status: "completed",
  },
  {
    round: 1,
    game: 10,
    teamA: "TUR",
    teamB: "TAP",
    scoreA: 0,
    scoreB: 2,
    status: "completed",
  },

  {
    round: 2,
    game: 1,
    teamA: "DEM",
    teamB: "PCK",
    scoreA: 1,
    scoreB: 0,
    status: "completed",
  },
  {
    round: 2,
    game: 2,
    teamA: "HAR",
    teamB: "KOB",
    scoreA: 5,
    scoreB: 0,
    status: "completed",
  },
  {
    round: 2,
    game: 3,
    teamA: "TUR",
    teamB: "DEM",
    scoreA: 0,
    scoreB: 6,
    status: "completed",
  },
  {
    round: 2,
    game: 4,
    teamA: "HAR",
    teamB: "TAP",
    scoreA: 0,
    scoreB: 1,
    status: "completed",
  },
  {
    round: 2,
    game: 5,
    teamA: "KOB",
    teamB: "PCK",
    scoreA: 1,
    scoreB: 0,
    status: "completed",
  },
  {
    round: 2,
    game: 6,
    teamA: "TUR",
    teamB: "DEM",
    scoreA: 0,
    scoreB: 3,
    status: "completed",
  },
  {
    round: 2,
    game: 7,
    teamA: "HAR",
    teamB: "TAP",
    scoreA: 0,
    scoreB: 1,
    status: "completed",
  },
  {
    round: 2,
    game: 8,
    teamA: "KOB",
    teamB: "PCK",
    scoreA: 0,
    scoreB: 1,
    status: "completed",
  },
  {
    round: 2,
    game: 9,
    teamA: "TUR",
    teamB: "TAP",
    scoreA: 0,
    scoreB: 2,
    status: "completed",
  },
  {
    round: 2,
    game: 10,
    teamA: "DEM",
    teamB: "PCK",
    scoreA: 2,
    scoreB: 0,
    status: "completed",
  },

  {
    round: 3,
    game: 1,
    teamA: "HAR",
    teamB: "KOB",
    scoreA: 0,
    scoreB: 5,
    status: "completed",
  },
  {
    round: 3,
    game: 2,
    teamA: "TUR",
    teamB: "PCK",
    scoreA: 1,
    scoreB: 0,
    status: "completed",
  },
  {
    round: 3,
    game: 3,
    teamA: "TAP",
    teamB: "KOB",
    scoreA: 3,
    scoreB: 0,
    status: "completed",
  },
  {
    round: 3,
    game: 4,
    teamA: "DEM",
    teamB: "HAR",
    scoreA: 1,
    scoreB: 0,
    status: "completed",
  },
  {
    round: 3,
    game: 5,
    teamA: "TUR",
    teamB: "KOB",
    scoreA: 1,
    scoreB: 0,
    status: "completed",
  },
  {
    round: 3,
    game: 6,
    teamA: "PCK",
    teamB: "HAR",
    scoreA: 0,
    scoreB: 4,
    status: "completed",
  },
  {
    round: 3,
    game: 7,
    teamA: "TAP",
    teamB: "DEM",
    scoreA: 0,
    scoreB: 3,
    status: "completed",
  },
  {
    round: 3,
    game: 8,
    teamA: "TUR",
    teamB: "HAR",
    scoreA: 2,
    scoreB: 0,
    status: "completed",
  },
  {
    round: 3,
    game: 9,
    teamA: "DEM",
    teamB: "KOB",
    scoreA: 0,
    scoreB: 2,
    status: "completed",
  },
  {
    round: 3,
    game: 10,
    teamA: "PCK",
    teamB: "TAP",
    scoreA: 0,
    scoreB: 2,
    status: "completed",
  },
]

export const BEERPONG_COMPLETED_FIXTURES = BEERPONG_FIXTURES.filter(
  (fixture) => fixture.status === "completed",
)

export const BEERPONG_UPCOMING_FIXTURES = BEERPONG_FIXTURES.filter(
  (fixture) => fixture.status === "upcoming",
)
