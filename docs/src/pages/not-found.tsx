import { Link } from "react-router"
import { Button } from "selenium-ui"

export function NotFound() {
  return (
    <div className="flex min-h-[60svh] flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-[14px] text-tertiary">404</p>
      <h1 className="sl-title">Page not found</h1>
      <p className="text-secondary">That page doesn’t exist, or it moved.</p>
      <Button primary render={<Link to="/docs" />} nativeButton={false}>
        Back to the docs
      </Button>
    </div>
  )
}
