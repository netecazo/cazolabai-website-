# Build notes

## Glossary
- **Subagent / agent**: a helper AI with one fixed job, defined by a file in `.claude/agents/`. A coordinator hands it work and it hands back results.
- **Coordinator**: the main Claude session that runs the agents in order and assembles their output.
- **Agent memory file**: notes an agent keeps between runs. Should hold lessons, never finished work.
- **Branch**: a separate saved version of the project, so changes can be reviewed before they go live.
- **Slash command**: a saved prompt you run by typing `/name` in Claude Code. Lives in `.claude/commands/`.
- **$ARGUMENTS**: placeholder in a slash command that gets replaced by whatever you type after the command name.
- **Commit / push**: save a snapshot of changes (commit) and upload it to GitHub (push).

## Files
- `.claude/agents/conversion-system-builder.md` - instructions for the conversion-system builder agent agent 4: lead magnet, CTA, emails, friction check; scores items 5-6 in review. Edit only to change how that agent behaves.
- `.claude/agents/market-signal-researcher.md` - agent 1: researches demand and audience, returns a sourced Market Signal Brief. Only agent allowed to search the web.
- `.claude/agents/offer-architect.md` - agent 2: builds positioning, offer, ladder, mechanism, proof and objections; scores items 1-4 in review.
- `.claude/agents/content-angle-strategist.md` - agent 3: title, hook, retention map, screen-recording beats; scores item 7 in review.
- `.claude/commands/revenue-run.md` - the `/revenue-run` command: runs the four agents on an idea and writes `outputs/revenue-agent-demo.md`. Edit to change the steps or output sections.
- `.claude/commands/revenue-review.md` - the `/revenue-review` command: scores the demo, rewrites weak parts, writes `outputs/final-video-brief.md`. Edit to change scoring criteria or style.
- `build-notes.md` - this learning log.

## Still missing
- `business-brief.md` - optional business brief the agents read alongside your idea.

## Commands
- Run the agent team: `/revenue-run <your idea>`
- Score and polish the result: `/revenue-review`
- Save and upload changes: `git add . && git commit -m "message" && git push`
