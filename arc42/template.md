# {System name}: architecture
<!-- Light arc42: sections 2, 6, 7, 10 and 12 are left out on purpose. Add them when the project needs them. -->

## 1. Introduction and goals
<!-- Size: one page at most -->

### 1.1 Purpose
<!-- Size: 3 to 5 sentences -->

- What problem does this system solve, and for whom?
- What are the three to five most important things it must do?
- Where are the detailed requirements? {link}

### 1.2 Quality goals
<!-- Size: one table, 6 rows at most -->

Pick at most three goals, most important first. When two goals conflict, the higher one wins.
Write one row per scenario: a goal can have several.

| Priority | Quality goal | Scenario | Why |
| -------- | ------------ | -------- | --- |
| 1        | {e.g. performance}  | {What must happen, in which situation? Make it checkable, e.g. "a 100 kB file is checked in under 10 seconds"} | {Which requirement or stakeholder demands it?} |
| 2        |                     | | |
| 3        |                     | | |

- Which goals did you consider but leave out, and why?

### 1.3 Stakeholders
<!-- Size: one table, 3 to 6 rows -->

- Who must know, approve, build, run or make decisions about this architecture?
- What does each of them need from the architecture and its documentation?

| Role | Name | Contact | Expectations |
| --- | --- | --- | --- |
| {e.g. developer} | {person or team} | {team channel} | {e.g. know where new code goes without breaking a boundary} |

## 3. Context and scope
<!-- Size: one diagram and two short tables -->

### 3.1 Business context

- Who or what exchanges data with the system (users, other systems)?
- What does each neighbor send, and what does it get back?

```mermaid
flowchart LR
    neighbor1([Neighbor 1])
    neighbor2([Neighbor 2])
    system[System]

    neighbor1 -- input --> system
    system -- output --> neighbor1
    neighbor2 -- input --> system
    system -- output --> neighbor2
```

| Neighbor | Input (to the system) | Output (from the system) |
| --- | --- | --- |
| {e.g. customer} | {e.g. an order} | {e.g. an order confirmation} |
| {e.g. payment provider} | {e.g. a payment status} | {e.g. a payment request} |

### 3.2 Technical context

- Through which channel does each exchange go (protocol, format)?

| Neighbor | Channel | Carries |
| --- | --- | --- |
| {e.g. customer} | {e.g. website, HTTPS} | {e.g. order, order confirmation} |
| {e.g. payment provider} | {e.g. REST API over HTTPS} | {e.g. payment request} |
| {e.g. payment provider} | {e.g. webhook over HTTPS} | {e.g. payment status} |

## 4. Solution strategy
<!-- Size: one table, 3 to 5 rows -->

- What are the main technology decisions, and why?
- Which architectural or design patterns are used?
- How is each quality goal from section 1.2 achieved?

| Quality goal | Scenario | Solution approach | Details |
| --- | --- | --- | --- |
| {e.g. reliability} | {e.g. a customer who clicks "Pay" twice is charged only once} | {e.g. an idempotency key on every payment request, because clicks and retries can send it twice} | {link to the ADR or section} |

## 5. Building block view
<!-- Size: one diagram and one table per level, 3 to 7 blocks each -->

- Why is the system split into these blocks, and what is the benefit?
- Are all the blocks of a level at the same level of abstraction?
- Which blocks are worth opening at level 2, and what is the benefit?

### 5.1 Level 1: white box of the whole system

```mermaid
flowchart LR
    neighbor1([Neighbor 1])
    neighbor2([Neighbor 2])

    subgraph system[System]
        blockA[Block A]
        blockB[Block B]
        blockC[Block C]
    end

    neighbor1 --> blockA
    blockA --> blockB
    blockA --> blockC
    blockC --> neighbor2
```

Contained black boxes:

| Building block | Responsibility | Code |
| --- | --- | --- |
| {e.g. orders} | {e.g. records orders and tracks their status} | {e.g. `src/orders/`} |
| {e.g. pricing} | {e.g. computes the price of an order, discounts included} | {e.g. `src/pricing/`} |
| {e.g. payments} | {e.g. charges customers through the payment provider} | {e.g. `src/payments/`} |

### 5.2 Level 2: white box of {block name}
<!-- Only for blocks that are important, risky or complex. Copy this part for each one. -->

```mermaid
flowchart LR
    blockA[Block A]
    neighbor2([Neighbor 2])

    subgraph blockC[Block C]
        partC1[Part C1]
        partC2[Part C2]
    end

    blockA --> partC1
    partC1 --> partC2
    partC2 --> neighbor2
```

Contained black boxes:

| Building block | Responsibility | Code |
| --- | --- | --- |
| {e.g. payment provider interface} | {e.g. hides which provider is used (Stripe, Adyen, PayZen)} | {e.g. `src/payments/provider.ts`} |

## 8. Crosscutting concepts
<!-- Size: one table, 3 to 8 rows -->

- Which rules must every building block follow?
- Which frameworks or vendors must be hidden behind an interface?
- How do we know that each rule is respected?

| Concept | Rule | How it is checked |
| --- | --- | --- |
| {e.g. money} | {e.g. amounts are integers in cents, never decimals} | {e.g. a `Cents` type and a unit test on rounding} |
| {e.g. errors} | {e.g. a refused payment is a result, a network failure is an exception} | {e.g. two tests with a fake payment provider: one refuses the card, one times out} |
| {e.g. concurrency} | {e.g. stock is checked and decremented in a single `UPDATE`, never read first and written later} | {e.g. an integration test: two customers buy the last item at the same time, only one succeeds} |

## 9. Architecture decisions
<!-- Size: one table, one row per ADR. The details stay in the ADR. -->

- Which decisions would be costly to change later?
- Which decisions have been superseded, and by which ADR?

| No. | Title | Status | Date |
| --- | --- | --- | --- |
| {e.g. [0001](link to the ADR)} | {e.g. Use PostgreSQL to store orders} | {e.g. accepted} | {YYYY-MM-DD} |
| {e.g. [0002](link to the ADR)} | {e.g. Use Axios for client HTTP requests} | {e.g. superseded by ADR-0003} | {YYYY-MM-DD} |
| {e.g. [0003](link to the ADR)} | {e.g. Use native fetch for client HTTP requests} | {e.g. accepted} | {YYYY-MM-DD} |

## 11. Risks and technical debt
<!-- Size: one table, 3 to 7 rows, most important first. -->

- What could go wrong, and what would it cost us?
- Which parts of the code will need refactoring once the MVP is done?
- Which shortcuts did we take to meet the deadline, and when will we fix them?

| Type | Description | Consequence | Priority | Action |
| --- | --- | --- | --- | --- |
| {e.g. Risk} | {e.g. Stripe may not answer} | {e.g. customers cannot pay} | {e.g. high} | {e.g. add a timeout and retry with an idempotency key} |
| {e.g. Risk} | {e.g. two customers buy the last item at the same time} | {e.g. both pay, but only one gets the item: we must refund the other} | {e.g. high} | {e.g. check and update the stock in one SQL statement} |
| {e.g. Debt} | {e.g. price rules copied into two modules to meet the deadline} | {e.g. the cart and the invoice can show different prices} | {e.g. medium} | {e.g. move the rules into one function with unit tests, next sprint} |
