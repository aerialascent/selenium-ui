import { Toggle } from "selenium-ui"

export default function ToggleCustomContent() {
  return (
    <div className="w-full max-w-sm">
      <Toggle defaultChecked>
        <h4>Auto-save</h4>
        <p>
          Saves every <strong>30 seconds</strong>.
        </p>
      </Toggle>
    </div>
  )
}
