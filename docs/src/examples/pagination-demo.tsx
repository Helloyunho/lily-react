import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNextButton, PaginationPrevButton } from '@/registry/ui/pagination'

export default function PaginationDemo () {
  return (
    <Pagination count={100} perPage={10} defaultPage={1}>
      {({ pages }) => (
        <PaginationContent>
          <PaginationItem><PaginationPrevButton /></PaginationItem>
          {pages.map((page, i) => (
            <PaginationItem key={page.type === 'page' ? page.value : `e${i}`}>
              {page.type === 'ellipsis' ? <PaginationEllipsis /> : <PaginationLink page={page.value} />}
            </PaginationItem>
          ))}
          <PaginationItem><PaginationNextButton /></PaginationItem>
        </PaginationContent>
      )}
    </Pagination>
  )
}
