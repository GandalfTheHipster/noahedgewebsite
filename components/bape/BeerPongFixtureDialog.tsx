"use client"

import { X } from "lucide-react"
import { Dialog } from "radix-ui"
import { createContext, useContext, useState, type ReactNode } from "react"

import { cn } from "@/lib/utils"

type FixtureDialogProps = {
  title: string
  description: ReactNode
  card: ReactNode
  children: ReactNode
  triggerClassName?: string
}

const ScoringLayoutContext = createContext<{
  fullScreen: boolean
  setFullScreen: (fullScreen: boolean) => void
  headerActions: HTMLDivElement | null
}>({ fullScreen: false, setFullScreen: () => {}, headerActions: null })

export function useScoringLayout() {
  return useContext(ScoringLayoutContext)
}

export function FixtureDialog({ title, description, card, children, triggerClassName }: FixtureDialogProps) {
  const [fullScreen, setFullScreen] = useState(false)
  const [headerActions, setHeaderActions] = useState<HTMLDivElement | null>(null)

  return (
    <Dialog.Root onOpenChange={(open) => { if (!open) setFullScreen(false) }}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className={cn("block w-full cursor-pointer overflow-hidden rounded-2xl border bg-card text-left text-card-foreground shadow-sm transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", triggerClassName)}
        >
          {card}
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/55" />
        <Dialog.Content
          className={`fixed z-50 flex flex-col bg-card text-card-foreground focus:outline-none ${fullScreen
            ? "inset-0 overflow-y-auto overscroll-contain"
            : "left-1/2 top-[50dvh] max-h-[92dvh] w-[calc(100%-1.25rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border shadow-2xl"}`}
          onEscapeKeyDown={(event) => {
            if (!fullScreen) return
            event.preventDefault()
            setFullScreen(false)
          }}
        >
          <header className={`sticky top-0 z-20 flex shrink-0 items-center justify-between gap-3 border-b bg-card px-4 sm:px-6 ${fullScreen ? "py-2 pt-[max(0.5rem,env(safe-area-inset-top))]" : "py-3"}`}>
            <div className="min-w-0">
              <Dialog.Title className="text-lg font-bold leading-tight tracking-tight">{title}</Dialog.Title>
              <Dialog.Description className="mt-0.5 text-sm text-muted-foreground">{description}</Dialog.Description>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <div ref={setHeaderActions} className="empty:hidden" />
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close game details"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-muted/50 text-muted-foreground transition hover:bg-muted hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </Dialog.Close>
            </div>
          </header>
          <ScoringLayoutContext.Provider value={{ fullScreen, setFullScreen, headerActions }}>
            <div className={fullScreen ? "flex flex-1 flex-col" : "min-h-0 overflow-y-auto overscroll-contain"}>
              {children}
            </div>
          </ScoringLayoutContext.Provider>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
