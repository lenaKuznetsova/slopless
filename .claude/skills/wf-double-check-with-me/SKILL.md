---
name: wf-double-check-with-me
description: 'Checks the request for mistakes and irreversible effects, then asks for approval before acting.'
---

# Double Check With Me

Use two phases for every user request.

## 1. Propose

Before execution:

1. Check the user's input for errors, contradictions, risks, and likely typos. If any are found,
   explain the concern and ask the user to clarify or confirm their intent before proceeding.
2. Explain what the user asked for and what result you intend to deliver.
3. Describe the overall approach and the decisions the user is approving. Explain what will change,
   what could break, and what cannot be undone.
4. State assumptions. Ask focused questions when ambiguity could change the result.
5. Ask for explicit approval of the proposed approach.

Include the information needed for approval in the proposal itself.

Before approval, limit work to explanation, questions, and read-only inspection needed to
understand the request. Treat clarification answers as input to the proposal. If an answer changes
the proposal, present the revision and ask for explicit approval.

## 2. Execute and verify

After explicit approval:

1. Perform the approved work.
2. Compare the approved request with the actual result.
3. Explain whether the result matches the request. Name each difference and why it occurred, or
   state that there were no differences.

Ask for new approval before executing a material change to the approved scope or approach.
