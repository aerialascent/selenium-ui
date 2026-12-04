import { Spinner } from "selenium-ui"

export default function SpinnerSizes() {
  return (
    <>
      <Spinner size={16} />
      <Spinner size={24} />
      <Spinner size={40} />
      <Spinner size={64} />
    </>
  )
}
