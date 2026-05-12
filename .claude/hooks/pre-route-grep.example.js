#!/usr/bin/env node
// PreToolUse hook for the Write tool.
// When the agent is about to write a new API route, grep the codebase for
// similar route names and warn if a similar route already exists.
//
// Rationale: agents are good at writing new code, less good at noticing that
// a similar route already exists. This hook catches that before duplicate
// routes ship.
//
// Wire up in settings.json:
//   "PreToolUse": [{
//     "matcher": "Write",
//     "hooks": [{ "type": "command", "command": "node .claude/hooks/pre-route-grep.js" }]
//   }]

const { execSync } = require('node:child_process')
const path = require('node:path')

const readStdin = () => new Promise((resolve) => {
  let data = ''
  process.stdin.on('data', (chunk) => { data += chunk })
  process.stdin.on('end', () => resolve(data))
})

async function main() {
  const raw = await readStdin()
  let input
  try { input = JSON.parse(raw) } catch { process.exit(0) }

  const filePath = input?.tool_input?.file_path ?? ''
  // Adjust this regex to your framework. This one matches Next.js App Router.
  const isRoute = /\/app\/api\/.+\/route\.(ts|js)$/.test(filePath)
  if (!isRoute) process.exit(0)

  // Pull the route segment, e.g. /api/users/by-email/route.ts → "by-email"
  const parts = filePath.split('/')
  const lastSegment = parts[parts.length - 2] ?? ''
  if (!lastSegment) process.exit(0)

  let matches = ''
  try {
    matches = execSync(
      `grep -rl "${lastSegment}" app/api 2>/dev/null || true`,
      { encoding: 'utf8' },
    ).trim()
  } catch {
    process.exit(0)
  }

  if (!matches) process.exit(0)

  const lines = matches.split('\n').filter(Boolean)
  if (lines.length === 0) process.exit(0)

  // Don't block — warn. The agent may have a good reason to create the route.
  // But surface the existing matches so the agent considers reuse first.
  console.error(
    `Heads up: ${lines.length} existing file(s) in app/api reference "${lastSegment}":\n` +
    lines.map((l) => `  - ${l}`).join('\n') +
    `\n\nRead these before writing the new route. Consider reuse, extension, or renaming.`,
  )
  process.exit(0)
}

main().catch(() => process.exit(0))
