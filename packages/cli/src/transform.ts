import type { Config } from './config.js'

/** Point the source's `@/registry/…` imports at the project's own aliases. */
export function transformImports (content: string, aliases: Config['aliases']) {
  return content
    .replaceAll(/(['"])@\/registry\/ui\//g, `$1${aliases.ui}/`)
    .replaceAll(/(['"])@\/registry\/lib\//g, `$1${aliases.lib}/`)
}

/**
 * Drop the lines the user's stylesheet already has (`@import "tailwindcss"` and
 * `@import "tw-animate-css"`), so only the tokens and base styles remain.
 */
export function stripCssImports (css: string) {
  return css.replace(/^@import\s+["'](?:tailwindcss|tw-animate-css)["'];?\s*$/gm, '').trim()
}
