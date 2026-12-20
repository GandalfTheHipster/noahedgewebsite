import { TeamLink } from "@/components/entity/TeamLink"
import { BEERPONG_TEAMS } from "@/lib/data/beerpong/beerpong"

type TeamNameProps = {
  code: string
  className?: string
  fallback?: string
}

export function TeamName({
  code,
  className,
  fallback,
}: TeamNameProps) {
  const team = BEERPONG_TEAMS.find((team) => team.code === code)

  if (!team) return <span className={className ?? "font-semibold"}>{fallback ?? code}</span>

  return (
    <TeamLink code={code} className={className ?? "font-semibold"}>
      {team.name}
    </TeamLink>
  )
}
