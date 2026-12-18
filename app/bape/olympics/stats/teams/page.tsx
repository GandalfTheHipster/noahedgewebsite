import { OlympicsStatsFrame } from "@/components/bape/OlympicsStatsFrame"
import { EntityTrigger } from "@/components/entity/EntityTrigger"
import { getOlympicTeamRankings } from "@/lib/data/olympics/team-rankings"

export default function OlympicsTeamRankingsPage() {
  const teams = getOlympicTeamRankings()

  return (
    <OlympicsStatsFrame title="All-time team rankings">
      <div className="space-y-6">
        <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
          Compare national teams across the Bape Olympics. A performance index of 100 represents an even
          share of an edition’s medal-table points. A score of 120 means the team earned 20% above that share.
        </p>

        <section aria-labelledby="team-standings" className="overflow-hidden rounded-xl border bg-card">
          <h2 id="team-standings" className="px-4 py-3 text-lg font-semibold sm:px-6">Team standings</h2>
          <div className="overflow-x-auto" role="region" aria-label="All-time team standings table" tabIndex={0}>
            <table className="w-full whitespace-nowrap text-left text-sm tabular-nums">
              <thead className="border-y bg-muted/50 text-muted-foreground">
                <tr>
                  {["Rank", "Team", "Index", "Gold", "Silver", "Bronze"].map((label, index) => (
                    <th key={label} scope="col" className={`px-3 py-2 font-medium ${index > 1 ? "text-right" : ""}`}>{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y">
                {teams.map((team, index) => (
                  <tr key={team.name} className="even:bg-muted/25">
                    <td className="px-3 py-2 text-muted-foreground">{index + 1}</td>
                    <th scope="row" className="px-3 py-2 font-medium">
                      {team.flag ? (
                        <EntityTrigger type="country" id={team.name}>
                          <span aria-hidden="true" className="mr-2">{team.flag}</span>{team.name}
                        </EntityTrigger>
                      ) : team.name}
                    </th>
                    <td className="px-3 py-2 text-right font-semibold">{team.averageIndex.toFixed(1)}</td>
                    {[team.gold, team.silver, team.bronze].map((value, column) => (
                      <td key={column} className="px-3 py-2 text-right text-muted-foreground">{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <details className="rounded-xl border bg-card p-4 text-sm sm:p-5">
          <summary className="cursor-pointer font-semibold">How the ranking works</summary>
          <p className="mt-2 max-w-prose leading-relaxed text-muted-foreground">
            For each edition, divide the team’s archived medal-table points by the total points awarded, then multiply
            by the number of teams and by 100. Each edition a team entered counts equally toward its average.
            Results reflect the archived team medal tables.
          </p>
        </details>
      </div>
    </OlympicsStatsFrame>
  )
}
