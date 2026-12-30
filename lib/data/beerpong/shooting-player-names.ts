import { BAPE_PROFILES } from "../BapeProfiles"

const playerNames = new Map(BAPE_PROFILES.map(({ bapeID, firstName, lastName }) => [
  bapeID, `${firstName} ${lastName}`.trim(),
]))

export function shootingPlayerName(id: number) {
  return playerNames.get(id) ?? `Player ${id}`
}
