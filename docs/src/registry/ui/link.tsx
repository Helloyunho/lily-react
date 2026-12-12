import { cn } from '@/registry/lib/utils'

// anything with a scheme or a protocol-relative prefix leaves the site
const externalPattern = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i

// `.link` is the animated underline from the lily base stylesheet
export function Link ({ className, href, target, rel, external, ...props }: React.ComponentProps<'a'> & {
  /** Force external-link handling; by default it is inferred from `href`. */
  external?: boolean
}) {
  const isExternal = external ?? externalPattern.test(href ?? '')
  return (
    <a
      data-slot='link'
      href={href}
      target={target ?? (isExternal ? '_blank' : undefined)}
      rel={rel ?? (isExternal ? 'noopener noreferrer' : undefined)}
      className={cn('link font-medium', className)}
      {...props}
    />
  )
}
