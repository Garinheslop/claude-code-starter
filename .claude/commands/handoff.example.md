Produce a Session Handoff document for this conversation.

The handoff is for the next session (could be me tomorrow, could be a teammate) to pick up where this one left off without having to read this entire conversation.

Gather state from:

1. `git status` — what's uncommitted
2. `git log --oneline -10` — what's been shipped in this session
3. `git diff --stat` — scope of uncommitted changes
4. The conversation above — what we were working on, what's blocked, what's decided

Produce the handoff in this exact format:

```
## Session Handoff — <today's date>

### Completed this session
- <bullet — one line per shipped item, with commit hash if applicable>

### In progress
- <task name, % done, files touched, what's left>

### Blocked
- <blocker, what was tried, options to unblock>

### Critical context
- <anything the next session needs to know that isn't in the code or git history>

### Suggested next action
- <one concrete first move>
```

Notes:
- Be honest about % complete. If something was started but not really tested, say 30%, not 90%.
- Skip sections that are empty rather than writing "N/A".
- No fluff. The next session will read this in 60 seconds; make every line earn its place.

After producing the handoff, save it to `docs/handoffs/<YYYY-MM-DD>-<short-slug>.md` and commit it.

$ARGUMENTS
