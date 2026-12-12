import { createContext, useContext, useMemo, useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, EllipsisIcon } from 'lucide-react'
import { cn } from '@/registry/lib/utils'

export type PaginationPage = { type: 'page', value: number } | { type: 'ellipsis' }

type PaginationState = {
  page: number
  totalPages: number
  pages: PaginationPage[]
  setPage: (page: number) => void
}

const PaginationContext = createContext<PaginationState | null>(null)

const usePagination = () => {
  const context = useContext(PaginationContext)
  if (!context) throw new Error('Pagination components must be used within <Pagination>')
  return context
}

// first and last page always shown, current page +/- siblingCount, ellipsis for the gaps
function getPages (page: number, totalPages: number, siblingCount: number): PaginationPage[] {
  const visible = new Set<number>([1, totalPages])
  for (let value = page - siblingCount; value <= page + siblingCount; value++) {
    if (value >= 1 && value <= totalPages) visible.add(value)
  }
  const sorted = [...visible].sort((a, b) => a - b)
  const pages: PaginationPage[] = []
  sorted.forEach((value, index) => {
    const previous = sorted[index - 1]
    if (previous !== undefined && value - previous > 1) pages.push({ type: 'ellipsis' })
    pages.push({ type: 'page', value })
  })
  return pages
}

export function Pagination ({ className, count = 0, perPage = 10, page: pageProp, defaultPage = 1, onPageChange, siblingCount = 1, children, ...props }: Omit<React.ComponentProps<'nav'>, 'children'> & {
  count?: number
  perPage?: number
  page?: number
  defaultPage?: number
  onPageChange?: (page: number) => void
  siblingCount?: number
  children?: React.ReactNode | ((state: PaginationState) => React.ReactNode)
}) {
  const [internalPage, setInternalPage] = useState(defaultPage)
  const page = pageProp ?? internalPage
  const totalPages = Math.max(1, Math.ceil(count / perPage))
  const pages = useMemo(() => getPages(page, totalPages, siblingCount), [page, totalPages, siblingCount])
  const setPage = (next: number) => {
    const clamped = Math.min(Math.max(next, 1), totalPages)
    setInternalPage(clamped)
    onPageChange?.(clamped)
  }
  const state = { page, totalPages, pages, setPage }

  return (
    <PaginationContext.Provider value={state}>
      <nav
        aria-label='pagination'
        data-slot='pagination'
        className={cn('lily-pagination-1 mx-auto flex w-full justify-center', className)}
        {...props}
      >
        {typeof children === 'function' ? children(state) : children}
      </nav>
    </PaginationContext.Provider>
  )
}

export function PaginationContent ({ className, ...props }: React.ComponentProps<'ul'>) {
  return <ul data-slot='pagination-content' className={cn('lily-pagination-content-1 flex items-center gap-1', className)} {...props} />
}

export function PaginationItem ({ ...props }: React.ComponentProps<'li'>) {
  return <li data-slot='pagination-item' {...props} />
}

export function PaginationLink ({ className, page, children, ...props }: React.ComponentProps<'button'> & { page: number }) {
  const { page: current, setPage } = usePagination()
  const isActive = page === current
  return (
    <button
      type='button'
      aria-current={isActive ? 'page' : undefined}
      data-slot='pagination-link'
      data-active={isActive}
      onClick={() => setPage(page)}
      className={cn(
        'lily-pagination-link-1 inline-flex size-10 cursor-pointer items-center justify-center rounded-2xl text-sm tracking-[-0.39px] transition-colors duration-150 outline-none',
        isActive
          ? 'lily-pagination-link-2 bg-(--text)/8 font-medium text-(--text)'
          : 'lily-pagination-link-3 text-(--text)/72 hover:bg-(--text)/8 hover:text-(--text)',
        className
      )}
      {...props}
    >
      {children ?? page}
    </button>
  )
}

export function PaginationPrevButton ({ className, children, ...props }: React.ComponentProps<'button'>) {
  const { page, setPage } = usePagination()
  return (
    <button
      type='button'
      aria-label='Go to previous page'
      data-slot='pagination-prev'
      disabled={page <= 1}
      onClick={() => setPage(page - 1)}
      className={cn(
        'lily-pagination-prev-button-1 inline-flex h-10 cursor-pointer items-center gap-1 rounded-2xl px-3 text-sm tracking-[-0.39px] text-(--text)/72 transition-colors duration-150 outline-none hover:bg-(--text)/8 hover:text-(--text) disabled:pointer-events-none disabled:opacity-40',
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <ChevronLeftIcon className='lily-pagination-prev-button-2 size-4' aria-hidden='true' />
          <span className='lily-pagination-prev-button-3 hidden sm:block'>Previous</span>
        </>
      )}
    </button>
  )
}

export function PaginationNextButton ({ className, children, ...props }: React.ComponentProps<'button'>) {
  const { page, totalPages, setPage } = usePagination()
  return (
    <button
      type='button'
      aria-label='Go to next page'
      data-slot='pagination-next'
      disabled={page >= totalPages}
      onClick={() => setPage(page + 1)}
      className={cn(
        'lily-pagination-next-button-1 inline-flex h-10 cursor-pointer items-center gap-1 rounded-2xl px-3 text-sm tracking-[-0.39px] text-(--text)/72 transition-colors duration-150 outline-none hover:bg-(--text)/8 hover:text-(--text) disabled:pointer-events-none disabled:opacity-40',
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <span className='lily-pagination-next-button-2 hidden sm:block'>Next</span>
          <ChevronRightIcon className='lily-pagination-next-button-3 size-4' aria-hidden='true' />
        </>
      )}
    </button>
  )
}

export function PaginationEllipsis ({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span aria-hidden='true' data-slot='pagination-ellipsis' className={cn('lily-pagination-ellipsis-1 flex size-10 items-center justify-center text-(--text)/40', className)} {...props}>
      <EllipsisIcon className='lily-pagination-ellipsis-2 size-4' aria-hidden='true' />
      <span className='lily-pagination-ellipsis-3 sr-only'>More pages</span>
    </span>
  )
}
