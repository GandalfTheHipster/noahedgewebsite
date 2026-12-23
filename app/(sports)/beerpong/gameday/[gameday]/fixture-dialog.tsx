"use client"

import { X } from "lucide-react"
import { Dialog } from "radix-ui"
import type { ReactNode } from "react"

type FixtureDialogProps = {
  title: string
  description: ReactNode
  card: ReactNode
  children: ReactNode
}

export function FixtureDialog({ title, description, card, children }: FixtureDialogProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="block w-full cursor-pointer overflow-hidden rounded-2xl border bg-card text-left text-card-foreground shadow-sm transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {card}
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/55" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 max-h-[86dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-2xl border bg-card text-card-foreground shadow-2xl focus:outline-none">
          <header className="relative border-b bg-muted/30 py-4 pl-4 pr-14 sm:pl-6">
            <Dialog.Title className="text-xl font-bold tracking-tight">{title}</Dialog.Title>
            <Dialog.Description className="mt-1 text-sm text-muted-foreground">{description}</Dialog.Description>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close game details"
                className="absolute right-3 top-3 grid size-10 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </Dialog.Close>
          </header>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
