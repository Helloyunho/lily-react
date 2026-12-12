import fs from 'node:fs'
import path from 'node:path'
import { CONFIG_FILE, DEFAULT_REGISTRY } from './constants.js'
import { CliError } from './errors.js'

export interface Config {
  /** Global stylesheet that holds the design tokens, relative to the project root. */
  css: string
  /** Import aliases the copied source uses for its sibling files. */
  aliases: { ui: string, lib: string }
  /** Where those aliases live on disk, relative to the project root. */
  paths: { ui: string, lib: string }
  registry?: string
}

export function configPath (cwd: string) {
  return path.join(cwd, CONFIG_FILE)
}

export function readConfig (cwd: string): Config | undefined {
  const file = configPath(cwd)
  if (!fs.existsSync(file)) return undefined
  let raw: Partial<Config>
  try {
    raw = JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch {
    throw new CliError(`${CONFIG_FILE} is not valid JSON.`)
  }
  if (!raw.css || !raw.aliases?.ui || !raw.aliases.lib || !raw.paths?.ui || !raw.paths.lib) {
    throw new CliError(`${CONFIG_FILE} is missing fields. Run \`init\` again to regenerate it.`)
  }
  return raw as Config
}

export function writeConfig (cwd: string, config: Config) {
  fs.writeFileSync(configPath(cwd), JSON.stringify(config, null, 2) + '\n')
}

/** `--registry` beats `LILY_REGISTRY` beats `lily.json` beats the built-in default. */
export function resolveRegistry (flag: string | undefined, config?: Config) {
  return (flag ?? process.env.LILY_REGISTRY ?? config?.registry ?? DEFAULT_REGISTRY).replace(/\/+$/, '')
}
