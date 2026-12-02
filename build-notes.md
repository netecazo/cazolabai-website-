# Build notes

## Glossary
- **Subagent / agent**: a helper AI with one fixed job, defined by a file in `.claude/agents/`. A coordinator hands it work and it hands back results.
- **Coordinator**: the main Claude session that runs the agents in order and assembles their output.
- **Agent memory file**: notes an agent keeps between runs. Should hold lessons, never finished work.
- **Branch**: a separate saved version of the project, so changes can be reviewed before they go live.
- **Commit / push**: save a snapshot of changes (commit) and upload it to GitHub (push).

## Files
- `.claude/agents/conversion-system-builder.md` - instructions for the conversion-system builder agent (lead magnet, CTA, emails, friction check). Edit only to change how that agent behaves.
- `build-notes.md` - this learning log.

## Still missing
- `business-brief.md` - the business brief the agents read.
- `.claude/agents/market-signal-researcher.md`, `offer-architect.md`, `content-angle-strategist.md` - the other three agents.

## Commands
- Save and upload changes: `git add . && git commit -m "message" && git push`
