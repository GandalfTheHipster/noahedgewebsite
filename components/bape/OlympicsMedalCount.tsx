import { cn } from "@/lib/utils"

export const olympicsMedals = [
  { key: "gold", label: "Gold", shortLabel: "G", color: "bg-[#f8c75c] text-neutral-950 ring-[#b47a00]/35" },
  { key: "silver", label: "Silver", shortLabel: "S", color: "bg-[#e5e7e9] text-neutral-950 ring-black/10 dark:bg-[#d8dde3]" },
  { key: "bronze", label: "Bronze", shortLabel: "B", color: "bg-[#9a5724] text-white ring-[#7a3f16]/40" },
] as const

export function OlympicsMedalCount({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex justify-center">
      <span className={cn("grid size-6 place-items-center rounded-full text-xs font-bold tabular-nums ring-1 ring-inset sm:size-8 sm:text-sm", color)}>
        {value}
      </span>
    </div>
  )
}
