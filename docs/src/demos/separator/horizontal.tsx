import { Separator } from "selenium-ui"

export default function SeparatorHorizontal() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3 text-[15px]">
      <span>Account</span>
      <Separator />
      <span>Billing</span>
      <Separator />
      <span>Notifications</span>
    </div>
  )
}
