'use strict'

const DEFAULT_KEYS = [
  'password',
  'passwd',
  'pwd',
  'secret',
  'clientsecret',
  'token',
  'accesstoken',
  'refreshtoken',
  'idtoken',
  'apikey',
  'privatekey',
  'authorization',
  'auth',
  'cookie',
  'setcookie',
  'session',
  'sessionid',
  'email',
  'phone',
  'ssn',
  'creditcard',
  'cardnumber',
  'cvv',
  'iban',
]

// "API_Key", "api-key" and "apiKey" all become "apikey".
const normalize = (key) => key.toLowerCase().replace(/[-_\s]/g, '')

function sanitize(value, options = {}) {
  const replacement = options.replacement ?? '[REDACTED]'
  const keys = new Set(
    [...DEFAULT_KEYS, ...(options.keys ?? [])].map(normalize),
  )

  const walk = (node) => {
    if (Array.isArray(node)) return node.map(walk)
    if (node === null || typeof node !== 'object') return node
    return Object.fromEntries(
      Object.entries(node).map(([key, child]) => [
        key,
        keys.has(normalize(key)) ? replacement : walk(child),
      ]),
    )
  }

  return walk(value)
}

const sanitizeJson = (json, options) =>
  JSON.stringify(
    sanitize(JSON.parse(json), options),
    null,
    options?.indent ?? 2,
  )

module.exports = {sanitize, sanitizeJson, DEFAULT_KEYS}
