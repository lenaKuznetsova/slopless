---
name: git-diff-description
description: Describe code changes by default, or application functionality changes when requested, between branches or tags
---

# Git Diff Description
Describe a selected diff read-only, for a standalone report or as material for another operation.

## Input
Target and source branches or tags. If not provided: source=current branch, target=master.

## Modes

- **Code** — default for an unspecified change description or an explicit request about code changes.
  Describe implementation changes: logic, structure, interfaces, and configuration. Include refactoring
  even when application behavior is unchanged. Use technical names when they explain the change.
- **Functionality** — when the user asks what changed in application functionality or behavior.
  Describe changed scenarios, rules, results, and limitations, not how the code implements them.
  Include a technical change only through its supported effect on application behavior.

If both perspectives are requested, use both modes with separate result sections. A request for release-note
wording or merge-request text does not by itself select Functionality or authorize release or publication work.

## Procedure
1. Inspect the working tree with `git status --short --untracked-files=all`. If the source is the current
   branch and tracked files have staged or unstaged changes, ask whether to commit them or ignore them for
   this comparison, and wait for the answer. Otherwise note any uncommitted changes as excluded and continue.
   - **Commit:** have Git perform the authorized commit through `wh-commit`; if already running as Git,
     use `wh-commit` directly. Treat this as a separate operation before the read-only comparison.
     Recheck the working tree after the commit; if changes remain, ask again.
   - **Ignore:** leave the changes untouched and exclude them from both the diff and the context used to
     explain it. Do not stash, discard, or stage them.
2. Resolve target and source to commit IDs after handling that choice. Unless the user requests another
   comparison, compare their committed snapshots directly with `git diff <target-commit> <source-commit>`;
   do not substitute the merge base for the target. Do not inspect the commit history.
3. Read the context from those same committed revisions, not the working tree. For Functionality, establish
   the previous and resulting behavior from the implementation and relevant configuration or documentation.
   A rename or file move alone does not establish a behavioral change. Describe what the compared versions
   implement, not what has been deployed or observed in production.
4. Before including a GitLab file-diff link, verify that the file belongs to the MR diff
   with `git diff --name-only <target>...<source>`, using the MR's actual target and source.

## Rules
- Do not describe tests and documentation changes in detail.
- Group changes by their purpose rather than file path.
- Prioritize changes by their impact on implementation in Code mode or application behavior in Functionality
  mode, not by the number of changed lines or files.
- State supported changes and material limits on what the comparison establishes. Do not invent behavioral
  effects or add advice, review remarks, or unrelated questions.

## Result

When supplying another operation, pass the findings as source material; that operation
controls the final publication format.

### Standalone Change List

For a standalone report, write in English. Open with one sentence naming the overall direction, then present
the most important changes first. Explain each major change in enough detail to show what changed, the
relevant previous state, and the resulting effect within the selected mode. Scale the explanation to the
change's significance rather than imposing a fixed sentence limit. Use descriptive headings where useful.

Combine minor changes into one short closing sentence instead of listing each cosmetic or mechanical edit.
When both modes are requested, separate Code and Functionality and apply this structure within each section.

If the selected mode has no changes, state that directly instead of adding empty sections or unrelated changes.
Distinguish no functional change from insufficient evidence to determine a behavioral effect; state any such
limitation with the affected item or in place of an unsupported change list. Nothing follows the result.
