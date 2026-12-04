import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "selenium-ui"

const plans = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro" },
  { value: "team", label: "Team" },
]

export default function SelectDisabled() {
  return (
    <>
      <Select items={plans} defaultValue="free" disabled>
        <SelectTrigger aria-label="Disabled select" className="w-[220px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {plans.map((plan) => (
            <SelectItem key={plan.value} value={plan.value}>
              {plan.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select items={plans}>
        <SelectTrigger aria-label="Plan with a disabled item" className="w-[220px]">
          <SelectValue placeholder="Disabled item" />
        </SelectTrigger>
        <SelectContent>
          {plans.map((plan) => (
            <SelectItem key={plan.value} value={plan.value} disabled={plan.value === "team"}>
              {plan.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </>
  )
}
