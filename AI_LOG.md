# AI Log

## Tools I used
Claude (claude.ai) for planning, schema, code, UI design and debugging. I set up the accounts, ran the code, deployed and tested it.

## Three prompts that mattered
(Summaries; exact wording is in the history.)
1. **Scope:** shared the Track 2 brief to define stages and attention rules. I built on the proposal.
2. **Data:** shared sample property records to shape the schema and seed data, then ran and checked them.
3. **Design:** asked for a minimal, premium real estate UI. I rejected earlier versions until it was clearer and more refined.

## Where the AI was wrong
- Its SQL missed table grants. Seeding failed with "permission denied" (42501); adding the grants fixed it.
- Its pages clashed with my Next.js Cache Components setting. The build error exposed it, and I turned the setting off.

## How I verified the work
Ran the 4 Vitest tests and production builds, and manually checked notes, next steps and stage moves.

## How I worked with AI
AI drafted most of the code and proposed the design rules. I ran each step, reported failures, gave product and UI feedback and applied the fixes. On a team, I would not ship AI database or security changes without review.

## Full history
[[Share link or transcript file](https://claude.ai/share/cb5a8f61-56e2-417d-9796-0cc17609ed91)]