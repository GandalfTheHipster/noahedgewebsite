"use client"

import { useCallback, useRef, useState } from "react"
import DirectImage from "@/components/ui/DirectImage"
import { ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react"
import { Dialog } from "radix-ui"

import { getBapeMediaSource } from "@/lib/bape-media"
import type { OlympicImage } from "@/lib/data/olympics/olympics-template"
import { cn } from "@/lib/utils"

const PHOTO_BATCH_SIZE = 24

type PhotoGroup = { title: string; images: OlympicImage[] }

export function OlympicsPhotoDay({ title, photoGroups }: { title: string; photoGroups: PhotoGroup[] }) {
  const photoCount = photoGroups.reduce((count, group) => count + group.images.length, 0)

  return (
    <section className="space-y-2">
      <div className="flex flex-wrap items-baseline gap-x-3 border-b border-border pb-2">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{title}</h2>
        <span className="text-sm text-muted-foreground">{photoCount} photos</span>
      </div>
      <div className="grid">
        {photoGroups.map((group) => <OlympicsPhotoGroup key={group.title} {...group} />)}
      </div>
    </section>
  )
}

function OlympicsPhotoGroup({ title, images }: PhotoGroup) {
  const [isOpen, setIsOpen] = useState(false)
  const attachDetails = useCallback((element: HTMLDetailsElement | null) => {
    // The browser can open a disclosure before React attaches the toggle handler.
    if (element?.open) setIsOpen(true)
  }, [])

  return (
    <details
      ref={attachDetails}
      suppressHydrationWarning
      className="border-b border-border/60"
      onToggle={(event) => setIsOpen(event.currentTarget.open)}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-md px-2 py-3 transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:px-3 [&::-webkit-details-marker]:hidden">
        <span className="flex flex-wrap items-baseline gap-x-3">
          <span className="text-base font-medium">{title}</span>
          <span className="text-sm text-muted-foreground">{images.length} photos</span>
        </span>
        <ChevronDown aria-hidden="true" className={cn("size-4 shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-180")} />
      </summary>
      {isOpen && (
        <div className="px-2 pb-4 pt-2 sm:px-3">
          <OlympicsImageGallery images={images} title={title} showDirectLink paginated />
        </div>
      )}
    </details>
  )
}

export function OlympicsImageGallery({
  images,
  title,
  showDirectLink = false,
  paginated = false,
}: {
  images: OlympicImage[]
  title: string
  showDirectLink?: boolean
  paginated?: boolean
}) {
  const [visibleCount, setVisibleCount] = useState(PHOTO_BATCH_SIZE)
  const visibleImages = paginated ? images.slice(0, visibleCount) : images
  const remainingCount = images.length - visibleImages.length
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const activeImage = activeIndex === null ? null : images[activeIndex]
  const hasMultipleImages = images.length > 1

  function showPrevious() {
    setActiveIndex((currentIndex) => {
      if (currentIndex === null) return currentIndex
      return (currentIndex - 1 + images.length) % images.length
    })
  }

  function showNext() {
    setActiveIndex((currentIndex) => {
      if (currentIndex === null) return currentIndex
      return (currentIndex + 1) % images.length
    })
  }

  return (
    <Dialog.Root open={activeIndex !== null} onOpenChange={(open) => {
      if (!open) setActiveIndex(null)
    }}>
      <div className={paginated ? "grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4" : "columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3"}>
        {visibleImages.map((image, index) => (
          <button
            key={`${image.src}-${index}`}
            type="button"
            aria-haspopup="dialog"
            onClick={(event) => {
              triggerRef.current = event.currentTarget
              setActiveIndex(index)
            }}
            className="group block w-full break-inside-avoid overflow-hidden rounded-2xl border bg-card text-left transition hover:border-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40"
          >
            <div
              className={cn(
                "relative w-full overflow-hidden",
                paginated ? "aspect-[4/3]" : getThumbnailRatio(image.orientation, index),
              )}
            >
              <DirectImage
                src={getBapeMediaSource(image.src, "thumb")}
                alt={image.caption ?? `${title} image ${index + 1}`}
                fill
                sizes={paginated ? "(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
                className="object-cover"
                priority={!paginated && index === 0}
              />
              <div className={paginated ? "absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/80 to-transparent" : "absolute inset-0 bg-black/40"} />
              <div className="absolute inset-x-3 bottom-3">
                <p className="line-clamp-2 text-sm font-semibold leading-snug text-white">
                  {image.caption ?? `Image ${index + 1}`}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {remainingCount > 0 && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <p aria-live="polite" className="text-sm text-muted-foreground">
            Showing {visibleImages.length} of {images.length} photos
          </p>
          <button
            type="button"
            className="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
            onClick={() => setVisibleCount((count) => count + PHOTO_BATCH_SIZE)}
          >
            Show {Math.min(PHOTO_BATCH_SIZE, remainingCount)} more
          </button>
        </div>
      )}

      <Dialog.Portal>
        {activeImage && activeIndex !== null && (
          <Dialog.Content
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 sm:p-6"
            aria-describedby={undefined}
            onCloseAutoFocus={(event) => {
              event.preventDefault()
              triggerRef.current?.focus({ preventScroll: true })
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault()
                if (event.key === "ArrowLeft") showPrevious()
                else showNext()
              }
            }}
          >
            <Dialog.Title className="sr-only">{title} image preview</Dialog.Title>
            <Dialog.Close
              type="button"
              className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full border border-white/15 bg-black/40 text-white transition hover:bg-black/60 sm:right-5 sm:top-5"
              aria-label="Close image preview"
            >
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>

            {hasMultipleImages ? (
              <button
                type="button"
              className="absolute left-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/40 text-white transition hover:bg-black/60 sm:left-5"
                onClick={showPrevious}
                aria-label="Previous image"
              >
                <ChevronLeft className="size-6" aria-hidden="true" />
              </button>
            ) : null}

            <div className="flex h-full w-full max-w-6xl flex-col items-center justify-center gap-4">
              <div className="relative h-[72vh] w-full overflow-hidden rounded-2xl bg-black sm:h-[78vh]">
                <DirectImage
                  src={getBapeMediaSource(activeImage.src, "large")}
                  alt={activeImage.caption ?? `${title} image ${activeIndex + 1}`}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              </div>

              <div className="w-full max-w-3xl text-center text-white">
                <p className="text-sm font-semibold text-white/95 sm:text-base">
                  {activeImage.caption ?? `Image ${activeIndex + 1}`}
                </p>
                {showDirectLink && (
                  <a
                    href={activeImage.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm underline underline-offset-4"
                  >
                    Open direct image
                  </a>
                )}
                {hasMultipleImages ? (
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-white/45">
                    {activeIndex + 1} / {images.length}
                  </p>
                ) : null}
              </div>
            </div>

            {hasMultipleImages ? (
              <button
                type="button"
              className="absolute right-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/40 text-white transition hover:bg-black/60 sm:right-5"
                onClick={showNext}
                aria-label="Next image"
              >
                <ChevronRight className="size-6" aria-hidden="true" />
              </button>
            ) : null}
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function getThumbnailRatio(
  orientation: OlympicImage["orientation"],
  index: number,
) {
  if (orientation === "portrait") return "aspect-[3/4]"
  if (orientation === "square") return "aspect-square"
  if (orientation === "landscape") return "aspect-[4/3]"

  return index % 5 === 1 || index % 5 === 4
    ? "aspect-[3/4]"
    : "aspect-[4/3]"
}
