# lily-react

A CLI for adding [lily](https://github.com/Helloyunho/lily-react) components to a React 19 +
Tailwind CSS v4 project. Components are copied into your source tree — you own the code.

```bash
npx lily-react@latest init          # lily.json, design tokens, cn helper
npx lily-react@latest add button    # a component and everything it imports
npx lily-react@latest add           # pick from a searchable list
npx lily-react@latest add --all
npx lily-react@latest list
```

Flags: `--yes`, `--overwrite`, `--no-deps`, `--cwd <path>`, `--registry <url|dir>`.

## Registry

Components are fetched from a registry: a folder of JSON files (`index.json`, `init.json` and one
`<name>.json` per item). It is generated from `docs/src/registry` by `pnpm --filter docs registry`
and served by the docs site at <https://lily.helloyunho.xyz/r>. The CLI reads, in order: `--registry`, `LILY_REGISTRY`, the
`registry` field of `lily.json`, then the default in [`src/constants.ts`](src/constants.ts).

## Development

```bash
pnpm --filter lily-react build
pnpm --filter docs registry
node packages/cli/dist/index.mjs add button --registry docs/public/r
```
