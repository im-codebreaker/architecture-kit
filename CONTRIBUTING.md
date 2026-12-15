# Contributing

Thanks for your interest. This kit is small on purpose: every template should earn its place by being used on a real exercise.

## What is welcome

- **Fixes and clarifications** to existing templates.
- **New templates or examples** (an ADR from a real decision, a kata write-up, a fitness-function rule) that follow the conventions below.
- **Issues** describing a gap: a decision you could not record well, a diagram you could not express, a boundary you could not enforce.

## Conventions

- **Markdown first.** Templates are plain Markdown; diagrams are Structurizr DSL or Mermaid, never images only.
- **One concern per file.** One ADR per decision, one kata per folder.
- **ADRs** follow MADR, are numbered `NNNN-short-title.md`, and are never rewritten once accepted: supersede them.
- **Keep templates short.** Prefer a prompt question ("What forces push towards this decision?") to a paragraph of explanation.
- **Plain English**, active voice, sentence case headings.

## Workflow

1. Open an issue first for anything bigger than a typo, so we agree on the shape.
2. Branch from `main`: `docs/<short-description>` or `feat/<short-description>`.
3. Use [Conventional Commits](https://www.conventionalcommits.org): `docs(adr): add template for supersession`.
4. Open a pull request that explains *why* the change helps an architect, not only what it changes.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
