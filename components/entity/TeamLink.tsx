import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

type TeamLinkProps = Omit<ComponentProps<"a">, "href"> & { code: string }

export function TeamLink({ code, className, ...props }: TeamLinkProps) {
  // Load the full document so Safari picks up the team favicon.
  return (
    <a
      {...props}
      href={`/bape/beerpong/teams/${code.toLowerCase()}`}
      className={cn(
        "text-left underline-offset-4 transition hover:underline focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className ?? "font-medium",
      )}
    />
  )
}
