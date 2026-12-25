# AI Log
 
## Tools I used
Claude (claude.ai) for planning, schema, code, UI design. I set up the accounts, ran the, debugging, code, deployed it and tested it.
 
## Three prompts that mattered
(Summaries; exact wording is in the history.)
1. **Scope:** I shared the Track 2 brief to define stages and attention rules, then built on the proposal.
2. **Data:** I shared the sample property records to shape the schema and seed data, then ran and checked both.
3. **Design:** I asked for a minimal, premium real estate UI and rejected earlier versions until it was clearer and more refined.
4. 
 
## Where the AI was wrong
- Its SQL missed table grants. Seeding failed with "permission denied" (42501), and adding the grants fixed it.
- Its pages clashed with my Next.js Cache Components setting. The build error exposed this, and I turned the setting off.
 
## How I verified the work
I ran the 4 Vitest tests and production builds, and manually checked notes, next steps and stage moves.
 
## How I worked with AI
AI drafted most of the code and proposed the design rules. I ran each step, reported failures, gave product and UI feedback and applied the fixes. On a team, I would not ship AI-written database or security changes without review.
 
## Full history
https://claude.ai/share/c4bec7eb-c0fc-470e-be6c-84c0080bf9a3
 