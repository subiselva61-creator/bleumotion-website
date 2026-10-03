import {
  forwardRef,
  type ImgHTMLAttributes,
  type ReactEventHandler,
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

/**
 * Vite-compatible shim for `next/image` used by Launch UI Screenshot.
 */
const Image = forwardRef<HTMLImageElement, ImageProps>(
  (
    {
      src,
      alt,
      width,
      height,
      className,
      loading,
      priority,
      fill,
      style,
      unoptimized: _unoptimized,
      quality: _quality,
      placeholder: _placeholder,
      blurDataURL: _blur,
      onLoadingComplete,
      ...rest
    },
    ref
  ) => {
    return (
      <img
        ref={ref}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : loading}
        className={className}
        style={
          fill
            ? { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", ...style }
            : style
        }
        onLoad={onLoadingComplete}
        {...rest}
      />
    )
  }
)

Image.displayName = "Image"

export default Image
