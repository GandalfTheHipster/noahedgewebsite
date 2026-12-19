import type { Metadata } from "next"
import { OlympicsStatsFrame } from "@/components/bape/OlympicsStatsFrame"
import { OlympicsTeamRankingsTable } from "@/components/bape/OlympicsTeamRankingsTable"
import { getOlympicTeamRankings } from "@/lib/data/olympics/team-rankings"

export const metadata: Metadata = {
  title: "All-Time Team Rankings | Bape Olympics",
}

export default function OlympicsTeamRankingsPage() {
  const teams = getOlympicTeamRankings()

  return (
    <OlympicsStatsFrame>
      <div className="space-y-6">
        <OlympicsTeamRankingsTable teams={teams} />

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
