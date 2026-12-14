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

## Replace the default instructions (optional)

The `scope-*`, `voice-*`, and `wf-*` skills are designed to replace the behavioral parts of the default
system prompt. Installing them doesn't remove the defaults. If both are active, they can conflict.
For example, `wf-approval` asks the model to wait for your approval, while the default instructions
may tell it to start editing right away.

To use skills for behavior, start with a short base prompt. Keep only the instructions you always
want, including any tool guidance and safety rules you rely on. The settings below replace the
**whole default prompt**, not just its behavioral instructions.

### Claude Code

Write your base prompt in `.claude/claude_sys_prompt.md`. Start a new conversation from the project root:

```sh
claude --system-prompt-file .claude/claude_sys_prompt.md
```

Use [`--system-prompt-file`](https://code.claude.com/docs/en/cli-reference#system-prompt-flags),
not `--append-system-prompt-file`, which keeps the defaults.

### Codex

Write your base prompt in `.codex/codex_sys_prompt.md`. Add this line at the top of
`.codex/config.toml`, before any section headers:

```toml
model_instructions_file = "codex_sys_prompt.md"
```

Start a new Codex session. [Project configuration](https://developers.openai.com/codex/config-basic/)
loads only in trusted projects. [`model_instructions_file`](https://developers.openai.com/codex/config-reference/)
replaces the built-in model instructions.

In either tool, invoke the skills you want for the task. For example, combine `scope-thinking` with
`wf-approval` to have the model weigh alternatives and ask before making changes.

## Contributing

Pull requests are not merged directly; the author carries accepted changes over by hand.

## License

[MIT](LICENSE)
