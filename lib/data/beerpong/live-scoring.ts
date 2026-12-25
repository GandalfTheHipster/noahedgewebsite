export type Shot = "made" | "missed" | "redemption-made" | "redemption-missed"

export function lastShotTeam(shots: Shot[], starter: 0 | 1) {
  if (shots.length === 0) return null
  return shots.length % 2 === 1 ? starter : starter === 0 ? 1 : 0
}

export const cupRows = [[1], [2, 3], [4, 5, 6]] as const

export function getLiveState(shots: Shot[], starter: 0 | 1, cupPositions: (number | null)[] = []) {
  const cups = [6, 6]
  const racks = [new Set<number>(cupRows.flat()), new Set<number>(cupRows.flat())]
  const attempts = [0, 0]
  const makes = [0, 0]
  const sequences: [Shot[], Shot[]] = [[], []]
  let turn = starter
  let winner: 0 | 1 | null = null

  for (const [index, shot] of shots.entries()) {
    const opponent = turn === 0 ? 1 : 0
    sequences[turn].push(shot)
    attempts[turn]++
    if (shot === "redemption-missed") {
      winner = opponent
      break
    }
    if (shot === "redemption-made") {
      cups[turn] = 1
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
    cups, racks, attempts, makes, sequences, turn, winner,
    finished: winner !== null,
    redemption: winner === null && cups[turn] === 0,
  }
}

export type PublicGameScore = {
  revision: number
  status: "upcoming" | "live" | "final"
  cups: [number, number]
}
