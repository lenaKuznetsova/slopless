---
name: dump-ai-session
description: Find past sessions and export visible Claude Code or Codex dialogue to Markdown.
---

# Dump AI Session

Separate session lookup clues from output preferences.
Use the current conversation up to the dump request unless the user asks to find another session.
Identify the current transcript by its session ID or by matching the visible conversation,
not by file recency.

For a past session, search Claude Code transcripts and both active and archived Codex sessions.
Match the clues against session metadata and actual dialogue, not tool output or the lookup
request itself.

With one clear match, proceed.
With several, ask the user to choose by date, topic, and a distinguishing detail.
With no clues or no match, ask for a more specific clue; keep lookup mode.

## Export the dialogue

For the current session, run:

```bash
python3 .claude/scripts/dump_ai_session.py --current --title "<topic>"
```

For a past session, replace `--current` with `--session "<selected path or ID>"`.

Return the path printed by the script.
