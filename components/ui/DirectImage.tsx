import Image, { type ImageProps } from "next/image"

export default function DirectImage({ alt, src, referrerPolicy, ...props }: Omit<ImageProps, "unoptimized">) {
  const isGoogleDriveImage = typeof src === "string" && src.startsWith("https://lh3.googleusercontent.com/d/")
  // Google returns 429 for these public images when the referrer is localhost.
  const developmentPolicy = process.env.NODE_ENV === "development" && isGoogleDriveImage ? "no-referrer" : undefined

  return <Image {...props} src={src} alt={alt} referrerPolicy={referrerPolicy ?? developmentPolicy} unoptimized />
}
