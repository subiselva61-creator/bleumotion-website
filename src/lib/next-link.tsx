import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from "react"
import { Link as RouterLink } from "react-router-dom"

type NextLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
> & {
  href: string
  children?: ReactNode
  replace?: boolean
  prefetch?: boolean
  scroll?: boolean
}

/**
 * Vite-compatible shim for `next/link` used by Launch UI components.
 */
const Link = forwardRef<HTMLAnchorElement, NextLinkProps>(
  (
    {
      href,
      children,
      replace,
      className,
      prefetch: _prefetch,
      scroll: _scroll,
      ...rest
    },
    ref
  ) => {
    const external =
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:")

    if (external) {
      return (
        <a ref={ref} href={href} className={className} {...rest}>
          {children}
        </a>
      )
    }

    return (
      <RouterLink
        ref={ref}
        to={href}
        replace={replace}
        className={className}
        {...rest}
      >
        {children}
      </RouterLink>
    )
  }
)

Link.displayName = "Link"

export default Link
