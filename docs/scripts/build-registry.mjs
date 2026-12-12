// Builds the lily registry the CLI installs from: one JSON file per item plus an index,
// written to docs/public/r so the docs site serves it at /r/<name>.json.
//
//   ui/<name>.tsx   -> { type: 'ui' }   (components)
//   lib/<name>.ts   -> { type: 'lib' }  (helpers such as `cn`)
//   init.json       -> design tokens (src/index.css) + the packages every component needs
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const src = path.join(root, 'src')
const out = path.join(root, 'public', 'r')
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const versions = { ...pkg.devDependencies, ...pkg.dependencies }

// Packages the user's project provides; never installed on their behalf.
const PROVIDED = new Set(['react', 'react-dom'])
// Packages every lily component relies on, installed once by `init`.
const BASE_DEPENDENCIES = ['clsx', 'tailwind-merge', 'tw-animate-css']

function packageName (specifier) {
  const parts = specifier.split('/')
  return specifier.startsWith('@') ? parts.slice(0, 2).join('/') : parts[0]
}

function analyze (source, self) {
  const specifiers = [...source.matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)].map((m) => m[1])
  const dependencies = new Set()
  const registryDependencies = new Set()
  for (const spec of specifiers) {
    const local = spec.match(/^@\/registry\/(ui|lib)\/([^/]+)$/)
    if (local) {
      if (local[2] !== self) registryDependencies.add(local[2])
      continue
    }
    if (spec.startsWith('.') || spec.startsWith('@/')) {
      throw new Error(`${self}: unsupported import '${spec}' (use '@/registry/ui/…' or '@/registry/lib/…')`)
    }
    const name = packageName(spec)
    if (!PROVIDED.has(name)) dependencies.add(name)
  }
  return { dependencies: [...dependencies], registryDependencies: [...registryDependencies] }
}

function withVersions (names, owner) {
  return names.sort().map((name) => {
    const version = versions[name]
    if (!version) throw new Error(`${owner}: '${name}' is not listed in docs/package.json`)
    return `${name}@${version}`
  })
}

function collect (dir, type, extensions) {
  const items = []
  for (const file of fs.readdirSync(path.join(src, 'registry', dir)).sort()) {
    const ext = extensions.find((e) => file.endsWith(e))
    if (!ext) continue
    const name = file.slice(0, -ext.length)
    const content = fs.readFileSync(path.join(src, 'registry', dir, file), 'utf8')
    const { dependencies, registryDependencies } = analyze(content, name)
    items.push({
      name,
      type,
      dependencies: withVersions(dependencies, name),
      registryDependencies: registryDependencies.sort(),
      files: [{ name: file, content }]
    })
  }
  return items
}

const items = [...collect('lib', 'lib', ['.ts', '.tsx']), ...collect('ui', 'ui', ['.tsx'])]

const names = new Set(items.map((i) => i.name))
for (const item of items) {
  for (const dep of item.registryDependencies) {
    if (!names.has(dep)) throw new Error(`${item.name} depends on '${dep}', which is not in the registry`)
  }
}

// A `ui` and a `lib` item sharing a name would be ambiguous for `@/registry/<x>/name` lookups.
if (names.size !== items.length) throw new Error('registry item names must be unique across ui and lib')

fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })
const write = (name, data) => fs.writeFileSync(path.join(out, `${name}.json`), JSON.stringify(data, null, 2) + '\n')

for (const item of items) write(item.name, item)

write('init', {
  name: 'init',
  dependencies: withVersions(BASE_DEPENDENCIES, 'init'),
  css: fs.readFileSync(path.join(src, 'index.css'), 'utf8')
})

write('index', items.map(({ name, type }) => ({ name, type })))

console.log(`[registry] wrote ${items.length} items + init to ${path.relative(process.cwd(), out)}`)
