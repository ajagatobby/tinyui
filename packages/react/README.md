# @tinyui/react

React components for building applications. Buttons, fields, tables, menus, dialogs, navigation, onboarding and more
than 30 charts. Light and dark, three densities, reduced motion. Tailwind 4 and React 19. MIT.

```sh
npm install @tinyui/react
```

```css
@import "tailwindcss";
@import "@tinyui/react/tokens.css";
```

```tsx
import { Button, UIProvider } from "@tinyui/react";
import { Stat } from "@tinyui/react/charts";

<UIProvider>
  <Stat label="Members" value="248" change={12} unit="" note="this month" />
  <Button variant="primary">Invite someone</Button>
</UIProvider>;
```

- Load Inter with its `opsz` axis as `--font-inter`, and Geist Mono as `--font-geist-mono`.
- Dark mode is the `dark` class on `<html>`.
- Every colour is a CSS variable. Set it again after the import to change it.
- Which component to use when, and why things look the way they do: [DESIGN.md](./DESIGN.md).
