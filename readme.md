# jsanitize

[![ci](https://github.com/george-aidonidis/jsanitize/actions/workflows/ci.yml/badge.svg)](https://github.com/george-aidonidis/jsanitize/actions/workflows/ci.yml)

> Redact secrets and personal data from json

## Install

```
npm install github:george-aidonidis/jsanitize
```

```
yarn add github:george-aidonidis/jsanitize
```

## Usage

```js
const {sanitize, sanitizeJson} = require('jsanitize')
const json = `
	{"user": {"name": "John Doe", "email": "john@doe.com", "apiKey": "abc123"}}
`

sanitizeJson(json, {indent: 0})
//=> '{"user":{"name":"John Doe","email":"[REDACTED]","apiKey":"[REDACTED]"}}'

sanitize(
  {password: 'hunter2', taxId: '123'},
  {keys: ['taxId'], replacement: '***'},
)
//=> { password: '***', taxId: '***' }
```

Keys are matched at any depth and in any case style: `apiKey`, `API_KEY` and `api-key` are the same key. The input is never mutated.

### CLI

```
$ echo '{"user": "john", "password": "hunter2"}' | jsanitize
$ jsanitize input.json --key taxId > clean.json
```

### Options

| Option        | Default        | Description                                       |
| ------------- | -------------- | ------------------------------------------------- |
| `keys`        | `[]`           | Extra keys to redact, added to `DEFAULT_KEYS`     |
| `replacement` | `'[REDACTED]'` | Value written in place of a redacted one          |
| `indent`      | `2`            | `sanitizeJson` only: `JSON.stringify` indentation |

<details>
<summary>Default keys</summary>

`password`, `passwd`, `pwd`, `secret`, `clientsecret`, `token`, `accesstoken`, `refreshtoken`, `idtoken`, `apikey`, `privatekey`, `authorization`, `auth`, `cookie`, `setcookie`, `session`, `sessionid`, `email`, `phone`, `ssn`, `creditcard`, `cardnumber`, `cvv`, `iban`

Matching ignores case, `-`, `_` and spaces, so `api_key`, `API-KEY` and `apiKey` all match `apikey`.

</details>

## Contributing

1. Fork it (<https://github.com/george-aidonidis/jsanitize/fork>)
2. Create your feature branch (git checkout -b feature/fooBar)
3. Commit your changes (git commit -am 'Add some fooBar')
4. Push to the branch (git push origin feature/fooBar)
5. Create a new Pull Request

## License

[MIT](./license) © [George Aidonidis](https://iamgeorge.dev)
