# Architecture document (arc42)

One living document per system. It explains what the system does, how it is built, and why.
We use a light version of [arc42](https://arc42.org), with seven of its twelve sections.

## When to use it

Use it when:

- we need to explain our architecture and decisions to every stakeholder
- the system will live for a long time, even if one person builds it

It is not worth it for a small or short-lived project, such as a prototype. A README and a few ADRs are enough.

## Sections

| No. | Section | Question it answers |
| --- | --- | --- |
| 1 | Introduction and goals | What does the system do, for whom, and what matters most? |
| 3 | Context and scope | Who or what exchanges data with the system? |
| 4 | Solution strategy | What are the main choices, and why? |
| 5 | Building block view | What is the system made of, and why is it organized this way? |
| 8 | Crosscutting concepts | Which rules apply everywhere? |
| 9 | Architecture decisions | Which decisions did we make, and are they still valid? |
| 11 | Risks and technical debt | What could go wrong, and which shortcuts must we fix? |

We keep the official arc42 numbers, so the numbering has gaps on purpose. Add a missing section when the project needs it.

## How to use it

1. Copy [`template.md`](template.md) into your project, for example as `docs/architecture/architecture.md`.
2. Replace every `{...}` with your own content, and delete the examples you do not need.
3. Start with sections 1 and 3. Fill in the others as you make decisions.
4. Keep it short: respect the size given at the top of each section.
5. Update it in the same pull request as the code it describes.

For help with a section, see the [cheatsheet](cheatsheet.md) or the [arc42 documentation](https://docs.arc42.org/home/).
