import { useEffect, useState } from "react"
import { Progress, Text } from "selenium-ui"

export default function ProgressAnimated() {
  const [value, setValue] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setValue((current) => (current >= 100 ? 0 : current + 10)), 600)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <Progress value={value} label="Installing" />
      <Text>{value}%</Text>
    </div>
  )
}
