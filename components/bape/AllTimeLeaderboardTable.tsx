"use client"

import type { ColumnDef } from "@tanstack/react-table"

import {
  BapeSortableHeader,
  BapeSortableTable,
  BapeTableRank,
} from "@/components/bape/BapeSortableTable"
import { OlympicsStatsAthlete } from "@/components/bape/OlympicsStatsAthlete"
import { EntityTrigger } from "@/components/entity/EntityTrigger"
import { getOlympicCountry } from "@/lib/data/olympics/countries"
import { cn } from "@/lib/utils"

export type AllTimeLeaderboardAthlete = {
  id: number
  name: string
  firstName: string
  teams: string[]
  points: number
  gold: number
  silver: number
  bronze: number
  medals: number
}

const medals = [
  { key: "gold", label: "Gold", shortLabel: "G", color: "bg-[#f8c75c] text-neutral-950 ring-[#b47a00]/35" },
  { key: "silver", label: "Silver", shortLabel: "S", color: "bg-[#e5e7e9] text-neutral-950 ring-black/10 dark:bg-[#d8dde3]" },
  { key: "bronze", label: "Bronze", shortLabel: "B", color: "bg-[#9a5724] text-white ring-[#7a3f16]/40" },
] as const

const columns: ColumnDef<AllTimeLeaderboardAthlete>[] = [
  {
    id: "rank",
    header: "#",
    enableSorting: false,
    cell: ({ row }) => <BapeTableRank rank={row.index + 1} />,
  },
  {
    accessorKey: "name",
    header: ({ column }) => <BapeSortableHeader label="Athlete" column={column} align="left" />,
    cell: ({ row }) => <AthleteIdentity athlete={row.original} />,
  },
  {
    accessorKey: "points",
    header: ({ column }) => <BapeSortableHeader label="Points" shortLabel="Pts" column={column} />,
    cell: ({ row }) => (
      <div className="text-center text-base font-bold tabular-nums sm:text-lg">
        {row.original.points}
      </div>
    ),
  },
  ...medals.map(({ key, label, shortLabel, color }): ColumnDef<AllTimeLeaderboardAthlete> => ({
    accessorKey: key,
    header: ({ column }) => <BapeSortableHeader label={label} shortLabel={shortLabel} column={column} />,
    cell: ({ row }) => (
      <div className="flex justify-center">
        <span className={cn("grid size-6 place-items-center rounded-full text-xs font-bold tabular-nums ring-1 ring-inset sm:size-8 sm:text-sm", color)}>
          {row.original[key]}
        </span>
      </div>
    ),
  })),
]

export function AllTimeLeaderboardTable({ athletes }: { athletes: AllTimeLeaderboardAthlete[] }) {
  return (
    <BapeSortableTable
      label="All-time athlete medals"
      data={athletes}
      columns={columns}
      initialSort={[{ id: "points", desc: true }]}
      getRowKey={(athlete) => String(athlete.id)}
      isHighlighted={(athlete) => athlete === athletes[0]}
      columnWidths={{
        rank: "clamp(1.75rem, 6vw, 3.25rem)",
        points: "clamp(2.5rem, 8vw, 6rem)",
        gold: "clamp(1.75rem, 8vw, 6rem)",
        silver: "clamp(1.75rem, 8vw, 6rem)",
        bronze: "clamp(1.75rem, 8vw, 6rem)",
      }}
    />
  )
}

function AthleteIdentity({ athlete }: { athlete: AllTimeLeaderboardAthlete }) {
  return (
    <OlympicsStatsAthlete
      id={athlete.id}
      itemType="flags"
      items={athlete.teams.map((team) => {
        const name = getOlympicCountry(team)?.name ?? team
        return (
          <EntityTrigger
            key={team}
            type="country"
            id={team}
            aria-label={`View ${name} profile`}
            title={name}
            className="grid size-5 place-items-center rounded-sm text-xs leading-none hover:bg-transparent sm:text-sm"
          >
            {team}
          </EntityTrigger>
        )
      })}
    />
  )
}
