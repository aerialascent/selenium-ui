import { Separator } from "selenium-ui"

export default function SeparatorBasic() {
  return (
    <div className="w-full max-w-sm">
      <h4 className="sl-heading">selenium-ui</h4>
      <p className="sl-body">Soft, glassy React components.</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4 text-[15px]">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Source</span>
        <Separator orientation="vertical" />
        <span>Changelog</span>
      </div>
    </div>
  )
}
