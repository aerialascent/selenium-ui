import { Alert, AlertDescription, AlertTitle, IconDownload } from "selenium-ui"

export default function AlertIcon() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Alert color="primary" icon={<IconDownload />}>
        <AlertTitle>Update ready</AlertTitle>
        <AlertDescription>A custom icon replaces the default.</AlertDescription>
      </Alert>
      <Alert icon={false}>
        <AlertTitle>No icon</AlertTitle>
        <AlertDescription>Set the icon prop to false to hide it.</AlertDescription>
      </Alert>
    </div>
  )
}
