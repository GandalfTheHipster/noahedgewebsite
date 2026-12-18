"use client"

import type { ColumnDef } from "@tanstack/react-table"

import {
  BapeSortableHeader,
  BapeSortableTable,
  BapeTableRank,
} from "@/components/bape/BapeSortableTable"
import { OlympicsMedalCount, olympicsMedals } from "@/components/bape/OlympicsMedalCount"
import { EntityTrigger } from "@/components/entity/EntityTrigger"
import type { OlympicTeamRanking } from "@/lib/data/olympics/team-rankings"

const columns: ColumnDef<OlympicTeamRanking>[] = [
  {
    id: "rank",
    header: "#",
    enableSorting: false,
    cell: ({ row }) => <BapeTableRank rank={row.index + 1} />,
  },
  {
    accessorKey: "name",
    header: ({ column }) => <BapeSortableHeader label="Team" column={column} align="left" />,
    cell: ({ row }) => {
      const { name, flag } = row.original
      return flag ? (
        <EntityTrigger type="country" id={name} className="text-left font-medium">
          <span aria-hidden="true" className="mr-1.5">{flag}</span>{name}
        </EntityTrigger>
      ) : <span className="font-medium">{name}</span>
    },
  },
  {
    accessorKey: "averageIndex",
    header: ({ column }) => <BapeSortableHeader label="Index" column={column} />,
    cell: ({ row }) => (
      <div className="text-center text-base font-bold tabular-nums sm:text-lg">
        {row.original.averageIndex.toFixed(1)}
      </div>
    ),
  },
  ...olympicsMedals.map(({ key, label, shortLabel, color }): ColumnDef<OlympicTeamRanking> => ({
    accessorKey: key,
    header: ({ column }) => <BapeSortableHeader label={label} shortLabel={shortLabel} column={column} />,
    cell: ({ row }) => <OlympicsMedalCount value={row.original[key]} color={color} />,
  })),
]

export function OlympicsTeamRankingsTable({ teams }: { teams: OlympicTeamRanking[] }) {
  return (
    <BapeSortableTable
      label="All-time team rankings"
      data={teams}
      columns={columns}
      initialSort={[{ id: "averageIndex", desc: true }]}
      getRowKey={(team) => team.name}
      isHighlighted={(team) => team === teams[0]}
      columnWidths={{
        rank: "clamp(1.75rem, 6vw, 3.25rem)",
        averageIndex: "clamp(3rem, 8vw, 6rem)",
        gold: "clamp(1.75rem, 8vw, 6rem)",
        silver: "clamp(1.75rem, 8vw, 6rem)",
        bronze: "clamp(1.75rem, 8vw, 6rem)",
      }}
    />
  )
}
