# tinyui

[![tinyui: premium UI for your AI agent](./apps/docs/src/app/opengraph-image.png)](https://tinyui.pages.dev)

**[tinyui.pages.dev](https://tinyui.pages.dev)**: every component live, with its code.

Open source premium UI components and blocks for your AI agent to build with. Forms, tables, menus, dialogs,
navigation, calendars, onboarding and more than 30 charts. Light and dark, three sizes, reduced motion. React 19 and
Tailwind 4. MIT.

```sh
npm install tinyui-react
```

The rest of the setup is in the [package README](./packages/react/README.md).

- `packages/react`: the components, [`tinyui-react`](./packages/react/README.md)
- `apps/docs`: the site that shows every component live, with its code
- [DESIGN.md](./packages/react/DESIGN.md): which component to use when, and why things look the way they do

```sh
pnpm install
pnpm dev     # http://localhost:3010
```

## With your agent

Give your agent https://tinyui.pages.dev/llms.txt. It says how to install the package, which component to
use when, and links to a plain text page for each one, with its rules, types and code.

Found a bug or missing something? Open an issue with what you expected and what happened. We make changes in our own
repo and copy them here, so a pull request is applied there first and comes back with the next update.
