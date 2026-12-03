<div align="center">
<h1>Selenium UI</h1>

Fancy UI components based on [imputnet/helium-prism](https://github.com/imputnet/helium-prism) for React.

[GitHub](https://github.com/aerialascent/selenium-ui) &bull; [npm](https://www.npmjs.com/package/selenium-ui)
</div>

## Getting Started

> [!NOTE]
> Selenium is currently a work in progress, styles, components, and other things may change or break

Installing is simple, as it's available on [npm](https://www.npmjs.com/package/selenium-ui)

```sh
bun add selenium-ui
```

From there, just import whatever components you need to use

## Theming

By default, if no theme tokens are set, the components will render unstyled.

Example setup:
```css
@import "tailwindcss";
@import "selenium-ui/styles.css";

:root {
  --selenium-foreground: #0d1c64;
  --selenium-background: #fbfcff;
  --selenium-surface: #fbfcff;
  --selenium-accent: #3450d1;
  --selenium-danger: #d6334a;
  --selenium-success: #218358;
  --selenium-warning: #ab6400;

  --selenium-radius-mid: 12px;
  --selenium-radius-card: 20px;
  --selenium-font: "Instrument Sans Variable", system-ui, Helvetica, Arial, sans-serif;
}

:root[data-theme="dark"] {
  --selenium-foreground: #e3e6f2;
  --selenium-background: #0e1123;
  --selenium-surface: #0e1123;
  --selenium-accent: #3450d1;
  --selenium-danger: #ff6369;
  --selenium-success: #4cc38a;
  --selenium-warning: #ffb224;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --selenium-foreground: #e3e6f2;
    --selenium-background: #0e1123;
    --selenium-surface: #0e1123;
    --selenium-accent: #3450d1;
    --selenium-danger: #ff6369;
    --selenium-success: #4cc38a;
    --selenium-warning: #ffb224;
  }
}
```

You can build off of this and define your own theme and colors, and (most) components will automatically adjust their text color to contrast better on darker or lighter surfaces.