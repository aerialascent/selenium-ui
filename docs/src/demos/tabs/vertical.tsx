import { Tabs, TabsList, TabsPanel, TabsTab } from "selenium-ui"

export default function TabsVertical() {
  return (
    <Tabs defaultValue="one" orientation="vertical" className="w-full max-w-md">
      <TabsList>
        <TabsTab value="one">First</TabsTab>
        <TabsTab value="two">Second</TabsTab>
        <TabsTab value="three">Third</TabsTab>
      </TabsList>
      <TabsPanel value="one">The first panel.</TabsPanel>
      <TabsPanel value="two">The second panel.</TabsPanel>
      <TabsPanel value="three">The third panel.</TabsPanel>
    </Tabs>
  )
}
