import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "selenium-ui"

export default function PaginationRingColor() {
  return (
    <Pagination>
      <PaginationContent>
        {[1, 2, 3].map((page) => (
          <PaginationItem key={page}>
            <PaginationLink href="#" ringColor="success" isActive={page === 1}>
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
      </PaginationContent>
    </Pagination>
  )
}
