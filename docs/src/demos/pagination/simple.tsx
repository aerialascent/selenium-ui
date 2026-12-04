import { Pagination, PaginationContent, PaginationItem, PaginationNext, PaginationPrevious } from "selenium-ui"

export default function PaginationSimple() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#">Newer</PaginationPrevious>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#">Older</PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
