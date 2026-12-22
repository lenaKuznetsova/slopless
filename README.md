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

> [!WARNING]
> **Don’t give AI agents write access to production.** If they need production data, use read-only
> credentials. A skill like `wf-ask-me-first` asks the model to wait. It can’t prevent a write.

## Replace the default instructions (optional)

The `scope-*`, `voice-*`, and `wf-*` skills are designed to replace the behavioral parts of the default
system prompt. Installing them doesn't remove the defaults. If both are active, they can conflict.
For example, `wf-ask-me-first` asks the model to wait for your approval, while the default instructions
may tell it to start editing right away.

**Review the defaults before replacing them.** Both options below replace the whole default prompt.
You may also lose safeguards, such as a reminder to ask before deleting files. Keep the tool guidance
and safety rules you rely on in your base prompt. If you’re unsure what you’d lose, keep the defaults.

### Claude Code

Write your base prompt in `.claude/claude_sys_prompt.md`. Start a new conversation from the project root:

```sh
claude --system-prompt-file .claude/claude_sys_prompt.md
```

Use [`--system-prompt-file`](https://code.claude.com/docs/en/cli-reference#system-prompt-flags),
not `--append-system-prompt-file`, which keeps the defaults.

### Codex

Write your base prompt in `.codex/codex_sys_prompt.md`. **Codex rejects empty files and files that
contain only whitespace.** You can keep a useful rule from the default prompt. For example:

```text
Never revert changes you didn't make unless the user explicitly asks you to.
```

Add this line at the top of `.codex/config.toml`, before any section headers:

```toml
model_instructions_file = "codex_sys_prompt.md"
```

Start a new Codex session. [Project configuration](https://developers.openai.com/codex/config-basic/)
loads only in trusted projects. [`model_instructions_file`](https://developers.openai.com/codex/config-reference/)
replaces the built-in model instructions.

In either tool, invoke the skills you want for the task. For example, combine `scope-think-it-through` with
`wf-ask-me-first` to have the model weigh alternatives and ask before making changes.

Use `scope-focus-on-the-hard-part` with Astra when it understands the task but keeps working around
the hardest part. The skill puts that part first and evaluates the plan and each change against the
original goal. It does not change the workflow.
([Claude Code](.claude/skills/scope-focus-on-the-hard-part/SKILL.md) ·
[Codex](.codex/skills/scope-focus-on-the-hard-part/SKILL.md))

## Contributing

Pull requests are not merged directly; the author carries accepted changes over by hand.

## License

[MIT](LICENSE)
