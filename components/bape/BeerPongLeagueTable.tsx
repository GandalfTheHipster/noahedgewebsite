import { TeamProfileButton } from "@/components/entity/TeamProfileButton"
import { BEERPONG_2025_26_STANDINGS, type LeagueTeam } from "@/lib/data/beerpong/beerpong"

type Standing = Pick<LeagueTeam, "code" | "logo" | "mp" | "w" | "l" | "netCups" | "pts"> & { rank?: number }

function netCupsLabel(value: number) {
  return value > 0 ? `+${value}` : value.toString()
}

function RankBadge({ rank }: { rank: number | null }) {
  return (
    <span className="grid w-5 shrink-0 place-items-center text-xs font-semibold tabular-nums text-muted-foreground">
      {rank ?? "—"}
    </span>
  )
}

export function BeerPongLeagueTable({ standings = BEERPONG_2025_26_STANDINGS }: { standings?: Standing[] }) {
  const hasResults = standings.some((team) => team.mp > 0)
  const hasSoleLeader = standings[1]?.rank !== 1

  return (
    <div className="overflow-hidden rounded-xl border bg-background md:rounded-2xl">
      <table className="w-full text-xs md:text-sm">
        <thead className="border-b text-left text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          <tr>
            <th className="w-7 px-1 md:w-14 py-2 md:px-3">#</th>
            <th className="px-1 py-2 md:px-3">Club</th>
            <th className="w-7 px-1 md:w-16 py-2 md:px-3 text-right">P</th>
            <th className="w-7 px-1 md:w-16 py-2 md:px-3 text-right">W</th>
            <th className="w-7 px-1 md:w-16 py-2 md:px-3 text-right">L</th>
            <th className="w-9 px-1 md:w-20 py-2 md:px-3 text-right">Net</th>
            <th className="w-9 px-1 md:w-20 py-2 md:px-3 text-right">Pts</th>
          </tr>
        </thead>
        <tbody>
          {standings.map((team, index) => {
            const rank = hasResults ? team.rank ?? index + 1 : null
            return (
              <tr
                key={team.code}
                className={
                  rank === 1 && hasSoleLeader
                    ? "border-b bg-muted last:border-b-0"
                    : "border-b last:border-b-0"
                }
              >
                <td className="px-1 py-2 md:px-3"><RankBadge rank={rank} /></td>
                <td className="px-1 py-2 md:px-3">
                  <TeamProfileButton
                    code={team.code}
                    logo={team.logo}
                    compact
                    labelMode="full"
                    showMeta={false}
                    className="w-full max-md:gap-1 max-md:[&_img]:size-5 max-md:[&_.truncate]:whitespace-normal max-md:[&_.truncate]:text-xs"
                  />
                </td>
                <td className="px-1 py-2 md:px-3 text-right font-medium tabular-nums">{team.mp}</td>
                <td className="px-1 py-2 md:px-3 text-right font-medium tabular-nums">{team.w}</td>
                <td className="px-1 py-2 md:px-3 text-right font-medium tabular-nums">{team.l}</td>
                <td
                  className={
                    team.netCups > 0
                      ? "px-1 py-2 md:px-3 text-right font-semibold tabular-nums text-foreground"
                      : "px-1 py-2 md:px-3 text-right font-medium tabular-nums text-muted-foreground"
                  }
                >
                  {netCupsLabel(team.netCups)}
                </td>
                <td className="px-1 py-2 md:px-3 text-right text-base font-bold tabular-nums">{team.pts}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
