import fs from 'node:fs'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { CliError } from './errors.js'

export type PackageManager = 'pnpm' | 'npm' | 'yarn' | 'bun'

export interface PackageJson {
  dependencies?: Record<string, string>
  devDependencies?: Record<string, string>
}

export function readPackageJson (cwd: string): PackageJson {
  const file = path.join(cwd, 'package.json')
  if (!fs.existsSync(file)) throw new CliError(`No package.json in ${cwd}. Run this from the root of your project.`)
  return JSON.parse(fs.readFileSync(file, 'utf8')) as PackageJson
}

export function installedVersion (pkg: PackageJson, name: string) {
  return pkg.dependencies?.[name] ?? pkg.devDependencies?.[name]
}

/** Major version of a range like `^4.1.0` or `~19`, if it has one. */
export function majorOf (range: string | undefined) {
  const match = range?.match(/(\d+)/)
  return match ? Number(match[1]) : undefined
}

export function detectPackageManager (cwd: string): PackageManager {
  const lockfiles: Array<[string, PackageManager]> = [
    ['pnpm-lock.yaml', 'pnpm'],
    ['yarn.lock', 'yarn'],
    ['bun.lock', 'bun'],
    ['bun.lockb', 'bun'],
    ['package-lock.json', 'npm']
  ]
  for (let dir = cwd; ; dir = path.dirname(dir)) {
    for (const [file, pm] of lockfiles) if (fs.existsSync(path.join(dir, file))) return pm
    if (path.dirname(dir) === dir) break
  }
  const agent = process.env.npm_config_user_agent?.split('/')[0]
  return agent === 'pnpm' || agent === 'yarn' || agent === 'bun' ? agent : 'npm'
}

export function installCommand (pm: PackageManager, packages: string[]): [string, string[]] {
  return [pm, [pm === 'npm' ? 'install' : 'add', ...packages]]
}

export function install (cwd: string, pm: PackageManager, packages: string[]) {
  const [cmd, args] = installCommand(pm, packages)
  return new Promise<void>((resolve, reject) => {
    const child = spawn(cmd, args, { cwd, stdio: 'ignore', shell: process.platform === 'win32' })
    child.on('error', reject)
    child.on('close', (code) => code === 0 ? resolve() : reject(new CliError(`\`${cmd} ${args.join(' ')}\` exited with code ${code}.`)))
  })
}

/** Packages from `name@range` entries that the project does not already list. */
export function missingPackages (pkg: PackageJson, entries: string[]) {
  return [...new Set(entries)].filter((entry) => !installedVersion(pkg, entry.replace(/(?!^)@.*$/, '')))
}

interface TsConfig { compilerOptions?: { paths?: Record<string, string[]> } }

function readJsonc (file: string): TsConfig | undefined {
  if (!fs.existsSync(file)) return undefined
  const text = fs.readFileSync(file, 'utf8')
    .replace(/("(?:\\.|[^"\\])*")|\/\/.*|\/\*[\s\S]*?\*\//g, (_m, str) => str ?? '')
    .replace(/,(\s*[}\]])/g, '$1')
  try {
    return JSON.parse(text)
  } catch {
    return undefined
  }
}

/** `dir` (relative to the project) as an import alias, from the first matching tsconfig `paths` entry. */
export function aliasFor (cwd: string, dir: string) {
  for (const name of ['tsconfig.app.json', 'tsconfig.json']) {
    const paths = readJsonc(path.join(cwd, name))?.compilerOptions?.paths
    for (const [key, targets] of Object.entries(paths ?? {})) {
      if (!key.endsWith('/*') || !targets[0]?.endsWith('/*')) continue
      const base = path.posix.normalize(targets[0].slice(0, -2)).replace(/^\.\//, '')
      const normalized = base === '.' ? '' : base
      if (normalized === '' || dir === normalized || dir.startsWith(`${normalized}/`)) {
        const rest = normalized === '' ? dir : dir.slice(normalized.length).replace(/^\//, '')
        return key.slice(0, -1) + rest
      }
    }
  }
  return undefined
}

const CSS_CANDIDATES = [
  'src/index.css', 'src/app.css', 'src/styles.css', 'src/global.css', 'src/globals.css',
  'src/styles/globals.css', 'src/styles/global.css', 'app/globals.css', 'app/global.css',
  'styles/globals.css', 'index.css', 'app.css'
]

export function findCss (cwd: string) {
  return CSS_CANDIDATES.find((file) => fs.existsSync(path.join(cwd, file)) && /@import\s+["']tailwindcss["']/.test(fs.readFileSync(path.join(cwd, file), 'utf8')))
}
