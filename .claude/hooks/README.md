# Hooks

Hooks are shell commands that run at lifecycle events. They're how you encode rules the agent can't violate, instead of hoping the agent remembers them.

The events you'll use most:

| Event | When it fires | What it's good for |
|-------|--------------|-------------------|
| `SessionStart` | Every new conversation | Rebuilding a state file (PULSE.md), printing the current branch, warming context |
| `PreToolUse` | Before a tool runs | Blocking dangerous edits, warning about likely mistakes, requiring approval |
| `PostToolUse` | After a tool runs | Logging, auto-formatting, running a typecheck |
| `Stop` | End of conversation | Saving a session log, writing a memory entry |

## How they're wired

In `settings.json`:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Write",
        "hooks": [
          { "type": "command", "command": "node .claude/hooks/pre-route-grep.js" }
        ]
      }
    ]
  }
}
```

The `matcher` filters which tool calls trigger the hook. `"Write"` means any Write tool call.

The command receives the tool input as JSON on stdin. It can:

- Exit 0 → proceed normally
- Exit 2 → block the tool call and show the stderr message to the agent
- Print to stdout → the agent sees it as additional context

## The starter hook

`pre-route-grep.example.js` — when the agent is about to write a new API route file (`app/api/**/route.ts`), the hook greps the codebase for similar route names and warns if a similar route already exists. This is a guardrail against the most common waste in any Next.js codebase: duplicate routes.

Rename it to `pre-route-grep.js` to activate. Edit the route-detection regex to match your framework.

## Anti-pattern

Encoding policy in CLAUDE.md alone. Memory and instructions are aspirational. Hooks are enforced. If a rule matters, hook it.
