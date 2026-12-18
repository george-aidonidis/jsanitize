# json-sanitizer

> Redact secrets and personal data from JSON. JSON in, JSON out.

Walks any JSON value and replaces the values of sensitive keys (`password`, `token`, `apiKey`, `authorization`, `email`, `iban`, …) with `"[REDACTED]"`. Keys match at any depth and in any case style: `apiKey`, `API_KEY` and `api-key` are the same key. No dependencies.

## CLI

```sh
$ echo '{"user":"ann","password":"hunter2","session":{"token":"abc"}}' | npx json-sanitizer
{
  "user": "ann",
  "password": "[REDACTED]",
  "session": "[REDACTED]"
}

$ json-sanitizer input.json --key taxId > clean.json
```

## API

```js
const {sanitize, sanitizeJson} = require('json-sanitizer');

sanitize({email: 'ann@example.com', id: 1});
//=> {email: '[REDACTED]', id: 1}

sanitizeJson('{"apiKey":"abc"}', {indent: 0});
//=> '{"apiKey":"[REDACTED]"}'
```

### Options

| Option | Default | |
|---|---|---|
| `keys` | `[]` | Extra keys to redact, added to `DEFAULT_KEYS` |
| `replacement` | `'[REDACTED]'` | Value written in place of a redacted one |
| `indent` | `2` | `sanitizeJson` only: `JSON.stringify` indentation |

The input is never mutated. If a sensitive key holds an object or array, the whole value is redacted.

## License

MIT © George Aidonidis
