# architecture-kit

A practical toolkit for describing, deciding and tracing software architecture — built for teams where coding agents write much of the code and humans own the design.

It gathers, in one place, the artefacts an architect reaches for on every project:

| Artefact | What it is for | Format |
| --- | --- | --- |
| **Architecture Decision Records** | Record each non-trivial decision: context, options, decision, consequences. | [MADR](https://adr.github.io/madr/) |
| **Architecture document** | One living document per system: goals, constraints, context, building blocks, cross-cutting concepts, decisions, risks. | Lightweight [arc42](https://arc42.org) |
| **C4 diagrams as code** | System context, containers and components, versioned with the code. | [Structurizr DSL](https://docs.structurizr.com/dsl) (Mermaid also fine) |
| **Fitness functions** | Automated checks that an architectural property still holds, e.g. "module A never imports module B". | [dependency-cruiser](https://github.com/sverweij/dependency-cruiser) |
| **Agent instructions** | Tell coding agents which boundaries, layers and conventions they must respect. | `AGENTS.md` |

## Status

Early days. The kit is being built as part of a year-long "developer to software architect" learning path; templates land here as they are used on real exercises (architecture katas, open-source reverse-engineering, side projects).

## Layout

```text
architecture-kit/
├── adr/
│   └── template.md            # MADR template
├── arc42/
│   └── template.md            # arc42, light: sections 1, 3, 4, 5, 8, 9, 11
├── c4/
│   └── workspace.dsl          # Structurizr DSL example (context + containers)
├── fitness/
│   ├── .dependency-cruiser.cjs # rules on imports
│   └── example/               # tiny shop that respects them
├── agents/
│   └── AGENTS.md              # boundaries and conventions for coding agents
└── katas/                     # worked architecture katas using the templates
```

Folders are added as their templates are written; anything listed above but missing is on its way.

## How to use it

1. **Copy what you need** into your project (usually `docs/architecture/`): the ADR template, the arc42 skeleton, the DSL workspace.
2. **Pick at most three driving characteristics** (performance, availability, evolvability…) and write them at the top of the arc42 document. Every later decision is judged against them.
3. **Write an ADR for every non-trivial decision**, numbered (`0001-use-postgres.md`), never edited after acceptance — supersede it with a new one instead.
4. **Draw C4 level 1 and 2** in the DSL; render with Structurizr (see [`c4/`](c4/README.md)):
   ```bash
   docker run -it --rm -p 127.0.0.1:8080:8080 -v "$PWD/c4:/usr/local/structurizr" structurizr/structurizr local
   ```
5. **Turn boundaries into fitness functions** with dependency-cruiser and run them in CI (see [`fitness/`](fitness/README.md)):
   ```bash
   cp path/to/architecture-kit/fitness/.dependency-cruiser.cjs .
   npm install --save-dev dependency-cruiser typescript
   npx depcruise src --config .dependency-cruiser.cjs
   ```
6. **Copy [`AGENTS.md`](agents/AGENTS.md) to the root of your project** (see [`agents/`](agents/README.md)) so the boundaries in your ADRs are respected in the code they write.

## Principles

- **No decision without a record.** If it was worth arguing about, it is worth an ADR.
- **Diagrams are code.** Versioned, reviewed and diffed like everything else.
- **Properties are tested, not hoped for.** A boundary without a fitness function will erode.
- **Specify, then verify.** Humans write the constraints and acceptance criteria; agents implement; humans review as architects.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
