import fs from 'node:fs'
import path from 'node:path'
import * as p from '@clack/prompts'
import color from 'picocolors'
import { Command } from 'commander'
import { CSS_END, CSS_START, CONFIG_FILE } from './constants.js'
import { CliError } from './errors.js'
import { readConfig, resolveRegistry, writeConfig, type Config } from './config.js'
import { addItems } from './add-items.js'
import { aliasFor, detectPackageManager, findCss, install, installedVersion, majorOf, missingPackages, readPackageJson } from './project.js'
import { getIndex, getInit, suggest } from './registry.js'
import { stripCssImports } from './transform.js'

function unwrap<T> (value: T): Exclude<T, symbol> {
  if (p.isCancel(value)) {
    p.cancel('Cancelled.')
    process.exit(1)
  }
  return value as Exclude<T, symbol>
}

function checkProject (cwd: string) {
  const pkg = readPackageJson(cwd)
  const tailwind = installedVersion(pkg, 'tailwindcss')
  if (!tailwind) throw new CliError('Tailwind CSS is not installed. lily needs Tailwind CSS v4: https://tailwindcss.com/docs/installation')
  const tw = majorOf(tailwind)
  if (tw !== undefined && tw < 4) throw new CliError(`lily needs Tailwind CSS v4 (found ${tailwind}).`)
  const react = majorOf(installedVersion(pkg, 'react'))
  if (react === undefined) throw new CliError('React is not installed in this project.')
  if (react < 19) p.log.warn(`lily is written for React 19 (found ${react}); some components may not work.`)
  return pkg
}

