'use strict'

const test = require('node:test')
const assert = require('node:assert/strict')
const {execFileSync} = require('node:child_process')
const {sanitize, sanitizeJson} = require('.')

test('redacts sensitive keys at any depth, in any case style', () => {
  const input = {
    user: {
      name: 'Ann',
      Email: 'ann@example.com',
      API_Key: 'abc',
      'refresh-token': 'r',
    },
    items: [{password: 'p', id: 1}],
  }
  assert.deepEqual(sanitize(input), {
    user: {
      name: 'Ann',
      Email: '[REDACTED]',
      API_Key: '[REDACTED]',
      'refresh-token': '[REDACTED]',
    },
    items: [{password: '[REDACTED]', id: 1}],
  })
})

test('redacts the whole value when it is an object or array', () => {
  assert.deepEqual(sanitize({auth: {user: 'a', pass: 'b'}}), {
    auth: '[REDACTED]',
  })
})

test('leaves primitives and non-sensitive data alone, and does not mutate input', () => {
  const input = {a: 1, b: null, c: [true, 'x']}
  assert.deepEqual(sanitize(input), input)
  assert.equal(sanitize(42), 42)
  const original = {password: 'p'}
  sanitize(original)
  assert.equal(original.password, 'p')
})

test('supports extra keys and a custom replacement', () => {
  assert.deepEqual(
    sanitize({iban: 'x', taxId: '1'}, {keys: ['tax_id'], replacement: '***'}),
    {iban: '***', taxId: '***'},
  )
})

test('sanitizeJson: JSON in, JSON out; throws on invalid JSON', () => {
  assert.equal(
    sanitizeJson('{"token":"t","n":1}', {indent: 0}),
    '{"token":"[REDACTED]","n":1}',
  )
  assert.throws(() => sanitizeJson('{bad'), SyntaxError)
})

test('CLI reads stdin and writes redacted JSON', () => {
  const out = execFileSync('node', ['bin/jsanitize.js', '-k', 'name'], {
    input: '{"name":"Ann","password":"p","ok":true}',
  })
  assert.deepEqual(JSON.parse(out), {
    name: '[REDACTED]',
    password: '[REDACTED]',
    ok: true,
  })
})

test('keeps a "__proto__" key as plain data instead of changing the prototype', () => {
  const out = sanitize(JSON.parse('{"__proto__":{"polluted":true}}'))
  assert.equal(Object.getPrototypeOf(out), Object.prototype)
  assert.deepEqual(Object.keys(out), ['__proto__'])
  assert.equal({}.polluted, undefined)
})
