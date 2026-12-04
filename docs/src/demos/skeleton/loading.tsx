import { useEffect, useState } from "react"
import { Avatar, AvatarFallback, Button, Skeleton } from "selenium-ui"

export default function SkeletonLoading() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!loading) return
    const timer = setTimeout(() => setLoading(false), 1800)
    return () => clearTimeout(timer)
  }, [loading])

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-4">
      <div className="flex w-full items-center gap-3" aria-busy={loading}>
        {loading ? (
          <Skeleton width="40px" height="40px" className="rounded-full" />
        ) : (
          <Avatar>
            <AvatarFallback>AL</AvatarFallback>
          </Avatar>
        )}
        {loading ? (
          <Skeleton height="16px" width="160px" />
        ) : (
          <span className="text-[15px]">Ada Lovelace</span>
        )}
      </div>
      <Button onClick={() => setLoading(true)} disabled={loading}>
        Reload
      </Button>
    </div>
  )
}
