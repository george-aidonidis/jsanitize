#!/usr/bin/env node
'use strict'

const fs = require('node:fs')
const {parseArgs} = require('node:util')
const {sanitizeJson} = require('..')

const {values, positionals} = parseArgs({
  allowPositionals: true,
  options: {
    key: {type: 'string', short: 'k', multiple: true, default: []},
    help: {type: 'boolean', short: 'h'},
  },
})

if (values.help) {
  console.log(
    'Usage: jsanitize [file] [--key extraKey ...]\nReads JSON from file or stdin, writes redacted JSON to stdout.',
  )
  process.exit(0)
}

try {
  const input = fs.readFileSync(positionals[0] ?? 0, 'utf8')
  process.stdout.write(`${sanitizeJson(input, {keys: values.key})}\n`)
} catch (error) {
  console.error(`jsanitize: ${error.message}`)
  process.exit(1)
}
