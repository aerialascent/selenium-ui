import { useState } from "react"
import { Tabs, TabsList, TabsPanel, TabsTab } from "selenium-ui"

export default function TabsControlled() {
  const [value, setValue] = useState("overview")

  return (
    <Tabs value={value} onValueChange={setValue} className="w-full max-w-md">
      <TabsList>
        <TabsTab value="overview">Overview</TabsTab>
        <TabsTab value="activity">Activity</TabsTab>
        <TabsTab value="settings">Settings</TabsTab>
      </TabsList>
      <TabsPanel value="overview">Current tab: {value}</TabsPanel>
      <TabsPanel value="activity">Current tab: {value}</TabsPanel>
      <TabsPanel value="settings">Current tab: {value}</TabsPanel>
    </Tabs>
  )
}
