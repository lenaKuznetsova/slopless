# slopless

Skills and subagents for Claude Code and OpenAI Codex.

| Path | Tool | Contents |
| --- | --- | --- |
| `.claude/skills/` | Claude Code | skills |
| `.claude/agents/` | Claude Code | subagents |
| `.codex/skills/` | Codex | skills |
| `.codex/agents/` | Codex | custom agents |
| `shared/`, `scripts/`, `docs/` in each | both | files that skills and agents load |
| `metadata.yaml` in each | both | catalog of skills and agents |

## Install

Copy `.claude/` (Claude Code) or `.codex/` (Codex) into the root of your project.

To take a single skill or agent, copy it to the same path in your project together with the files it refers
to by path.

There is no plugin: skills and agents use paths from the project root, so they work only inside a project.

## Contributing

Pull requests are not merged directly; the author carries accepted changes over by hand.

## License

[MIT](LICENSE)
