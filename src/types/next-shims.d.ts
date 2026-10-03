declare module "next/link" {
  import type { AnchorHTMLAttributes, ReactNode } from "react"
  import type { ForwardRefExoticComponent, RefAttributes } from "react"

  type NextLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
    children?: ReactNode
    replace?: boolean
    prefetch?: boolean
    scroll?: boolean
  }

  const Link: ForwardRefExoticComponent<
    NextLinkProps & RefAttributes<HTMLAnchorElement>
  >
  export default Link
}

declare module "next/image" {
  import type {
    ImgHTMLAttributes,
    ForwardRefExoticComponent,
    RefAttributes,
    ReactEventHandler,
  } from "react"

  export type ImageProps = ImgHTMLAttributes<HTMLImageElement> & {
    src: string
    alt: string
    width?: number | string
    height?: number | string
    fill?: boolean
    unoptimized?: boolean
    priority?: boolean
    quality?: number
    placeholder?: "blur" | "empty"
    blurDataURL?: string
    onLoadingComplete?: ReactEventHandler<HTMLImageElement>
  }

  const Image: ForwardRefExoticComponent<
    ImageProps & RefAttributes<HTMLImageElement>
  >
  export default Image
}
