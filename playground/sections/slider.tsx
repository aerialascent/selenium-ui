import { useState } from "react"
import { Slider, SliderValue, Text } from "selenium-ui"
import { ColorGrid, Example, Row, Stack } from "../ui"

const rangeLabel = (index: number) => (index === 0 ? "Minimum" : "Maximum")

export function SliderSection() {
  const [volume, setVolume] = useState(40)
  const [range, setRange] = useState<number[]>([20, 70])

  return (
    <>
      <Example label="single" column>
        <Stack className="max-w-md">
          <Slider defaultValue={30} aria-label="Uncontrolled" getThumbAriaLabel={() => "Value"} />
          <Row className="flex-nowrap">
            <Slider
              value={volume}
              onValueChange={setVolume}
              aria-label="Controlled"
              getThumbAriaLabel={() => "Volume"}
            />
            <Text className="w-8 text-right">{volume}</Text>
          </Row>
          <Slider defaultValue={50} min={0} max={10} step={1} aria-label="Step" />
          <Slider defaultValue={60} disabled aria-label="Disabled" />
        </Stack>
      </Example>
      <Example label="range" column>
        <Stack className="max-w-md">
          <Row className="flex-nowrap">
            <Slider value={range} onValueChange={setRange} aria-label="Range" getThumbAriaLabel={rangeLabel} />
            <Text className="w-16 text-right">{range.join("–")}</Text>
          </Row>
          <Slider
            defaultValue={[25, 75]}
            min={0}
            max={100}
            step={25}
            aria-label="Stepped range"
            getThumbAriaLabel={rangeLabel}
          />
          <Slider defaultValue={[20, 60]} disabled aria-label="Disabled range" />
          <Slider defaultValue={[10, 90]} aria-label="With value" className="items-center gap-3">
            <SliderValue className="order-first w-20" />
          </Slider>
        </Stack>
      </Example>
      <Example label="colors">
        <ColorGrid min="lg">
          {(color) => <Slider color={color} defaultValue={40} aria-label={color} getThumbAriaLabel={() => color} />}
        </ColorGrid>
      </Example>
    </>
  )
}
