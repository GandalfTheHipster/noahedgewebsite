export type Shot = "made" | "missed" | "redemption-made" | "redemption-missed"

export type TeamShooters = [number | null, number | null]

export type LiveScore = {
  shots: Shot[]
  revision: number
  cupPositions?: (number | null)[]
  shuffles?: (CupShuffle | null)[]
  shooters?: TeamShooters
  shotShooters?: (number | null)[]
  shuffleChoosers?: (number | null)[]
}

export function lastShotTeam(shots: Shot[], starter: 0 | 1) {
  if (shots.length === 0) return null
  return shots.length % 2 === 1 ? starter : starter === 0 ? 1 : 0
}

export const cupRows = [[1], [2, 3], [4, 5, 6]] as const

export const shuffleOptions = ["forward", "backward", "traffic-lights"] as const
export type CupShuffle = typeof shuffleOptions[number]
export const shuffleLabels: Record<CupShuffle, string> = {
  forward: "Forward triangle",
  backward: "Backward triangle",
  "traffic-lights": "Traffic lights",
}

type GameTurn = {
  side: 0 | 1
  outcome: Shot
  cup: number | null
  formation: CupShuffle | null
  shuffle: CupShuffle | null
}

export type GameShot = GameTurn & {
  shooter: number | null
  shuffleChooser: number | null
}

export const shuffleRows: Record<CupShuffle, readonly (readonly number[])[]> = {
  forward: [[1], [2, 3]],
  backward: [[1, 2], [3]],
  "traffic-lights": [[1], [2], [3]],
}

export function shuffledCupPositions(formation: CupShuffle, count: number) {
  if (count === 1) {
    return [formation === "backward" ? 3 : formation === "traffic-lights" ? 2 : 1]
  }
  return shuffleRows[formation].flat().slice(0, count)
}

export function getLiveState(
  shots: Shot[],
  starter: 0 | 1,
  cupPositions: (number | null)[] = [],
  shuffles: (CupShuffle | null)[] = [],
) {
  const cups = [6, 6]
  const racks = [new Set<number>(cupRows.flat()), new Set<number>(cupRows.flat())]
  const formations: [CupShuffle | null, CupShuffle | null] = [null, null]
  const shuffleUsed = [false, false]
  const attempts = [0, 0]
  const makes = [0, 0]
  const sequences: [Shot[], Shot[]] = [[], []]
  const turns: GameTurn[] = []
  let turn = starter
  let winner: 0 | 1 | null = null

  for (const [index, shot] of shots.entries()) {
    const opponent = turn === 0 ? 1 : 0
    const choice = shuffles[index]
    const shuffle = choice && !shuffleUsed[opponent] && cups[opponent] > 0 && cups[opponent] <= 3 ? choice : null
    if (shuffle) {
      formations[opponent] = shuffle
      racks[opponent] = new Set(shuffledCupPositions(shuffle, cups[opponent]))
      shuffleUsed[opponent] = true
    }

    turns.push({ side: turn, outcome: shot, cup: cupPositions[index] ?? null, formation: formations[opponent], shuffle })
    sequences[turn].push(shot)
    attempts[turn]++
    if (shot === "redemption-missed") {
      winner = opponent
      break
    }
    if (shot === "redemption-made") {
      cups[turn] = 1
      formations[turn] = null
      racks[turn].add(cupRows[0][0])
    }
    if (shot === "made" || shot === "redemption-made") {
      cups[opponent]--
      const position = cupPositions[index]
      if (position != null) racks[opponent].delete(position)
      if (cups[opponent] === 0) racks[opponent].clear()
      makes[turn]++
    }
    turn = opponent
  }

  return {
    cups, racks, formations, attempts, makes, sequences, turns, turn, winner,
    shuffleAvailable: cups.map((count, team) => count > 0 && count <= 3 && !shuffleUsed[team]),
    finished: winner !== null,
    redemption: winner === null && cups[turn] === 0,
  }
}

export type PublicGameScore = {
  revision: number
  status: "upcoming" | "live" | "final"
  cups: [number, number]
  turn?: 0 | 1
  shooters?: TeamShooters
  layouts?: [CupLayout | null, CupLayout | null]
  stats?: [PublicTeamStats, PublicTeamStats]
  shotLog?: GameShot[]
}

type PublicTeamStats = { cupsSunk: number; shotSequence: Shot[] }

export type CupLayout = { positions: number[]; formation: CupShuffle | null }

export function publicGameScore(
  score: LiveScore,
  starter: 0 | 1,
): PublicGameScore {
  const { cups, racks, formations, finished, makes, sequences, turns, turn } = getLiveState(score.shots, starter, score.cupPositions, score.shuffles)
  const layout = (team: 0 | 1) => racks[team].size === cups[team]
    ? { positions: [...racks[team]], formation: formations[team] }
    : null

  return {
    revision: score.revision,
    status: finished ? "final" : score.shots.length ? "live" : "upcoming",
    cups: [cups[0], cups[1]],
    turn: finished ? undefined : turn,
    shooters: score.shooters,
    layouts: [layout(0), layout(1)],
    shotLog: turns.map((entry, index) => ({
      ...entry,
      shooter: score.shotShooters?.[index] ?? null,
      shuffleChooser: entry.shuffle ? score.shuffleChoosers?.[index] ?? null : null,
    })),
    stats: [
      { cupsSunk: makes[0], shotSequence: sequences[0] },
      { cupsSunk: makes[1], shotSequence: sequences[1] },
    ],
  }
}

export function mergePublicGameScore(current: PublicGameScore | undefined, incoming: PublicGameScore): PublicGameScore {
  if (!current || incoming.revision > current.revision) return incoming
  if (incoming.revision < current.revision) return current
  if (incoming.status !== current.status || incoming.cups.some((count, side) => count !== current.cups[side])) {
    return incoming
  }

  return {
    ...incoming,
    turn: incoming.turn ?? current.turn,
    shooters: incoming.shooters ?? current.shooters,
    stats: incoming.stats ?? current.stats,
    shotLog: incoming.shotLog ?? current.shotLog,
    layouts: [
      incoming.layouts?.[0] ?? current.layouts?.[0] ?? null,
      incoming.layouts?.[1] ?? current.layouts?.[1] ?? null,
    ],
  }
}
