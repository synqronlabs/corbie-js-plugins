# Corbie JS Plugins

[![NPM](https://img.shields.io/npm/v/@corbie-js/react?label=NPM&color=007ec6&style=for-the-badge)](https://www.npmjs.com/package/@corbie-js/react)
[![CI](https://img.shields.io/github/actions/workflow/status/synqronlabs/corbie-js-plugins/ci.yml?branch=main&label=CI&style=for-the-badge)](https://github.com/synqronlabs/corbie-js-plugins/actions/workflows/ci.yml)
[![DOCS](https://img.shields.io/badge/DOCS-API%20REFERENCE-007ec6?style=for-the-badge)](https://synqronlabs.github.io/corbie-js/)
[![LICENSE](https://img.shields.io/badge/LICENSE-APACHE%202.0-007ec6?style=for-the-badge)](./LICENSE)
[![NODE](https://img.shields.io/node/v/@corbie-js/mail?label=NODE&color=fe7d37&style=for-the-badge)](https://nodejs.org)

Official plugins for the [`@corbie-js/mail`](https://github.com/synqronlabs/corbie-js)
TypeScript SDK. Each package adapts a template engine to the SDK's generic
`TemplateRenderer` contract.

## Packages

| Package                 | Engine                          | Status    |
| ----------------------- | ------------------------------- | --------- |
| `@corbie-js/react`      | React via `@react-email/render` | available |
| `@corbie-js/vue`        | Vue via `@vue-email/render`     | available |
| `@corbie-js/handlebars` | Handlebars                      | available |
| `@corbie-js/mjml`       | MJML                            | planned   |
| `@corbie-js/pug`        | Pug                             | planned   |

## Contract

A plugin exports a factory that returns a `TemplateRenderer` from
`@corbie-js/mail`:

```ts
import type { TemplateRenderer } from "@corbie-js/mail";

export function react(): TemplateRenderer<ReactElement> {
  return {
    render(element) {
      return { html: "..." };
    },
  };
}
```

Usage in an application:

```ts
import { react } from "@corbie-js/react";

await client.send(
  new Message()
    .from("Acme <noreply@acme.example>")
    .to("customer@example.com")
    .subject("Welcome")
    .render(react(), <Welcome firstName="Ada" />),
);
```

## Examples

Reference snippets for every adapter live in [`examples/`](./examples). For
detailed, runnable examples of the SDK and the plugins, see
[`synqronlabs/corbie-examples`](https://github.com/synqronlabs/corbie-examples).

## Development

Requires `@corbie-js/mail` 2.x (`>=2.0.0 <3`).

```sh
pnpm install
pnpm run check   # format, lint, typecheck, test, build
```

## Structure

```
packages/
  react/       @corbie-js/react
  vue/         @corbie-js/vue
  handlebars/  @corbie-js/handlebars
```

## License

Apache-2.0. See [LICENSE](./LICENSE) and [NOTICE](./NOTICE).
