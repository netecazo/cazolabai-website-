---
description: Strict second-pass scoring of outputs/revenue-agent-demo.md, rewrite weak sections, write outputs/final-video-brief.md
argument-hint: (optional) path to a different demo file
---

# Revenue Agent review (second pass)

**File to review:** $ARGUMENTS (if blank, use `outputs/revenue-agent-demo.md`)

You are the coordinator.

## Step 0: Pre-flight check (stop if anything is missing)
1. The file to review must exist. If it doesn't, stop and tell the user to run `/revenue-run` first. Never score a file that isn't there.
2. `offer-architect`, `conversion-system-builder` and `content-angle-strategist` must exist in `.claude/agents/`. If any are missing, list them and stop.
3. **Do not edit the reviewed file.** It stays as the original for comparison.

## Step 1: Score (1-5, strict)
A 4 means "I'd publish this as is." For every score, give one sentence of reasoning and quote, word for word, the weakest line that held the score back.

**offer-architect scores:**
1. Specificity of audience
2. Urgency of pain
3. Believability of the promise
4. Strength of the unique mechanism

**conversion-system-builder scores:**
5. Lead magnet pull
6. Natural sales path (video → lead magnet → emails → offer)

**content-angle-strategist scores:**
7. Under-15-minute video viability

**Show the user the scorecard as a table before doing anything else.**

## Step 2: Rewrite
For every item scored below 4, the same agent that scored it rewrites the linked sections. It must return the full rewritten copy, not a summary. Then it re-scores the rewritten section, using the same strict rules and quoting the new weakest line.

## Step 3: Write `outputs/final-video-brief.md`
1. Before/after scorecard (a table showing the old score, new score and weakest line for each item)
2. The final brief, with the rewritten sections in place

## Style for the final brief
- Tighter, more premium, more direct. Shorter than the original.
- Sounds like a creator who understands AI systems, not someone listing AI tools. Explain how the system works and what it produces, not which apps it uses.
- Use specific numbers, examples and outcomes instead of adjectives.
- No hype words and no "AI will save you time" filler.

Finish by telling the user the file path, which scores moved, and any item still below 4 (and why).
