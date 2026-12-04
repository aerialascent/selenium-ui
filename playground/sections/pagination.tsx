import { useState } from "react"
import {
  getPaginationRange,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "selenium-ui"
import { Example } from "../ui"

const TOTAL = 20

export function PaginationSection() {
  const [page, setPage] = useState(1)
  const go = (next: number) => (event: React.MouseEvent) => {
    event.preventDefault()
    setPage(Math.min(TOTAL, Math.max(1, next)))
  }

  return (
    <Example>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#pagination" disabled={page === 1} onClick={go(page - 1)} />
          </PaginationItem>
          {getPaginationRange(page, TOTAL).map((item, slot) => (
            // Keyed by slot: the range keeps a constant length, so the same links stay mounted and the
            // active highlight cross-fades from one to the next instead of popping in on a new element.
            <PaginationItem key={slot}>
              {typeof item === "number" ? (
                <PaginationLink href="#pagination" isActive={item === page} onClick={go(item)}>
                  {item}
                </PaginationLink>
              ) : (
                <PaginationEllipsis />
              )}
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext href="#pagination" disabled={page === TOTAL} onClick={go(page + 1)} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </Example>
  )
}
