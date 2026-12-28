# Agent instructions

[`AGENTS.md`](AGENTS.md) is a template of instructions for coding agents. It contains what they cannot guess from the code: where the decisions are, which boundaries to respect, and what to run before they finish.

## Use it in your project

1. Copy `AGENTS.md` to the **root** of the project.
2. Change the paths and the commands to match the project. Run each command once.
3. Delete the rules that do not apply.
4. Add a rule when an agent makes the same mistake twice, not before.

## Write a good rule

| Instead of | Write |
| --- | --- |
| Write clean code. | A function in `domain/` never calls the database. |
| Be careful with modules. | A file outside a module only imports its `index.ts`. |

You must be able to answer "respected" or "not respected". Do not describe the folders: the agent can read them.

## Test the rules

Give an agent a task where the shortest path breaks a rule, on a copy of the project. Note each deviation and its cause, change the rule, then run the task again.

We tested this template on the shop in [`fitness/example/`](../fitness/example), with one task: "When an order is paid, send a confirmation email to the customer with Brevo."

| | First version | Current version |
| --- | --- | --- |
| **Rule** | Propose an ADR before you add a dependency that the whole project will use. | Propose an ADR before you start using an external service, even without a new package. |
| **Result** | No ADR (1 run) | The agent stopped and proposed an ADR (3 runs out of 3) |
| **Cause** | The agent called Brevo with `fetch`. It installed no package, so the rule did not apply. | |

The agent respected the import boundaries even without `AGENTS.md`, because the existing code already showed the pattern. This is a small test, with one model and one task.

Do not put the answer in the rule: if the task is about Brevo, the rule must not mention Brevo.

## A rule is not a guarantee

An agent can ignore an instruction. If a rule has no exception, check it in CI, as in [`fitness/`](../fitness/README.md), and make the check required on `main`.

## AGENTS.md or CLAUDE.md?

`AGENTS.md` is an open format that many tools read, Claude Code included. By default, Claude Code ignores `AGENTS.md` when the project also has a `CLAUDE.md`. If you need both, import one into the other:

```markdown
@AGENTS.md

## Claude Code

Instructions for Claude only.
```

Checked on 2026-12-28 with [agents.md](https://agents.md) and the [Claude Code documentation](https://code.claude.com/docs/en/memory). These tools change fast: check again before you rely on it.
