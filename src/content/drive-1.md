---
drive: 1
status: published
publishedAt: 2026-05-06
readingMinutes: 6
author: "AM Consulting"
title: "One Week. Zero Human-Written Code. Here Is What We Actually Learned."
dek: "We needed Hebrew transcription at the quality our work demanded. Nothing on the market cleared the bar. So we built it — in seven days, with zero human-written code, to three non-negotiable standards. Here is what that taught us."
hookToNext: "Next — the team that actually did the building. None of them are human."
---

## The Problem — And the Claim Behind This Build

We needed Hebrew transcription at a quality our work demanded. Not a rough
pass. Not something we would have to fix manually afterward. Professional-grade
output, reliable enough to build a real workflow around.

Nothing on the market fully covered it. We evaluated what existed honestly.
The tools were close. Some were impressive. None cleared the bar. We were
left with a choice: accept the gap and work around it, or close it ourselves.

We chose to build — in one week, with zero human-written code.

That constraint was not a stunt. It was a test of a belief: that AI will not
take our occupation. It may take our tasks. It will not replace the people
who know how to direct it. The distinction matters more than most discussions
about AI acknowledge. According to McKinsey's research on AI and the future
of work, "people will remain vital to make [AI] work effectively and do what
machines cannot" — not because AI is weak, but because guiding it well
requires exactly the kind of judgment machines cannot yet replicate. The
human role is not disappearing. It is moving upstream.

This build was our attempt to prove that in practice.

---

## How We Built It — The Constraints We Refused to Drop

We gave ourselves three non-negotiables from day one, and we treated them as
architecture requirements, not aspirations.

**Security built to current industry standards.** Not patched in after the
fact. Not deferred to a second sprint. Designed in from the first prompt,
because retrofitting security into a system that was not built for it is a
different problem — and a harder one.

**Cloud-agnostic architecture.** No vendor lock-in. Portable by design, so
the system can run wherever it needs to without requiring a rebuild. We are
not interested in being tied to a single provider's pricing decisions or
deprecation timelines.

**Built to scale.** An architecture that grows with the user base — not one
that works today and becomes a liability the moment it succeeds. Scalability
is not something you add. It is something you design for.

On top of those, the operational constraint: one week, one hundred percent
AI-written code. No manual lines, no exceptions. These limits forced real
decisions at every turn. It is easy to build quickly when you ignore
security. It is easy to build securely when you have unlimited time. We gave
ourselves neither exit, and that pressure was the point.

---

## What We Learned — The Two Skills That Separated Good Output from Great

Two lessons came out of this build that we had not fully anticipated.

**Architectural knowledge is still the differentiator.** AI made
architectural mistakes throughout the build. It chose the wrong patterns for
the application's needs — approaches that looked correct at a glance but
would have created real problems at scale. Our engineer had to identify
those mistakes, explain to the AI precisely why they were wrong, and
redirect it toward the right solution. Stack Overflow's engineering blog put
the underlying problem plainly: "You can't catch hallucinations without
domain expertise." That sentence describes our experience exactly. The skill
did not disappear when we handed generation to the AI. It moved upstream.
Knowing what good architecture looks like was what gave our engineer
authority over the tool — not the other way around.

**Context engineering is the level above prompt engineering.** The context
window is the AI's working memory — everything it can see at once when
generating a response. What goes in matters as much as what stays out.
Managing that window deliberately — giving the AI the right information at
the right moment, and removing the noise that degrades output — was one of
the highest-leverage skills in the entire build. Most public conversation
about AI still focuses on how to phrase a request. That is the wrong level.
The deeper question is what the AI knows when it generates, not just what
you asked it.

---

## What Is Coming Next

The stack for this build: Claude Code for initial brainstorm and high-level
design, Google AI Studio for the frontend — which produced meaningfully
better UI results than Claude — and Cursor paired with Claude Code for the
development phase, with Cursor managing file navigation across the codebase
and Claude Code handling generation.

That is the surface. In Article 2, we go deeper. The actual build was run by
an AI agent team — not a single model, but a coordinated system of agents
each with a defined role. We will show how that team was structured, why it
behaves differently from off-the-shelf tools, and what the engineer's real
responsibilities looked like throughout.

The point of this series is not to celebrate AI. It is to document what
human direction over AI actually looks like — and to make the case that
directing it well is the skill worth building right now.

---

*Sources:*
- *McKinsey Global Institute — [Agents, Robots, and Us: Skill Partnerships in the Age of AI](https://www.mckinsey.com/mgi/our-research/agents-robots-and-us-skill-partnerships-in-the-age-of-ai)*
- *Stack Overflow Blog — [Mind the Gap: Closing the AI Trust Gap for Developers](https://stackoverflow.blog/2026/02/18/closing-the-developer-ai-trust-gap/)*
