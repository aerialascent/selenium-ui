import { Tabs, TabsList, TabsPanel, TabsTab } from "selenium-ui"

export default function TabsBasic() {
  return (
    <Tabs defaultValue="account" className="w-full max-w-md">
      <TabsList>
        <TabsTab value="account">Account</TabsTab>
        <TabsTab value="security">Security</TabsTab>
        <TabsTab value="billing">Billing</TabsTab>
      </TabsList>
      <TabsPanel value="account">Manage your profile and personal details.</TabsPanel>
      <TabsPanel value="security">Passwords, two-factor authentication and sessions.</TabsPanel>
      <TabsPanel value="billing">Plans, invoices and payment methods.</TabsPanel>
    </Tabs>
  )
}
