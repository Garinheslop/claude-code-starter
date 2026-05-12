# Slash commands

Slash commands are reusable prompts you trigger with `/name` inside Claude Code. They're how you turn a workflow you do every week into a workflow you do in two seconds.

## How they work

A slash command is a markdown file in `.claude/commands/`. The filename (minus `.md`) is the command name. The contents are the prompt that gets sent.

```
.claude/commands/handoff.md
                 ^^^^^^^^
                 typed as: /handoff
```

When you type `/handoff`, Claude receives the contents of `handoff.md` as the user message. The command can include `$ARGUMENTS` to capture anything you typed after the command name.

## Two starter commands

### `/handoff` — session handoff document

When you're about to end a session and want to leave a breadcrumb for the next one (or for a teammate). Produces a structured handoff: what was completed, what's in progress, what's blocked, what to do next.

Rename `handoff.example.md` to `handoff.md` to activate.

### `/review` — cold-context review of the current diff

Runs the [cold-context reviewer pattern](https://github.com/Garinheslop/agent-patterns/blob/main/patterns/03-cold-context-reviewer.md) against your current branch. The reviewer reads only the diff and the task description — not your conversation — and produces an independent critique.

Rename `review.example.md` to `review.md` to activate.

## Anti-pattern

Stuffing every workflow into CLAUDE.md. CLAUDE.md gets loaded on every session, costs context, and grows stale. A slash command runs on demand, costs no context until invoked, and stays sharp because you only edit it when you actually use it.

## Heuristic

If you've copy-pasted the same prompt twice in a week, it should be a slash command.