/** Merge the design tokens into the user's stylesheet, between markers so a re-run can refresh them. */
function writeTokens (cwd: string, cssPath: string, tokens: string, overwrite: boolean) {
  const abs = path.resolve(cwd, cssPath)
  let css = fs.readFileSync(abs, 'utf8')
  const block = `${CSS_START}\n${stripCssImports(tokens)}\n${CSS_END}`
  const hasBlock = css.includes(CSS_START) && css.includes(CSS_END)

  if (hasBlock && !overwrite) return 'kept' as const
  if (hasBlock) {
    const start = css.indexOf(CSS_START)
    css = css.slice(0, start) + block + css.slice(css.indexOf(CSS_END) + CSS_END.length)
  } else {
    css = `${css.trimEnd()}\n\n${block}\n`
  }
  if (!/@import\s+["']tw-animate-css["']/.test(css)) {
    css = css.replace(/(@import\s+["']tailwindcss["'];?[^\n]*\n)/, '$1@import "tw-animate-css";\n')
  }
  fs.writeFileSync(abs, css)
  return hasBlock ? 'updated' as const : 'written' as const
}

const withCommon = (cmd: Command) => cmd
  .option('-c, --cwd <path>', 'the project root', process.cwd())
  .option('-r, --registry <url>', 'registry URL or local directory (default: LILY_REGISTRY or lily.json)')
  .option('-y, --yes', 'accept every default and skip prompts', false)
  .option('-o, --overwrite', 'overwrite existing files', false)
  .option('--no-deps', 'do not install npm packages')

interface Opts { cwd: string, registry?: string, yes: boolean, overwrite: boolean, deps: boolean }

export const init = withCommon(new Command('init'))
  .description('set up lily: config, design tokens and the cn helper')
  .option('--css <path>', 'the stylesheet that imports tailwindcss')
  .option('--ui <dir>', 'where components are written')
  .option('--lib <dir>', 'where helpers (cn, hooks) are written')
  .action(async (opts: Opts & { css?: string, ui?: string, lib?: string }) => {
    p.intro(color.bgCyan(color.black(' lily ')))
    const cwd = path.resolve(opts.cwd)
    if (!fs.existsSync(cwd)) throw new CliError(`${cwd} does not exist.`)
    const pkg = checkProject(cwd)
    const existing = readConfig(cwd)
    if (existing && !opts.overwrite && !opts.yes) {
      const again = unwrap(await p.confirm({ message: `${CONFIG_FILE} already exists. Run init again?`, initialValue: false }))
      if (!again) return p.outro('Nothing changed.')
    }

    const detectedCss = opts.css ?? existing?.css ?? findCss(cwd)
    const css = opts.css ?? (opts.yes && detectedCss
      ? detectedCss
      : unwrap(await p.text({
        message: 'Which stylesheet imports Tailwind?',
        initialValue: detectedCss ?? 'src/index.css',
        validate: (v) => v && fs.existsSync(path.resolve(cwd, v)) ? undefined : 'File not found'
      })))
    if (!fs.existsSync(path.resolve(cwd, css))) throw new CliError(`Stylesheet not found: ${css}`)
    if (!/@import\s+["']tailwindcss["']/.test(fs.readFileSync(path.resolve(cwd, css), 'utf8'))) {
      throw new CliError(`${css} does not contain @import "tailwindcss".`)
    }

    const hasSrc = fs.existsSync(path.join(cwd, 'src'))
    const ask = async (flag: string | undefined, current: string | undefined, fallback: string, message: string) => {
      if (flag) return flag
      if (current) return current
      if (opts.yes) return fallback
      return unwrap(await p.text({ message, initialValue: fallback }))
    }
    const uiDir = (await ask(opts.ui, existing?.paths.ui, hasSrc ? 'src/components/ui' : 'components/ui', 'Where should components go?')).replace(/^\.\//, '').replace(/\/$/, '')
    const libDir = (await ask(opts.lib, existing?.paths.lib, hasSrc ? 'src/lib' : 'lib', 'Where should helpers (cn, hooks) go?')).replace(/^\.\//, '').replace(/\/$/, '')

    const uiAlias = aliasFor(cwd, uiDir)
    const libAlias = aliasFor(cwd, libDir)
    const fallbackUiAlias = `@/${uiDir.replace(/^src\//, '')}`
    const fallbackLibAlias = `@/${libDir.replace(/^src\//, '')}`
    if (!uiAlias || !libAlias) {
      p.log.warn(`No \`@/*\` path alias found in tsconfig.json. Components import each other as \`${uiAlias ?? fallbackUiAlias}/…\`; add the alias or edit "aliases" in ${CONFIG_FILE}.`)
    }
    const registry = opts.registry ?? existing?.registry
    const config: Config = {
      css,
      aliases: { ui: uiAlias ?? fallbackUiAlias, lib: libAlias ?? fallbackLibAlias },
      paths: { ui: uiDir, lib: libDir },
      ...(registry ? { registry } : {})
    }
    writeConfig(cwd, config)
    p.log.success(`Wrote ${color.cyan(CONFIG_FILE)}`)

    const url = resolveRegistry(opts.registry, config)
    const spin = p.spinner()
    spin.start('Fetching design tokens')
    const base = await getInit(url)
    spin.stop('Fetched design tokens')

    const outcome = writeTokens(cwd, css, base.css, opts.overwrite)
    p.log.success(outcome === 'kept'
      ? `Design tokens already in ${color.cyan(css)} (use --overwrite to refresh them)`
      : `${outcome === 'updated' ? 'Updated' : 'Added'} design tokens in ${color.cyan(css)}`)

    if (opts.deps) {
      const packages = missingPackages(pkg, base.dependencies)
      if (packages.length > 0) {
        const pm = detectPackageManager(cwd)
        spin.start(`Installing ${packages.join(', ')} with ${pm}`)
        await install(cwd, pm, packages)
        spin.stop('Installed base packages')
      }
    }

    await addItems(['utils'], config, { cwd, registry: url, overwrite: opts.overwrite, yes: opts.yes, deps: opts.deps })
    p.outro(`Ready. Add a component with ${color.green('lily-react add button')}.`)
  })

export const add = withCommon(new Command('add'))
  .description('add components (and what they import) to your project')
  .argument('[components...]', 'component names, e.g. button dialog')
  .option('-a, --all', 'add every component', false)
  .action(async (components: string[], opts: Opts & { all: boolean }) => {
    p.intro(color.bgCyan(color.black(' lily ')))
    const cwd = path.resolve(opts.cwd)
    const config = readConfig(cwd)
    if (!config) throw new CliError(`${CONFIG_FILE} not found. Run ${color.green('lily-react init')} first.`)
    checkProject(cwd)

    const url = resolveRegistry(opts.registry, config)
    const index = await getIndex(url)
    const available = index.filter((i) => i.type === 'ui').map((i) => i.name)

    let names = components
    if (opts.all) names = available
    else if (names.length === 0) {
      names = unwrap(await p.autocompleteMultiselect({
        message: 'Which components do you want to add?',
        options: available.map((value) => ({ value, label: value })),
        required: true,
        maxItems: 10
      }))
    }

    const unknown = names.filter((n) => !index.some((i) => i.name === n))
    if (unknown.length > 0) {
      throw new CliError(unknown.map((n) => {
        const close = suggest(n, available)
        return `Unknown component "${n}"${close.length > 0 ? ` — did you mean ${close.join(', ')}?` : ''}`
      }).join('\n'))
    }

    await addItems(names, config, { cwd, registry: url, overwrite: opts.overwrite, yes: opts.yes, deps: opts.deps })
    p.outro(`${color.green('Done.')} Components are in ${color.cyan(config.paths.ui)} — they're yours to edit.`)
  })

export const list = new Command('list')
  .description('list the components in the registry')
  .option('-r, --registry <url>', 'registry URL or local directory')
  .option('-c, --cwd <path>', 'the project root', process.cwd())
  .action(async (opts: { registry?: string, cwd: string }) => {
    const config = readConfig(path.resolve(opts.cwd))
    const index = await getIndex(resolveRegistry(opts.registry, config))
    console.log(index.filter((i) => i.type === 'ui').map((i) => i.name).join('\n'))
  })
