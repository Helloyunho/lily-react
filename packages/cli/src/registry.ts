import fs from 'node:fs'
import path from 'node:path'
import { CliError } from './errors.js'

export interface RegistryFile { name: string, content: string }

export interface RegistryItem {
  name: string
  type: 'ui' | 'lib'
  /** npm packages as `name@range`. */
  dependencies: string[]
  /** Other registry items this one imports. */
  registryDependencies: string[]
  files: RegistryFile[]
}

export interface InitItem { name: 'init', dependencies: string[], css: string }

export interface IndexEntry { name: string, type: 'ui' | 'lib' }

const isUrl = (source: string) => /^https?:\/\//.test(source)

async function fetchJson<T> (registry: string, name: string): Promise<T> {
  if (!isUrl(registry)) {
    const file = path.resolve(registry, `${name}.json`)
    if (!fs.existsSync(file)) throw new CliError(`Registry file not found: ${file}`)
    return JSON.parse(fs.readFileSync(file, 'utf8')) as T
  }
  const url = `${registry}/${name}.json`
  let res: Response
  try {
    res = await fetch(url)
  } catch (e) {
    throw new CliError(`Could not reach the registry at ${url} (${e instanceof Error ? e.message : String(e)}).`)
  }
  if (res.status === 404) throw new CliError(`Not found in the registry: ${name}`)
  if (!res.ok) throw new CliError(`The registry answered ${res.status} for ${url}.`)
  return await res.json() as T
}

export const getIndex = (registry: string) => fetchJson<IndexEntry[]>(registry, 'index')
export const getInit = (registry: string) => fetchJson<InitItem>(registry, 'init')

/** The requested items plus everything they import, dependencies first. */
export async function resolveItems (registry: string, names: string[]): Promise<RegistryItem[]> {
  const items = new Map<string, RegistryItem>()
  const visiting = new Set<string>()

  async function visit (name: string) {
    if (items.has(name) || visiting.has(name)) return
    visiting.add(name)
    const item = await fetchJson<RegistryItem>(registry, name)
    for (const dep of item.registryDependencies) await visit(dep)
    items.set(name, item)
  }

  for (const name of names) await visit(name)
  return [...items.values()]
}

function distance (a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0]
    row[0] = i
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j]
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1))
      prev = tmp
    }
  }
  return row[b.length]
}

/** Names close to a mistyped one: substring matches, or within two edits. */
export function suggest (name: string, known: string[]) {
  return known.filter((k) => k.includes(name) || name.includes(k) || distance(name, k) <= 2).slice(0, 3)
}
