import fs from 'node:fs'
import path from 'node:path'
import * as p from '@clack/prompts'
import color from 'picocolors'
import type { Config } from './config.js'
import { resolveItems, type RegistryItem } from './registry.js'
import { transformImports } from './transform.js'
import { detectPackageManager, install, missingPackages, readPackageJson } from './project.js'

export interface AddOptions {
  cwd: string
  registry: string
  overwrite: boolean
  yes: boolean
  deps: boolean
}

interface PlannedFile { item: string, target: string, content: string }

function plan (items: RegistryItem[], config: Config, cwd: string): PlannedFile[] {
  return items.flatMap((item) => item.files.map((file) => ({
    item: item.name,
    target: path.join(config.paths[item.type], file.name),
    content: transformImports(file.content, config.aliases)
  }))).map((f) => ({ ...f, target: path.relative(cwd, path.resolve(cwd, f.target)) }))
}

/** Fetches `names` with everything they import, writes the files and installs the packages. */
export async function addItems (names: string[], config: Config, options: AddOptions) {
  const spin = p.spinner()
  spin.start('Resolving components')
  const items = await resolveItems(options.registry, names)
  spin.stop(`Resolved ${items.length} item${items.length === 1 ? '' : 's'}`)

  const files = plan(items, config, options.cwd)
  const created: string[] = []
  const overwritten: string[] = []
  const unchanged: string[] = []
  const skipped: string[] = []

  for (const file of files) {
    const abs = path.resolve(options.cwd, file.target)
    if (fs.existsSync(abs)) {
      if (fs.readFileSync(abs, 'utf8') === file.content) {
        unchanged.push(file.target)
        continue
      }
      let replace = options.overwrite
      if (!replace && !options.yes) {
        const answer = await p.confirm({ message: `${color.cyan(file.target)} already exists and differs. Overwrite it?`, initialValue: false })
        if (p.isCancel(answer)) {
          p.cancel('Cancelled.')
          process.exit(1)
        }
        replace = answer
      }
      if (!replace) {
        skipped.push(file.target)
        continue
      }
      overwritten.push(file.target)
    } else {
      created.push(file.target)
    }
    fs.mkdirSync(path.dirname(abs), { recursive: true })
    fs.writeFileSync(abs, file.content)
  }

  const packages = options.deps ? missingPackages(readPackageJson(options.cwd), items.flatMap((i) => i.dependencies)) : []
  if (packages.length > 0) {
    const pm = detectPackageManager(options.cwd)
    spin.start(`Installing ${packages.join(', ')} with ${pm}`)
    try {
      await install(options.cwd, pm, packages)
      spin.stop(`Installed ${packages.length} package${packages.length === 1 ? '' : 's'}`)
    } catch (e) {
      spin.error('Installing packages failed')
      throw e
    }
  }

  const list = (label: string, paths: string[], tone: (s: string) => string) =>
    paths.length > 0 ? `${tone(label)}\n${paths.map((f) => `  ${f}`).join('\n')}` : undefined
  const summary = [
    list('Created', created, color.green),
    list('Overwrote', overwritten, color.yellow),
    list('Already up to date', unchanged, color.dim),
    list('Skipped (kept your version)', skipped, color.yellow)
  ].filter(Boolean).join('\n\n')
  if (summary) p.log.message(summary)
  return { created, overwritten, skipped }
}
