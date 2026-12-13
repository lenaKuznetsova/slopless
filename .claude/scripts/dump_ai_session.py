import argparse
import json
import os
import re
from pathlib import Path
from xml.sax.saxutils import unescape


def transcripts():
    claude = Path(os.getenv("CLAUDE_CONFIG_DIR", Path.home() / ".claude"))
    codex = Path(os.getenv("CODEX_HOME", Path.home() / ".codex"))
    yield from (claude / "projects").glob("*/*.jsonl")
    for name in ("sessions", "archived_sessions"):
        yield from (codex / name).rglob("*.jsonl")


def visible_text(content):
    if isinstance(content, str):
        return content
    return "\n".join(
        part["text"] for part in content or []
        if part.get("type", "").lower() == "text" and isinstance(part.get("text"), str)
    )


def markdown_field(name, value):
    label = name.replace("-", " ").replace("_", " ").capitalize()
    separator = "\n\n" if "\n" in value else " "
    return f"**{label}:**{separator}{value}" if value else ""


FIELD = re.compile(r"<([\w-]+)>(.*?)</\1>", re.S)


def envelope_fields(text):
    fields = []
    rest = text.strip()
    while match := FIELD.match(rest):
        fields.append(match.groups())
        rest = rest[match.end():].lstrip()
    return fields if not rest else []


def decoded(value):
    return unescape(value, {"&quot;": '"', "&apos;": "'"})


def claude_user_message(body):
    envelope = body.strip()
    visible = []
    if envelope.startswith("<task-notification>") and envelope.endswith("</task-notification>"):
        fields = envelope_fields(envelope.removeprefix("<task-notification>").removesuffix("</task-notification>"))
        if any(name == "task-id" for name, _ in fields):
            for name, value in fields:
                if name in {"task-id", "tool-use-id", "output-file", "usage", "note"}:
                    continue
                value = decoded(value)
                visible.append(value if name in {"summary", "result"} else markdown_field(name, value))
            return "Task notification", "\n\n".join(filter(None, visible))
    elif envelope.startswith(("<command-", "<local-command-", "<bash-")):
        fields = envelope_fields(envelope)
        names = {name for name, _ in fields}
        is_input = bool(names & {"command-name", "bash-input"})
        if is_input or (fields and all(name.startswith(("local-command-", "bash-")) for name in names)):
            command = dict(fields).get("command-name", "").removeprefix("/")
            for name, value in fields:
                if name == "command-message" and value == command:
                    continue
                visible.append(value if name in {"command-name", "command-args", "bash-input"} else markdown_field(name, value))
            return "User" if is_input else "Command output", "\n\n".join(filter(None, visible))
    return "User", body


MISSING_PROMPT = "_Exact prompt unavailable in the transcript._"


def claude_messages(record, calls, agents):
    kind = record["type"]
    content = (record.get("message") or {}).get("content")
    parts = [{"type": "text", "text": content}] if isinstance(content, str) else content or []
    result = record.get("toolUseResult")
    result = result if isinstance(result, dict) else {}
    for part in parts:
        block = part.get("type")
        if kind == "assistant" and block == "tool_use":
            name, args, key = part["name"], part["input"], part["id"]
            if name in {"Agent", "Task"}:
                resume = args.get("resume")
                agent_type = args.get("subagent_type") or ("type unavailable" if resume else "general-purpose")
                label = " · ".join(filter(None, (agent_type, args.get("name"), args.get("description"))))
                label = agents.get(resume, label)
                calls[key] = label, name
                if args.get("name"):
                    agents[args["name"]] = label
                yield f"Subagent prompt — {label}", args.get("prompt") or MISSING_PROMPT
            elif name == "SendMessage":
                label = agents.get(args.get("to") or args.get("recipient"))
                prompt = args.get("message") or args.get("content")
                if label and isinstance(prompt, str):
                    calls[key] = label, name
                    yield f"Subagent prompt — {label}", prompt
        elif kind == "user" and block == "tool_result":
            key = part.get("tool_use_id")
            if key not in calls:
                continue
            label, name = calls[key]
            agent_id = result.get("agentId") or result.get("asyncAgentId")
            if agent_id:
                agents[agent_id] = label
            if not part.get("is_error") and (
                name == "SendMessage" or result.get("status") == "async_launched" or result.get("isAsync")
            ):
                continue
            text = visible_text(result.get("content") or part.get("content"))
            if text:
                direction = "error" if part.get("is_error") else "reply"
                yield f"Subagent {direction} — {label}", text
        elif block == "text" and part.get("text"):
            text = part["text"]
            if kind == "user":
                role, body = claude_user_message(text)
                if role == "Task notification":
                    envelope = text.strip().removeprefix("<task-notification>").removesuffix("</task-notification>")
                    fields = dict(envelope_fields(envelope))
                    task = decoded(fields["task-id"])
                    call = calls.get(decoded(fields.get("tool-use-id", "")))
                    label = call[0] if call else agents.get(task)
                    if label or decoded(fields.get("summary", "")).startswith('Agent "'):
                        if not label:
                            label = "type unavailable"
                            body = MISSING_PROMPT + "\n\n" + body
                        agents[task] = label
                        yield f"Subagent reply — {label}", body
                        continue
            else:
                role, body = "Assistant", text
            if not record.get("isMeta") and record.get("toolUseResult") is None:
                yield role, body


