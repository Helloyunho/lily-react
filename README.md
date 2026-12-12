# lily-react

A calm, rounded **React** component library — one unified, soft, monochrome style. Port of https://github.com/levish0/lily-svelte/ .
Components are **copy-paste** (you own the code), installed with a CLI from a hosted registry,
shadcn-style.

## Usage

In a React 19 + Tailwind CSS v4 project:

```bash
npx lily-react@latest init
npx lily-react@latest add button dialog
```

`init` writes `lily.json`, the design tokens and the `cn` helper; `add` copies each component
(and what it imports) into `components/ui`. Run `add` with no names to pick from a list.
See [`packages/cli`](packages/cli) for the CLI and `docs/scripts/build-registry.mjs` for how the
registry (served at `/r` by the docs site) is generated.

## License

MIT