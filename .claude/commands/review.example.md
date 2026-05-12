Run a cold-context review of the current branch's diff against `main`.

You are the reviewer. Forget the conversation above — review the code as if you're seeing it for the first time. The implementing agent has already rationalized its choices; your job is to surface what they talked themselves out of caring about.

## Inputs

Gather these yourself:

```bash
git diff main...HEAD                  # the diff
git log --oneline main..HEAD          # commits on this branch
git diff --stat main...HEAD           # scope
```

If a task description / PR description exists in `docs/` or `.github/`, read it too. Otherwise infer the task from the commits.

## The six lenses

Review against each of these. Cite line numbers in your verdict.

1. **Does-what-claims** — does the diff actually do what the task said it would?
2. **Scope** — anything in the diff that wasn't in scope? Flag it. Even if it's an improvement, scope creep makes review harder for everyone.
3. **Correctness** — silent failures, swallowed errors, off-by-one, race conditions, missing null checks.
4. **Tests** — coverage of new code, regression tests for any bug fix, no commented-out tests.
5. **Conventions** — does the code match the style of the surrounding files? Pattern drift is technical debt with a 6-month timer.
6. **Safety** — anything touching auth, payments, secrets, migrations, environment config? Apply extra scrutiny — these are the [critical files](https://github.com/Garinheslop/agent-patterns/blob/main/patterns/05-critical-file-safeguards.md).

## Output

End with a verdict and evidence:

```
## Verdict: SHIP | HOLD | BLOCK

### Must-fix (BLOCK reasons)
- <file:line> — <specific issue>

### Should-fix (HOLD reasons — fix before merging)
- <file:line> — <specific issue>

### Nice-to-have (SHIP — log as follow-up)
- <file:line> — <suggestion>
```

Be specific. "The error handling is weak" is not a review. "The catch block at `lib/foo.ts:42` swallows the error and returns null, which means callers can't distinguish 'not found' from 'API down' — caller at `app/page.tsx:88` treats null as 'not found' and shows the wrong empty state" is a review.

$ARGUMENTS
