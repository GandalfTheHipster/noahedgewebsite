import Image, { type ImageProps } from "next/image"

export default function DirectImage({ alt, ...props }: Omit<ImageProps, "unoptimized">) {
  return <Image {...props} alt={alt} unoptimized />
}
