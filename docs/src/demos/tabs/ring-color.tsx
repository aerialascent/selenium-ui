import { Tabs, TabsList, TabsPanel, TabsTab } from "selenium-ui"

export default function TabsRingColor() {
  return (
    <Tabs defaultValue="a" ringColor="success" className="w-full max-w-md">
      <TabsList>
        <TabsTab value="a">Press Tab</TabsTab>
        <TabsTab value="b">to see</TabsTab>
      </TabsList>
      <TabsPanel value="a">Focus the list with the keyboard to see the green ring.</TabsPanel>
      <TabsPanel value="b">Second panel.</TabsPanel>
    </Tabs>
  )
}
