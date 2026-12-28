# AGENTS.md

## Read first

| Before you... | Read |
| --- | --- |
| change how modules talk to each other | `docs/architecture/arc42.md`, section 5 |
| replace a library, a database or a provider | the ADRs in `docs/adr/` |

## Boundaries

- A file in `src/<module>/domain/` never imports a file in `infrastructure/`. The other direction is allowed.
- A file outside a module only imports the `index.ts` of that module.
- `domain/` never imports a database client, a provider SDK or an HTTP library. It uses an interface that `infrastructure/` implements.

## Propose an ADR

Stop and propose an ADR in `docs/adr/`, with the status `proposed`, before you:

- start using an external service, like Stripe or a database, even without a new package
- add a package that the whole project will use
- replace a service or a package with another one
- add, merge or split a module

A small addition, like a shared helper, does not need an ADR.

## Before you finish

Run these checks in this order. All of them must pass.

| Check | Command | If it fails |
| --- | --- | --- |
| Types | `npm run typecheck` | Fix the type. Do not use `any` or `@ts-ignore` to hide the error. |
| Architecture | `npm run arch` | Change the import, not `.dependency-cruiser.cjs`. |
| Tests | `npx vitest run` | Fix the code. Do not delete, skip or weaken a test. |

If you think that a rule or a test is wrong, explain why and ask. Do not work around it.

## Never

- Never edit an accepted ADR. Write a new one that replaces it.
- Never move, rename or delete a module without an accepted ADR.
- Never write a secret (API key, password, token) in the code, the logs or a commit.
