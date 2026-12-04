import { Button, useToast } from "selenium-ui"

export default function ToastPromise() {
  const toast = useToast()

  const save = () =>
    toast.promise(new Promise<string>((resolve) => setTimeout(() => resolve("Report.pdf"), 1500)), {
      loading: "Uploading…",
      success: (file) => `Uploaded ${file}`,
      error: "Upload failed",
    })

  return <Button onClick={save}>Upload file</Button>
}
