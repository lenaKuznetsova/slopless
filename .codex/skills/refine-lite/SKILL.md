---
name: refine-lite
description: Quick text cleanup
---

# Refine Lite — Text Polish

Output in English unless the user explicitly requests another language.

## Input Resolution

1. `/refine-lite <text>` — use `<text>` directly.
2. No argument — polish the user's last message.
3. Neither — ask the user for the text.

## Rules (apply in order)

1. Convert prohibitions to positive instructions
   - "don't use complex words" → "use simple, everyday words"
   - "never exceed 500 words" → "use at most 500 words"
   - If inversion changes meaning — keep the original.
2. Improve formatting — break dense text into numbered steps or bullets; group related instructions;
   add blank lines between logical sections. Preserve logical order and relationships.
3. Tighten wording — drop filler ("please note that", "it should be noted", "basically"); one line > paragraph when meaning is clear; cut duplicate instructions.
4. Fix ambiguity — keep "make it better" / "do it properly" as-is. Only fix when intended meaning is obvious from context.

## Output Format

Output the polished text directly — no headers, no "Changes" section, no wrappers. Just the clean result, ready to copy.

## Self-Verification

Before output, compare the result with the source. Confirm that rules 1–4, including their exceptions,
and the language requirement are satisfied without changing the meaning. Correct any mismatch before responding.

## Out of scope

- Add roles, context, or constraints.
- Rewrite intent, requirements, or logical relationships.
- Build an execution plan.
- Ask clarifying questions — `/refine-lite` just polishes what's given.

## Example

Input:
> don't forget to add error handling and don't use any external libraries and make sure you don't leave any functions without docstrings, also the code shouldn't be longer than 100 lines

Output:
```
- Add error handling
- Use only standard library (no external dependencies)
- Add docstrings to every function
- Keep total code at most 100 lines
```
