---
status: accepted
date: 2026-12-15
decision-makers: imcodebreaker
---

# Use MADR to record architecture decisions

## Context and Problem Statement

Every project we build makes architecture decisions: a database, a boundary between modules, a way to deploy. Today those decisions live in our heads, in chat messages or in commit messages.
A few months later nobody remembers which options were weighed or why one was chosen, and a coding agent working on the code has no way to know them at all.
The learning path behind this kit also asks for an ADR for every non-trivial decision.

How do we keep a short, versioned record of each decision, the options we rejected and the reasons behind the choice?

## Decision Drivers

* Short enough for small decisions, detailed enough for costly ones.
* Plain Markdown, versioned with the code and reviewed in pull requests.
* Readable by humans and by coding agents.
* Records the options we rejected and why, not only the one we chose.
* Makes the consequences explicit, the bad ones as well as the good.
* A known standard, with documentation and examples, so we do not invent our own format.

## Considered Options

* MADR (Markdown Architectural Decision Records), full and minimal templates
* Michael Nygard's ADR format (context, decision, status, consequences)
* Y-statements (one sentence per decision)
* No ADR: decisions stay in commit messages, issues and chat

## Decision Outcome

Chosen option: "MADR", because it is the only option that meets every decision driver: it is plain Markdown, it records rejected options and both good and bad consequences, and its two templates let an ADR be as short or as detailed as the decision deserves.

### Consequences

* Good, because each decision keeps its context, its alternatives and its reasons next to the code it shapes.
* Good, because coding agents can read the ADRs and respect past decisions instead of re-deciding them.
* Good, because the two templates let us match the depth of an ADR to the stakes of the decision.
* Bad, because the two templates mean we must choose one each time, and ADRs may not all have the same shape.
* Bad, because writing an ADR takes time and discipline, and an ADR whose status is not kept up to date becomes misleading.
* Neutral, because we need a written rule for choosing between the minimal and the full template.

### Confirmation

* Every ADR lives in `adr/`, is named `NNNN-short-title.md` and starts from one of the two MADR templates.
* `adr/README.md` states when to use the minimal template and when to use the full one.
* A pull request that makes a non-trivial decision includes its ADR; the review checks it.

## Pros and Cons of the Options

### MADR

* Good, because it is plain Markdown with a documented template and examples.
* Good, because it has a section for rejected options and for good and bad consequences.
* Good, because the minimal template keeps small decisions short.
* Bad, because the full template has many optional sections, which tempts us to fill them all.

### Nygard's format

* Good, because it is the original ADR format, short and widely known.
* Bad, because it has no section for the options that were rejected or for the drivers that decided.

### Y-statements

* Good, because a whole decision fits in one sentence.
* Bad, because one sentence leaves no room for several options, their trade-offs or the consequences.

### No ADR

* Good, because it costs nothing up front.
* Bad, because the reasons behind decisions are lost, so they get argued again or silently broken.

## More Information

* MADR 4.0.0: <https://adr.github.io/madr/>
* Michael Nygard, "Documenting Architecture Decisions" (2011): <https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions>
* Y-statements: <https://medium.com/olzzio/y-statements-10eb07b5a177>
* The rule for choosing a template is in [`adr/README.md`](README.md).
