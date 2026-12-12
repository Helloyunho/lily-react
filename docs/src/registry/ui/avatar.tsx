import { type ComponentProps, type ReactNode, useState } from 'react'
import { UserIcon } from 'lucide-react'
import { cn } from '@/registry/lib/utils'

export type AvatarSize = 'xs' | 'sm' | 'default' | 'lg' | 'xl'

export const avatarSizes: Record<AvatarSize, string> = {
  xs: 'size-5 text-[10px]',
  sm: 'size-7 text-xs',
  default: 'size-9 text-sm',
  lg: 'size-12 text-base',
  xl: 'size-16 text-xl'
}

// `...props` lands on the wrapper, so the handful of image attributes worth reaching for are
// named here instead. An avatar is the most repeated image on a page, which is exactly where
// `srcSet` and an eager first row matter.
export type AvatarProps = ComponentProps<'div'> & Pick<ComponentProps<'img'>, 'srcSet' | 'sizes' | 'loading' | 'crossOrigin' | 'referrerPolicy'> & {
  src?: string
  alt?: string
  size?: AvatarSize
  fallback?: ReactNode
}

export function Avatar ({ src, srcSet, sizes, alt = '', size = 'default', loading = 'lazy', crossOrigin, referrerPolicy, fallback, className, children, ...props }: AvatarProps) {
  // track the failing url rather than a boolean so a new `src` retries on its own
  const [failedSrc, setFailedSrc] = useState<string>()
  const showImage = !!src && failedSrc !== src

  return (
    <div data-slot='avatar' data-size={size} className={cn('group/avatar relative shrink-0 rounded-full', avatarSizes[size], className)} {...props}>
      <div className='size-full overflow-hidden rounded-full bg-(--text)/8'>
        {showImage
          ? (
              <img
                src={src}
                srcSet={srcSet}
                sizes={sizes}
                alt={alt}
                loading={loading}
                crossOrigin={crossOrigin}
                referrerPolicy={referrerPolicy}
                decoding='async'
                className='size-full object-cover'
                onError={() => setFailedSrc(src)}
              />
            )
          : typeof fallback === 'string'
            ? <div className='flex size-full items-center justify-center font-medium tracking-[-0.39px] text-(--text)/56 select-none'>{fallback}</div>
            : (
                <div className='flex size-full items-center justify-center text-(--text)/40'>
                  {fallback ?? <UserIcon className='size-[55%]' aria-hidden='true' />}
                </div>
              )}
      </div>
      {children}
    </div>
  )
}

export function AvatarBadge ({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      data-slot='avatar-badge'
      className={cn(
        // the badge is ~25% of the avatar, so the bounding-box corner already lands on the
        // circle at 45°; only lg/xl need a nudge back in. falls back to --bg outside a group
        'absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full ring-2 ring-[var(--avatar-ring,var(--bg))] select-none',
        'group-data-[size=xs]/avatar:size-1.5 group-data-[size=xs]/avatar:[&>svg]:hidden',
        'group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden',
        'group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2',
        'group-data-[size=lg]/avatar:right-px group-data-[size=lg]/avatar:bottom-px group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2.5',
        'group-data-[size=xl]/avatar:right-0.5 group-data-[size=xl]/avatar:bottom-0.5 group-data-[size=xl]/avatar:size-3.5 group-data-[size=xl]/avatar:[&>svg]:size-3',
        className
      )}
      {...props}
    />
  )
}

export type AvatarGroupSpacing = 'tight' | 'default' | 'loose'

const groupSpacings: Record<AvatarGroupSpacing, string> = {
  tight: '-space-x-3',
  default: '-space-x-2',
  loose: '-space-x-1'
}

export function AvatarGroup ({ spacing = 'default', className, ...props }: ComponentProps<'div'> & { spacing?: AvatarGroupSpacing }) {
  return (
    <div
      data-slot='avatar-group'
      className={cn(
        // the ring separates overlapping avatars, so it has to match whatever surface
        // they sit on — override with className='[--avatar-ring:var(--bg-elevated)]' inside cards
        'flex items-center [--avatar-ring:var(--bg)]',
        '*:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-(--avatar-ring)',
        '*:data-[slot=avatar-group-count]:ring-2 *:data-[slot=avatar-group-count]:ring-(--avatar-ring)',
        groupSpacings[spacing],
        className
      )}
      {...props}
    />
  )
}

export function AvatarGroupCount ({ size = 'default', className, ...props }: ComponentProps<'div'> & { size?: AvatarSize }) {
  return (
    <div
      data-slot='avatar-group-count'
      data-size={size}
      className={cn('relative flex shrink-0 items-center justify-center rounded-full bg-(--text)/8 font-medium tracking-[-0.39px] text-(--text)/56 select-none', avatarSizes[size], className)}
      {...props}
    />
  )
}
