"use client"

import { Dialog } from "radix-ui"
import { useEffect, useRef, useState } from "react"

export function TeamPasscodeDialog({ teamName, pending, error, onSubmit, onClose, restoreFocus }: {
  teamName: string
  pending: boolean
  error: string
  onSubmit: (passcode: string) => void
  onClose: () => void
  restoreFocus: () => void
}) {
  const [passcode, setPasscode] = useState("")
  const passcodeInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (error && !pending) passcodeInput.current?.focus()
  }, [error, pending])

  return (
    <Dialog.Root open onOpenChange={(open) => { if (!open && !pending) onClose() }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/60" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-[61] max-h-[92dvh] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border bg-card p-5 text-card-foreground shadow-2xl focus:outline-none sm:p-6"
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            restoreFocus()
          }}
        >
          <Dialog.Title className="text-lg font-bold tracking-tight">{teamName} scoring</Dialog.Title>
          <Dialog.Description className="mt-1 text-sm text-muted-foreground">
            Enter your team’s six-digit passcode.
          </Dialog.Description>
          <form
            className="mt-4 grid gap-3"
            onSubmit={(event) => {
              event.preventDefault()
              if (pending || passcode.length !== 6) return
              onSubmit(passcode)
              setPasscode("")
            }}
          >
            <label className="grid gap-1.5 text-sm font-medium">
              Team passcode
              <input
                ref={passcodeInput}
                type="password"
                inputMode="numeric"
                autoComplete="off"
                required
                pattern="[0-9]{6}"
                maxLength={6}
                readOnly={pending}
                aria-invalid={!!error}
                value={passcode}
                onChange={(event) => setPasscode(event.target.value.replace(/[^0-9]/g, ""))}
                className="min-h-12 w-full rounded-xl border bg-background px-3 text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
              />
            </label>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <div className="flex justify-end gap-2">
              <Dialog.Close disabled={pending} className="min-h-11 rounded-lg px-3 text-sm font-medium hover:bg-muted disabled:opacity-50">
                Cancel
              </Dialog.Close>
              <button
                type="submit"
                disabled={pending || passcode.length !== 6}
                className="min-h-11 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
              >
                {pending ? "Checking…" : "Unlock scoring"}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
