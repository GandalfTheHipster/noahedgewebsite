import { UserRound } from "lucide-react"

import DirectImage from "@/components/ui/DirectImage"
import { BAPE_PROFILES, getBapeProfileThumbnail } from "@/lib/data/BapeProfiles"

export function BeerPongPlayerPortrait({ playerId }: { playerId: number | null }) {
  const profile = BAPE_PROFILES.find(({ bapeID }) => bapeID === playerId)

  return profile ? (
    <DirectImage src={getBapeProfileThumbnail(profile)} alt="" width={32} height={32} className="size-8 shrink-0 rounded-full bg-background object-cover" />
  ) : (
    <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-background">
      <UserRound className="size-4" />
    </span>
  )
}
