import { createHighlighterCore, type HighlighterCore } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'

/** Languages available to `<CodeBlock>` — add or remove entries to fit your app. */
const langs = [
  () => import('shiki/langs/javascript.mjs'),
  () => import('shiki/langs/typescript.mjs'),
  () => import('shiki/langs/tsx.mjs'),
  () => import('shiki/langs/html.mjs'),
  () => import('shiki/langs/css.mjs'),
  () => import('shiki/langs/json.mjs'),
  () => import('shiki/langs/bash.mjs')
]

let promise: Promise<HighlighterCore> | undefined

/**
 * Lazy shared shiki highlighter for `<CodeBlock>` — fine-grained language and
 * theme imports with the JS regex engine, so only what's listed here ends up
 * in the bundle (and only once, no matter how many code blocks render).
 */
export function getHighlighter (): Promise<HighlighterCore> {
  if (!promise) {
    promise = createHighlighterCore({
      themes: [
        () => import('shiki/themes/github-light-default.mjs'),
        () => import('shiki/themes/github-dark.mjs')
      ],
      langs,
      engine: createJavaScriptRegexEngine()
    })
  }
  return promise
}
