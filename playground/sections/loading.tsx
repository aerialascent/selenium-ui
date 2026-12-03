import { Button, Skeleton, Spinner } from "selenium-ui"
import { Example } from "../ui"

export function LoadingSection() {
  return (
    <>
      <Example label="spinner">
        <Spinner />
        <Spinner size={40} />
        <Button aria-label="Loading" disabled>
          <Spinner size={18} />
          Download
        </Button>
      </Example>
      <Example label="skeleton">
        <Skeleton width="38px" height="38px" />
        <Skeleton width="220px" height="38px" />
        <Skeleton width="120px" height="38px" />
        <Skeleton width="220px" height="18px" />
      </Example>
    </>
  )
}
