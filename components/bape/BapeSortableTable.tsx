"use client"

import { Suspense, useState } from "react"
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "@/lib/utils"

type BapeSortableTableProps<T> = {
  label: string
  data: T[]
  columns: ColumnDef<T>[]
  initialSort?: SortingState
  getRowKey: (row: T) => string
  isHighlighted?: (row: T, index: number) => boolean
  columnWidths?: Record<string, string>
}

export function BapeSortableTable<T>(props: BapeSortableTableProps<T>) {
  // TanStack Table reads Date.now() while rendering in development.
  return (
    <Suspense fallback={null}>
      <SortableTable {...props} />
    </Suspense>
  )
}

function SortableTable<T>({
  label,
  data,
  columns,
  initialSort = [],
  getRowKey,
  isHighlighted,
  columnWidths,
}: BapeSortableTableProps<T>) {
  const [sorting, setSorting] = useState<SortingState>(initialSort)
  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
    <div className="overflow-hidden rounded-xl border bg-card">
      <Table aria-label={label} className={cn(columnWidths && "table-fixed")}>
        <TableHeader className="bg-muted/40">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="hover:bg-transparent">
              {headerGroup.headers.map((header) => {
                const sorted = header.column.getIsSorted()
                return (
                  <TableHead
                    key={header.id}
                    scope="col"
                    aria-sort={sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : undefined}
                    style={{ width: columnWidths?.[header.column.id] }}
                    className="h-10 px-0 text-center text-xs font-semibold text-muted-foreground"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map((row, index) => (
            <TableRow
              key={getRowKey(row.original)}
              className={cn(
                "hover:bg-muted/25",
                isHighlighted?.(row.original, index) && "bg-[#f8c75c]/[0.08]",
              )}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell
                  key={cell.id}
                  className="px-0 py-2 text-sm sm:py-2.5"
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export function BapeSortableHeader({
  label,
  column,
  shortLabel,
  align,
}: {
  label: string
  shortLabel?: string
  column: {
    getIsSorted: () => false | "asc" | "desc"
    toggleSorting: (desc?: boolean) => void
  }
  align?: "left"
}) {
  const sorted = column.getIsSorted()
  const Icon =
    sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ChevronsUpDown

  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "inline-flex h-10 w-full items-center justify-center gap-0.5 text-xs font-semibold text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:gap-1",
        align === "left" && "justify-start",
        sorted && "text-foreground",
      )}
      onClick={() => column.toggleSorting(sorted ? sorted === "asc" : align !== "left")}
    >
      {shortLabel && <span className="md:hidden">{shortLabel}</span>}
      <span className={cn(shortLabel && "hidden md:inline")}>{label}</span>
      <Icon aria-hidden="true" className={cn("size-3 shrink-0", !sorted && "opacity-60")} />
    </button>
  )
}

export function BapeTableRank({ rank }: { rank: number }) {
  return (
    <div className="text-center text-xs font-semibold tabular-nums text-muted-foreground sm:text-sm">
      <span className={cn(
        "inline-grid size-6 place-items-center rounded-full sm:size-7",
        rank === 1 && "border border-[#b47a00]/35 bg-[#f8c75c]/25 text-[#7a5100] dark:text-[#f8c75c]",
        rank === 2 && "border border-slate-400/30 bg-slate-300/30 text-slate-700 dark:text-slate-200",
        rank === 3 && "border border-[#8a4f18]/30 bg-[#9a5724]/15 text-[#8a3f0f] dark:text-[#dfb582]",
      )}>
        {rank}
      </span>
    </div>
  )
}
