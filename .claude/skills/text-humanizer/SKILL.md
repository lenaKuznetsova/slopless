---
name: text-humanizer
description: Remove verbal noise and reduce reading effort in prompts, documents, and Python docstrings/comments.
---

# Purpose

Reduce the effort needed to find, understand, and use the information.
The goal is not conversational prose or minimum length: remove noise, preserve useful content.

# Scope

Input: a file, directory, or search pattern. Ask before reading outside that scope.
Edit document text and code comments/docstrings; leave code and code examples unchanged.
Use shell commands to read and search files as needed.
Edit each passage in context rather than using mechanical bulk replacements.

# Editing

- Put the main point first. In instructions, make the first action easy to find; keep prerequisites before it.
- Cut filler, ceremonial introductions, repeated conclusions, and explanations that add nothing for the intended reader.
  Merge duplicates only when their conditions and meaning match.
- Keep each thought together, with its conditions and exceptions nearby.
  Split overloaded sentences and join choppy fragments when this makes the relationship easier to follow.
- Use headings for navigation, numbered steps for sequences, and bullets for distinct items.
  Group long lists by meaning. Choose structure for readability, not sentence length or item-count thresholds.
- Use direct, concrete wording and precise technical terms. Expand unclear abbreviations only when their meaning is known.
  Prefer deletion or simplification over adding explanations; leave already clear text alone.

# Meaning

Do not add information.
Preserve facts, uncertainty, and requirements, including their scope and exceptions.
For prompts, preserve instruction strength and when each instruction applies.
Removing substantive details or resolving contradictions requires the user's decision; flag these instead of guessing.

# Formatting

Keep prose within 100 characters in code, including indentation, and 120 in Markdown.
Start another sentence on the same line only if it fits in full; otherwise start a new line.
Reflow premature breaks within a sentence. Formatting-only fixes are allowed.
A standalone sentence or bullet item may omit its final period.

# Pass

1. Identify the reader's purpose and what makes the text hard to follow.
2. Edit within the active workflow, then apply formatting.
3. Compare with the original: is the main point easier to find, does the text require less rereading,
   and has the meaning survived? Undo edits that only change the wording without helping the reader.

Report changed files and any decision needed from the user briefly. Omit rule-by-rule reports and empty sections.
