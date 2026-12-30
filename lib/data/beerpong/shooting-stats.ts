import { shuffleOptions, type GameShot } from "./live-scoring"

export function createShootingTotals() {
  return {
    attempts: 0,
    made: 0,
    redemptionAttempts: 0,
    redemptionMade: 0,
    shuffles: { forward: 0, backward: 0, "traffic-lights": 0 },
    cupHits: new Map<string, number>(),
    unknownCups: 0,
  }
}

export type ShootingTotals = ReturnType<typeof createShootingTotals>

export function recordAttempt(totals: ShootingTotals, shot: GameShot) {
  totals.attempts++
  const redemption = shot.outcome.startsWith("redemption-")
  if (redemption) totals.redemptionAttempts++
  if (shot.outcome === "made" || shot.outcome === "redemption-made") {
    totals.made++
    if (redemption) totals.redemptionMade++
    if (shot.cup === null) {
      totals.unknownCups++
    } else {
      const position = `${shot.formation ?? "opening"}:${shot.cup}`
      totals.cupHits.set(position, (totals.cupHits.get(position) ?? 0) + 1)
    }
  }
}

export function countShuffles(totals: ShootingTotals) {
  return shuffleOptions.reduce((count, option) => count + totals.shuffles[option], 0)
}

export type ShootingGame = {
  teams: [string, string]
  shots: readonly GameShot[]
  winner?: 0 | 1
}

function createTeamTotals() {
  return { ...createShootingTotals(), games: 0, wins: 0, losses: 0 }
}

function createPlayerTotals() {
  return { ...createShootingTotals(), games: 0, teams: new Set<string>() }
}

export function summarizeShooting(games: readonly ShootingGame[]) {
  const teams = new Map<string, ReturnType<typeof createTeamTotals>>()
  const players = new Map<number, ReturnType<typeof createPlayerTotals>>()
  const unattributed = createPlayerTotals()
  let unknownShuffleCallers = 0

  function playerFor(id: number, team: string) {
    const player = players.get(id) ?? createPlayerTotals()
    players.set(id, player)
    player.teams.add(team)
    return player
  }

  for (const game of games) {
    const appeared = new Set<number>()
    const gameTeams = game.teams.map((code, side) => {
      const team = teams.get(code) ?? createTeamTotals()
      teams.set(code, team)
      team.games++
      if (game.winner === side) team.wins++
      if (game.winner !== undefined && game.winner !== side) team.losses++
      return team
    })

    for (const shot of game.shots) {
      const code = game.teams[shot.side]
      const team = gameTeams[shot.side]
      const shooter = shot.shooter === null ? unattributed : playerFor(shot.shooter, code)
      recordAttempt(team, shot)
      recordAttempt(shooter, shot)
      if (shot.shooter !== null) appeared.add(shot.shooter)
      if (shot.shuffle) {
        team.shuffles[shot.shuffle]++
        if (shot.shuffleChooser === null) {
          unknownShuffleCallers++
        } else {
          playerFor(shot.shuffleChooser, code).shuffles[shot.shuffle]++
          appeared.add(shot.shuffleChooser)
        }
      }
    }
    for (const id of appeared) {
      const player = players.get(id)
      if (player) player.games++
    }
  }
  return { teams, players, unattributed, unknownShuffleCallers }
}
