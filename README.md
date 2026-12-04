<div align="center">
<h1>Selenium UI</h1>

Fancy UI components based on [imputnet/helium-prism](https://github.com/imputnet/helium-prism) for React.

[GitHub](https://github.com/aerialascent/selenium-ui) • [Docs](https://selenium.ascent.rest) • [npm](https://www.npmjs.com/package/selenium-ui)
</div>

## Getting Started

> [!NOTE]
> Selenium is currently a work in progress, styles, components, and other things may change or break

Installing is simple, as it's available on [npm](https://www.npmjs.com/package/selenium-ui)

```sh
bun add selenium-ui
```

Then, use a component or two

```jsx
import { Button } from "selenium-ui"
import { useState } from "react"

export default function App() {
    const [count, setCount] = useState(0)

    return (
        <div>
            <h1>Click the button</h1>
            <Button primary onClick={() => { setCount(count + 1) }}>{count}</Button>
        </div>
    )
}
```

## Documentation

Larger reference of props, components, imports, better setup instructions, and demos can be found at the [docs](https://selenium.ascent.rest).
