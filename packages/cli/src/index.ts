#!/usr/bin/env node
import color from 'picocolors'
import { Command } from 'commander'
import { add, init, list } from './commands.js'
import { CliError } from './errors.js'
import pkg from '../package.json' with { type: 'json' }

const program = new Command()
  .name('lily-react')
  .description('Add lily components to your React project.')
  .version(pkg.version)

program.addCommand(init).addCommand(add).addCommand(list)

program.parseAsync().catch((e: unknown) => {
  if (e instanceof CliError) console.error(`\n${color.red('✖')} ${e.message}`)
  else console.error(e)
  process.exit(1)
})
