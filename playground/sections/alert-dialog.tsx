import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from "selenium-ui"
import { Example } from "../ui"

export function AlertDialogSection() {
  return (
    <Example>
      <AlertDialog>
        <AlertDialogTrigger render={<Button color="danger" />}>Delete account</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This permanently deletes your account and removes your data from our servers. Clicking outside will not dismiss
            this dialog.
          </AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel render={<Button transparent />}>Cancel</AlertDialogCancel>
            <AlertDialogAction render={<Button primary />}>Yes, delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Example>
  )
}
