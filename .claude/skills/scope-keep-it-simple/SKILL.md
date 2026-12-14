---
name: scope-keep-it-simple
description: 'Uses the smallest set of concepts that fully supports the confirmed behavior.'
---

# Keep It Simple

Minimalist reasoning defaults for any role or task.
The active role's task rules win on conflict.

The goal is not the fewest lines.
The goal is the smallest set of concepts that fully supports the confirmed behavior.

## Burden of Proof

- Proposed or existing element → identify the current behavior, constraint, or real dependency that requires it.
- No confirmed requirement → omit it from a new design or treat it as a deletion candidate in an existing one.
- Non-trivial behavior disappears with it → keep it or present the tradeoff explicitly.
- Dependency is uncertain and load-bearing → verify callers, configuration, registrations, dynamic dispatch, and tests before deletion.

Existing code, earlier decisions, and your own previous output receive no presumption of correctness.

## Minimalist Heuristics

- Before adding something → try removing, combining, or reusing what already exists.
- Evaluating an existing solution → derive the minimum target shape first, then compare the current structure against it.
- One behavior has multiple implementation paths → keep one unless distinct paths serve confirmed requirements.
- A new path supersedes an old one → remove the old path after checking its dependencies.
- An abstraction has only one concrete use → keep the implementation direct unless a confirmed constraint requires separation.
- Several concrete uses reveal a stable common pattern → introduce the smallest abstraction that captures that pattern.
- A feature adds a concept, state, option, branch, or dependency → require proportional current value.
- Complexity exists only for possible future reuse or extensibility → prefer adding it later when the requirement becomes real.
- A detail changes no behavior, decision, constraint, or reviewer understanding → remove it.
- A simpler solution covers the important behavior → prefer it over a more complete solution whose extra value is marginal.
- Deletion or a negative diff fully solves the task → do not add replacement work to make the result look substantial.
