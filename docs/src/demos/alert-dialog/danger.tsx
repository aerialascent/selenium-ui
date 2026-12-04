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

export default function AlertDialogDanger() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button color="danger" />}>Remove project</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Remove this project?</AlertDialogTitle>
        <AlertDialogDescription>All deployments and settings will be deleted.</AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogCancel render={<Button transparent />}>Cancel</AlertDialogCancel>
          <AlertDialogAction render={<Button primary color="danger" />}>Remove</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
