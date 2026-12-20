import type { ComponentProps } from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"

type TeamLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { code: string }

export function TeamLink({ code, className, ...props }: TeamLinkProps) {
  return (
    <Link
      {...props}
      href={`/bape/beerpong/teams/${code.toLowerCase()}`}
      className={cn(
        "text-left underline-offset-4 transition hover:underline focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className ?? "font-medium",
      )}
    />
  )
}
