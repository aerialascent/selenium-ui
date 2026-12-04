import { Skeleton } from "selenium-ui"

export default function SkeletonBasic() {
  return (
    <div className="flex w-full max-w-sm items-center gap-4">
      <Skeleton width="48px" height="48px" className="rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton height="16px" />
        <Skeleton height="16px" width="70%" />
      </div>
    </div>
  )
}
