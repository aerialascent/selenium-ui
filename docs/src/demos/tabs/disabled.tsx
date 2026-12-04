import { Tabs, TabsList, TabsPanel, TabsTab } from "selenium-ui"

export default function TabsDisabled() {
  return (
    <Tabs defaultValue="free" className="w-full max-w-md">
      <TabsList>
        <TabsTab value="free">Free</TabsTab>
        <TabsTab value="pro">Pro</TabsTab>
        <TabsTab value="team" disabled>
          Team
        </TabsTab>
      </TabsList>
      <TabsPanel value="free">The free plan.</TabsPanel>
      <TabsPanel value="pro">The pro plan.</TabsPanel>
      <TabsPanel value="team">The team plan.</TabsPanel>
    </Tabs>
  )
}
