# arc42 cheatsheet

Short reminders for filling in the template, one block per section.
Summarised from the [arc42 documentation](https://docs.arc42.org/home/).

## 1.3 Stakeholders

**In one line:** list everyone who matters first; their expectations decide what you document, and in how much detail.

**Why:** a stakeholder you forgot is a nasty surprise later.

**Who to list:** any person, role or organisation that must:

- know the architecture
- be convinced by it
- work with it, or with the code
- use its documentation in their work
- make decisions about the system or its development

**Form:** one table.

| Role | Name | Expects from the architecture and its docs |
| --- | --- | --- |
| *Developer* | *…* | *Know where new code goes without breaking a boundary* |
| *Operator* | *…* | *Know how to deploy, monitor and restart the system* |

*Example rows are ours, not from arc42.*

Source: [arc42, section 1](https://docs.arc42.org/section-1/)