def dialogue(path):
    messages = []
    turn = []
    legacy = []
    calls = {}
    agents = {}
    date = model = ""
    with path.open(encoding="utf-8") as source:
        for line in source:
            if not line.strip():
                continue
            record = json.loads(line)
            kind = record.get("type")
            data = record.get("payload") or {}
            if kind == "session_meta":
                date = data.get("timestamp", "")
            elif kind == "turn_context":
                model = data.get("model", model)
            elif kind == "event_msg":
                event = data.get("type")
                if event == "task_started":
                    messages.extend(turn or legacy)
                    turn.clear()
                    legacy.clear()
                elif event == "item_completed":
                    item = data["item"]
                    role = {"UserMessage": "User", "AgentMessage": "Assistant"}.get(item["type"])
                    if role:
                        text = visible_text(item["content"])
                        if text:
                            turn.append((role, text))
                elif event in ("user_message", "agent_message") and data.get("message"):
                    legacy.append(("User" if event == "user_message" else "Assistant", data["message"]))
            elif kind in ("user", "assistant") and not record.get("isSidechain"):
                message = record.get("message") or {}
                entries = list(claude_messages(record, calls, agents))
                if entries:
                    date = date or record.get("timestamp", "")
                    model = message.get("model", model)
                    messages.extend(entries)
    messages.extend(turn or legacy)
    return date, model, messages


def session_id(path):
    match = re.search(r"[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}$", path.stem)
    return match[0] if match else path.stem


def run():
    parser = argparse.ArgumentParser()
    parser.add_argument("--session", help="Transcript path or session ID")
    parser.add_argument("--current", action="store_true", help="Stop before the current user request")
    parser.add_argument("--title")
    parser.add_argument("--directory", type=Path, default=Path("/tmp/slopless/sessions/dump-ai-session"))
    args = parser.parse_args()

    selected = args.session
    if args.current and not selected:
        selected = next((os.environ[k] for k in (
            "CLAUDE_CODE_SESSION_ID", "CLAUDE_SESSION_ID", "CODEX_THREAD_ID", "CODEX_SESSION_ID"
        ) if os.environ.get(k)), None)
    if not selected:
        parser.error("Supply --session with a transcript path or ID.")
    path = Path(selected).expanduser()
    if not path.is_file():
        matches = [p for p in transcripts() if session_id(p) == selected]
        if len(matches) != 1:
            parser.error("No unique transcript for this ID. Supply the transcript path.")
        path = matches[0]
    date, model, messages = dialogue(path)
    if args.current:
        cutoff = next((i for i in reversed(range(len(messages))) if messages[i][0] == "User"), None)
        if cutoff is None:
            parser.error("Current user request not found in transcript.")
        messages = messages[:cutoff]
    if not messages:
        parser.error("No visible dialogue in the selected range.")

    identifier = session_id(path)
    title = " ".join((args.title or identifier).splitlines())
    slug = re.sub(r"[^\w-]+", "-", title.lower()).strip("-")[:80] or identifier
    args.directory.mkdir(parents=True, exist_ok=True)
    base = args.directory / slug
    for number in range(1, 10000):
        output = base.parent / (f"{base.name}.md" if number == 1 else f"{base.name}-{number}.md")
        try:
            fd = os.open(output, os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o600)
        except FileExistsError:
            continue
        with os.fdopen(fd, "w", encoding="utf-8") as stream:
            stream.write(f"# {title}\n\n" + " · ".join(filter(None, (date, model, identifier))) + "\n")
            for role, body in messages:
                stream.write(f"\n**{role}:**\n\n{body}\n")
        print(output)
        return
    parser.error("No unused output filename.")


if __name__ == "__main__":
    try:
        run()
    except (OSError, ValueError) as error:
        raise SystemExit(str(error)) from error
