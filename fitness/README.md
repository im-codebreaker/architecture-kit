# Fitness functions

A fitness function is an automatic test for an architecture rule. Here, [dependency-cruiser](https://github.com/sverweij/dependency-cruiser) reads the `import` lines of the code and checks four architecture rules, plus one that keeps the check itself reliable.

| Rule | What is forbidden | Why | Level |
| --- | --- | --- | --- |
| `no-circular` | A imports B, and B imports A, directly or through other files | You cannot change, test or move one without the other. | error |
| `domain-not-to-infrastructure` | A file in `domain/` imports a file in `infrastructure/` | Replacing Stripe with Adyen should not change the order rules. | error |
| `only-through-index` | A file imports another module without going through its `index.ts` | Renaming or splitting an internal file should not break other modules. | error |
| `no-orphans` | A file that nobody imports, and that imports nothing | Someone may fix or update it for nothing. | warning |
| `not-to-unresolvable` | An import that dependency-cruiser cannot find, such as an unknown `@/` alias | The other rules would ignore it without a word. | error |

An **error** makes the CI fail: these problems spread, and they cost more to fix later. A **warning** is only displayed: an unused file breaks nothing.

## Run the example

[`example/`](example) is a tiny online shop with two modules, `orders` and `pricing`.

```bash
cd fitness/example
npm install
npm run arch
```

```text
✔ no dependency violations found (9 modules, 11 dependencies cruised)
```

## See a rule fail

Add these two lines to `example/src/orders/domain/order.ts`, so that the domain uses Stripe directly:

```ts
import { StripePayments } from '../infrastructure/stripe-payments'
export const payments = new StripePayments()
```

`npm run arch` now fails:

```text
  error domain-not-to-infrastructure: src/orders/domain/order.ts → src/orders/infrastructure/stripe-payments.ts

x 1 dependency violations (1 errors, 0 warnings). 9 modules, 12 dependencies cruised.
```

The fix: `order.ts` imports only the `PaymentProvider` interface, `stripe-payments.ts` implements it, and `orders/index.ts` connects the two.

## Use it in your project

1. Copy `.dependency-cruiser.cjs` to the root of the project, next to `tsconfig.json`.
2. Install the tools: `npm install --save-dev dependency-cruiser typescript`
3. Run the check: `npx depcruise src --config .dependency-cruiser.cjs`
4. Break each rule once on purpose, to be sure that it is really reported.

The rules expect this layout. With other folder names, change the paths in the config, otherwise the rules match nothing and always pass:

```text
src/<module>/
├── index.ts          # the public door of the module
├── domain/           # business rules
└── infrastructure/   # database, payment provider, HTTP clients
```

> **Check the number of modules in the output.** Without a compatible TypeScript version, dependency-cruiser ignores the `.ts` files, displays `0 modules` and still exits with code 0.

### Path aliases with Vite

dependency-cruiser reads aliases such as `@/pricing` from the TypeScript config, not from `vite.config.ts`. In a project created with Vite, they are often declared in `tsconfig.app.json`:

```jsonc
"paths": { "@/*": ["./src/*"] }
```

Point the config to that file, otherwise every `@/` import is reported by `not-to-unresolvable`:

```js
tsConfig: { fileName: 'tsconfig.app.json' },
```

The rules do not change: `@/pricing` is allowed, and `@/pricing/domain/discounts` is rejected, in `.vue` files too.

## What the rules do not see

- **Packages and Node APIs.** `domain/` can still import `stripe` or `node:fs` directly.
- **Indirect imports.** `domain-not-to-infrastructure` only checks direct imports, not a path through another file.
- **Nested modules.** Only `src/<module>/` is checked, not `src/<group>/<module>/`.

## In CI

`.github/workflows/architecture.yml`:

```yaml
name: Architecture

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  fitness:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npx depcruise src --config .dependency-cruiser.cjs
```
