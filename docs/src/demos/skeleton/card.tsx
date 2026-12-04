import { Card, Skeleton } from "selenium-ui"

export default function SkeletonCard() {
  return (
    <Card className="flex w-full max-w-xs flex-col gap-3 p-4">
      <Skeleton height="140px" />
      <Skeleton height="18px" width="60%" />
      <Skeleton height="14px" />
      <Skeleton height="14px" width="85%" />
    </Card>
  )
}
