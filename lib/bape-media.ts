import publishedIds from "./data/bape-media.json"

const driveImageUrl = /^https:\/\/lh3\.googleusercontent\.com\/d\/([\w-]+)$/
const publishedImages = new Set<string>(publishedIds)

export function getBapeMediaSource(source: string, variant: "thumb" | "large") {
  const id = driveImageUrl.exec(source)?.[1]
  return id && publishedImages.has(id) ? `/bape-media/${id}-${variant}.webp` : source
}
