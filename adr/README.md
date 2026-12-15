# Architecture Decision Records

An Architecture Decision Record (ADR) captures one architecture decision: the problem, the options we weighed, the one we chose, and what it costs us.
We use [MADR 4.0.0](https://adr.github.io/madr/), as decided in [ADR-0001](0001-use-madr-for-architecture-decisions.md).

## What needs an ADR

Write an ADR when a decision meets at least one of these:

- It is expensive to undo (a database, a framework, a public API contract).
- It affects more than one module, service or team.
- There were at least two serious options.
- It touches security, personal data, costs, or a driving architecture characteristic.

Examples that need one: choosing PostgreSQL for bookings, splitting the app into modules, adopting events between two services.

Examples that do not: naming a variable, fixing a bug, upgrading a patch version of a library.

When in doubt, write a minimal ADR: it takes ten minutes.

## Naming and numbering

- File name: `NNNN-title-with-dashes.md`, for example `0002-use-postgresql-for-bookings.md`.
- `NNNN` is four digits, the next free number in this folder. A number is never reused, even for a rejected ADR.
- The title is lowercase, uses dashes, and states the decision, not only the topic: `use-postgresql-for-bookings`, not `database`.

## Minimal or full template

| Use | When |
| --- | --- |
| [`adr-template-minimal.md`](adr-template-minimal.md) | The decision is easy to undo, stays inside one module, and the choice is clear. |
| [`adr-template.md`](adr-template.md) | Any one of: expensive to undo, crosses modules, or several serious options to compare. |

In both cases:

- Keep the front matter (`status`, `date`, `decision-makers`).
- Add a **Decision Drivers** section if the choice is not obvious: the outcome must follow from it.
- List at least one **Bad** consequence. A decision without a cost has not been examined.

## Statuses

| Status | Meaning |
| --- | --- |
| `proposed` | Written and open for discussion in a pull request. |
| `accepted` | Decided. It may not be implemented yet. |
| `rejected` | Discussed and turned down. Kept to record why. |
| `deprecated` | No longer applies, and nothing replaces it. |
| `superseded by ADR-NNNN` | Replaced by a newer ADR. |

## Changing a decision

An accepted ADR is never rewritten. To change a decision:

1. Write a new ADR that explains the new decision and links to the old one in **More Information**.
2. In the old ADR, change only the status to `superseded by ADR-NNNN`.

The only edits allowed on an accepted ADR are its status, links, and typos.

## Writing a new ADR

1. Copy the right template into this folder.
2. Rename it with the next number and a title that states the decision.
3. Fill it in, with `status: proposed` and today's date.
4. Open a pull request with the ADR, and the code it shapes if there is any.
5. Once the pull request is approved, set `status: accepted` in the same pull request, then merge it.

A reviewer checks that the ADR follows this page.
