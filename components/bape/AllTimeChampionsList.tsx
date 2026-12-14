"use client"

import type { ColumnDef } from "@tanstack/react-table"
import Link from "next/link"

import {
  BapeSortableHeader,
  BapeSortableTable,
  BapeTableRank,
} from "@/components/bape/BapeSortableTable"
import { OlympicsStatsAthlete } from "@/components/bape/OlympicsStatsAthlete"
import type { AllTimeOlympicChampion } from "@/lib/data/olympics/all-time"

const columns: ColumnDef<AllTimeOlympicChampion>[] = [
  {
    id: "rank",
    header: "#",
    enableSorting: false,
    cell: ({ row }) => <BapeTableRank rank={row.index + 1} />,
  },
  {
    accessorKey: "name",
    header: ({ column }) => <BapeSortableHeader label="Athlete" column={column} align="left" />,
    cell: ({ row }) => <ChampionAthlete champion={row.original} />,
  },
  {
    accessorKey: "championships",
    header: ({ column }) => <BapeSortableHeader label="Titles" column={column} />,
    cell: ({ row }) => (
      <div className="text-center text-base font-bold tabular-nums sm:text-lg">
        {row.original.championships}
      </div>
    ),
  },
]

export function AllTimeChampionsList({ champions }: { champions: AllTimeOlympicChampion[] }) {
  return (
    <BapeSortableTable
      label="All-time athlete titles"
      data={champions}
      columns={columns}
      initialSort={[{ id: "championships", desc: true }]}
      getRowKey={(champion) => String(champion.id)}
      isHighlighted={(champion) => champion === champions[0]}
      columnWidths={{
        rank: "clamp(1.75rem, 6vw, 3.25rem)",
        championships: "clamp(3.5rem, 12vw, 7rem)",
      }}
    />
  )
}

function ChampionAthlete({ champion }: { champion: AllTimeOlympicChampion }) {
  return (
    <OlympicsStatsAthlete
      id={champion.id}
      itemType="titles"
      items={champion.wins.map((win) => (
        <ChampionshipLink key={`${win.year}-${win.country}`} win={win} />
      ))}
      compactItems={champion.wins.map((win) => (
        <ChampionshipLink key={`${win.year}-${win.country}`} win={win} compact />
      ))}
    />
  )
}

function ChampionshipLink({
  win,
  compact = false,
}: {
  win: AllTimeOlympicChampion["wins"][number]
  compact?: boolean
}) {
  return (
    <Link
      href={`/bape/olympics/${win.year}`}
      aria-label={`View ${win.year} Bape Olympics archive for ${win.country}`}
      title={win.country}
      className="whitespace-nowrap rounded-md bg-muted px-1 py-0.5 text-xs font-medium tabular-nums text-foreground/80 hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span aria-hidden="true">{compact ? "…" : win.flag}</span> {win.year}
    </Link>
  )
}
