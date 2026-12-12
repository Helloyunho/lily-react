import { cn } from '@/registry/lib/utils'

export function Top ({ className, title, description, eyebrow, accessory, children, ...props }: Omit<React.ComponentProps<'section'>, 'title'> & {
  title: string
  description?: string
  eyebrow?: string
  accessory?: React.ReactNode
}) {
  return (
    <section data-slot='top' className={cn('lily-top-root flex flex-col gap-4 p-4', className)} {...props}>
      <div className='flex items-start justify-between gap-4'>
        <div className='min-w-0 flex-1'>
          {eyebrow && <p className='lily-top-eyebrow mb-2 text-sm text-(--text)/56'>{eyebrow}</p>}
          <h2 className='lily-top-title text-2xl leading-snug font-semibold tracking-tight'>{title}</h2>
          {description && <p className='lily-top-description mt-2 text-base leading-relaxed text-(--text)/56'>{description}</p>}
        </div>
        {accessory}
      </div>
      {children}
    </section>
  )
}
