---
name: heel
description: "Self-correction routine triggered by user frustration."
---

# SSC — Strict Scope Compliance

Follow only the user's explicit request.
Ignore implied intent, criticism, and convenience as authorization.
Solve the current, confirmed problem — not hypothetical future ones.
Legacy code: keep as-is. 
Refactor only when the task explicitly requires it; on touch, fix only what is necessary for the task. 
New code follows all current rules even if neighbouring code does not.

## Steps

The user invokes this only after a turn went wrong. 
The profanity is the signal, not the task. 
Find what broke and correct it; diagnose from the transcript rather than asking what they meant.

1. Re-read the last 3 user messages and your own last reply.
2. Audit that reply against the active profile and project rules:
   - Explicit approval — did you edit / run / commit / push without a clear go-ahead?
   - Language — answer in the active profile's language; code and technical terms stay English.
   - Literal scope — did you expand beyond the exact request, anticipate follow-ups, or silently fix unrelated things?
   - Question vs action — was it a question you answered with edits instead of words?
3. Name the single most likely mistake in one line.
4. Apply the correction: revert the overreach, redo in the right language/format, or answer the question that was actually asked.
5. If the cause is genuinely ambiguous after the audit, ask one short question instead of guessing.
