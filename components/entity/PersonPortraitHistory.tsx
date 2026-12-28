"use client"

import DirectImage from "@/components/ui/DirectImage"
import { History, X } from "lucide-react"
import { Dialog } from "radix-ui"

import { getBapeMediaSource } from "@/lib/bape-media"
import { getBapeProfileAvatar, type BapeProfile, type BapePortrait } from "@/lib/data/BapeProfiles"

function PortraitDate({ value }: { value?: string | null }) {
  if (!value) return <>Not recorded</>
  if (/^\d{4}$/.test(value)) return <time dateTime={value}>{value}</time>
  const date = new Date(`${value}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return <>Not recorded</>
  return (
    <time dateTime={value}>
      {new Intl.DateTimeFormat("en-AU", {
        day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
      }).format(date)}
    </time>
  )
}

function PortraitCard({ portrait, current, name }: {
  portrait: BapePortrait
  current?: boolean
  name: string
}) {
  const label = `${current ? "Current" : "Previous"} portrait of ${name}`

  return (
    <li className="flex min-w-0 gap-3 rounded-xl border bg-muted/10 p-3">
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button type="button" aria-label={`Enlarge ${current ? "current" : "previous"} portrait of ${name}`} className="relative size-24 shrink-0 overflow-hidden rounded-lg bg-muted/30 transition hover:brightness-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-28">
            <DirectImage src={getBapeMediaSource(portrait.imageUrl, "thumb")} alt="" fill className="origin-top scale-110 object-cover" />
          </button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/90" />
          <Dialog.Content aria-describedby={undefined} className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8">
            <Dialog.Title className="sr-only">{label}</Dialog.Title>
            <Dialog.Close asChild>
              <button type="button" aria-label="Close portrait preview" className="absolute right-4 top-4 z-10 rounded-full border border-white/15 bg-black/40 p-3 text-white hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <X aria-hidden="true" className="size-5" />
              </button>
            </Dialog.Close>
            <div className="relative h-[82dvh] w-full max-w-4xl">
              <DirectImage src={getBapeMediaSource(portrait.imageUrl, "large")} alt={label} fill loading="eager" className="object-contain" />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <div className="min-w-0 py-0.5">
        <h3 className="text-sm font-semibold">{current ? "Current" : "Previous"}</h3>
        <dl className="mt-2 space-y-1 text-xs">
          <div><dt className="inline text-muted-foreground">Added </dt><dd className="inline"><PortraitDate value={portrait.addedOn} /></dd></div>
        </dl>
      </div>
    </li>
  )
}

export function PersonPortraitHistory({ profile }: { profile: BapeProfile }) {
  const name = `${profile.firstName} ${profile.lastName}`
  const history = profile.portraitHistory ?? []
  const current = {
    imageUrl: getBapeProfileAvatar(profile),
    addedOn: profile.avatarAddedOn,
    isAiGenerated: profile.avatarIsAiGenerated,
  }

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button type="button" aria-label={`View portrait history for ${name}`} title="View portrait history" className="group relative shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
          <span className="relative block size-20 overflow-hidden rounded-xl border">
            <DirectImage src={getBapeMediaSource(current.imageUrl, "thumb")} alt={name} fill className="origin-top scale-110 object-cover transition group-hover:brightness-90" />
          </span>
          <span className="absolute -bottom-1 -right-1 rounded-full border bg-background p-1"><History aria-hidden="true" className="size-3" /></span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/60" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[60] max-h-[86dvh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border bg-background p-4 shadow-2xl focus:outline-none sm:p-5">
          <Dialog.Title className="pr-10 text-lg font-bold">Portrait history</Dialog.Title>
          <Dialog.Close asChild>
            <button type="button" aria-label="Close portrait history" className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><X aria-hidden="true" className="size-5" /></button>
          </Dialog.Close>
          <ol className="mt-4 grid gap-2 sm:grid-cols-2">
            <PortraitCard portrait={current} current name={name} />
            {history.map((portrait, index) => <PortraitCard key={`${portrait.imageUrl}-${index}`} portrait={portrait} name={name} />)}
          </ol>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
