---
description: Run the four-agent Revenue Agent team on a video idea and write outputs/revenue-agent-demo.md
argument-hint: <your video or business idea, in one or two sentences>
---

# Revenue Agent run

**Idea for this run:** $ARGUMENTS

You are the coordinator. Run the agent team below in order. Do not solve this as one generic response.

## Step 0: Pre-flight check (stop if anything is missing)
1. If no idea was given above, stop and ask for one.
2. Check that these agent files exist in `.claude/agents/`:
   `market-signal-researcher.md`, `offer-architect.md`, `content-angle-strategist.md`, `conversion-system-builder.md`.
   If any are missing, list them, stop, and ask how to proceed. Never fake an agent's work yourself.
3. Read `business-brief.md` if it exists. The brief plus the idea above are "the brief" for every agent. If it doesn't exist, use the idea alone and say so in the final file.

## Rules for every agent
- Pass each agent the brief plus the full output of every earlier agent, not a summary.
- Each agent must return its full, final output to you, word for word. If one returns only a summary, send it back.
- Agent memory files are for lessons only. Never store deliverables there.
- Every claim about the market needs a source. If web search is unavailable, mark the claim "unverified". Never invent a citation.

## Step 1: market-signal-researcher
Return a Market Signal Brief: demand pattern, audience psychology, opportunity score (1-10, with reasoning) and strategic recommendation. Every claim gets a source.

## Step 2: offer-architect
Use the brief plus the Market Signal Brief. Return the Offer Architecture: positioning, core offer, offer ladder, proof requirements and objection map.

## Step 3: content-angle-strategist
Use the brief, the Market Signal Brief and the Offer Architecture. Return the strongest YouTube title, the best hook, a retention map and screen-recording beats.

## Step 4: conversion-system-builder
Use the chosen video concept and the Offer Architecture. Return the lead magnet, in-video CTA, a 5-email follow-up sequence (full copy) and a friction check showing where viewers drop off before becoming leads.

**After each agent finishes, give the user a 3-line summary of what it produced before moving on.**

## Step 5: Coordinator write-up
If an agent's output is weak, improve it first and record what you changed.

Write `outputs/revenue-agent-demo.md` with these sections:
1. Executive summary
2. Final recommended title
3. Why the topic should work
4. The offer behind the video
5. The unique mechanism
6. 14-minute screen-recording structure (timestamps)
7. Lead magnet
8. CTA
9. 5-email follow-up sequence (full copy)
10. What the creator must show on screen to make the video credible
11. What to remove because it feels generic
12. Coordinator changes: what you improved in each agent's output, and why

## Quality bar
- No generic AI advice and no "AI will save you time" filler.
- Every section must connect to attention, leads, revenue or leverage.
- Use specific numbers, examples and outcomes instead of adjectives.

Finish by telling the user the file path and the one weakest section, so they know where to push next.
