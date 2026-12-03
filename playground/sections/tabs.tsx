import { useState } from "react"
import { Tabs, TabsList, TabsPanel, TabsTab, Text } from "selenium-ui"
import { Example } from "../ui"

export function TabsSection() {
  const [value, setValue] = useState("overview")

  return (
    <>
      <Example label="uncontrolled" column>
        <Tabs defaultValue="account" className="w-full">
          <TabsList>
            <TabsTab value="account">Account</TabsTab>
            <TabsTab value="security">Security</TabsTab>
            <TabsTab value="billing">Billing</TabsTab>
            <TabsTab value="disabled" disabled>
              Disabled
            </TabsTab>
          </TabsList>
          <TabsPanel value="account">
            <Text>Manage your profile and personal details.</Text>
          </TabsPanel>
          <TabsPanel value="security">
            <Text>Passwords, two-factor authentication and sessions.</Text>
          </TabsPanel>
          <TabsPanel value="billing">
            <Text>Plans, invoices and payment methods.</Text>
          </TabsPanel>
        </Tabs>
      </Example>
      <Example label="controlled" column>
        <Tabs value={value} onValueChange={setValue} className="w-full">
          <TabsList>
            <TabsTab value="overview">Overview</TabsTab>
            <TabsTab value="activity">Activity</TabsTab>
            <TabsTab value="settings">Settings</TabsTab>
          </TabsList>
          <TabsPanel value="overview">
            <Text>Controlled tabs, current value: {value}.</Text>
          </TabsPanel>
          <TabsPanel value="activity">
            <Text>Controlled tabs, current value: {value}.</Text>
          </TabsPanel>
          <TabsPanel value="settings">
            <Text>Controlled tabs, current value: {value}.</Text>
          </TabsPanel>
        </Tabs>
      </Example>
      <Example label="vertical" column>
        <Tabs defaultValue="one" orientation="vertical" className="w-full">
          <TabsList>
            <TabsTab value="one">First</TabsTab>
            <TabsTab value="two">Second</TabsTab>
            <TabsTab value="three">Third</TabsTab>
          </TabsList>
          <TabsPanel value="one">
            <Text>Vertical orientation, first panel.</Text>
          </TabsPanel>
          <TabsPanel value="two">
            <Text>Vertical orientation, second panel.</Text>
          </TabsPanel>
          <TabsPanel value="three">
            <Text>Vertical orientation, third panel.</Text>
          </TabsPanel>
        </Tabs>
      </Example>
    </>
  )
}
