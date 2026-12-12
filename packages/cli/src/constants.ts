export const CONFIG_FILE = 'lily.json'

/**
 * Where components are fetched from when neither `--registry`, `LILY_REGISTRY` nor the
 * `registry` field of `lily.json` says otherwise. Point it at wherever the docs site (which
 * serves `public/r`) is deployed.
 */
export const DEFAULT_REGISTRY = 'https://raw.githubusercontent.com/Helloyunho/lily-react/main/docs/public/r'

export const CSS_START = '/* lily:start — design tokens written by lily-react; yours to edit */'
export const CSS_END = '/* lily:end */'
