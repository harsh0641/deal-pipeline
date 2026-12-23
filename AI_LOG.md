# AI Log

## Tools I used
- Claude (claude.ai chat): planning, database schema, application code, UI design and debugging.
- ui-ux-pro-max skill: installed in the project. [Say what you used it for, or "not used".]

## Three prompts that mattered
1. I pasted the Track 2 brief. Goal: define stages and rules. I used the proposed stages, stale limits and attention order.
2. I shared sample property records. Goal: a schema and seed data. I ran both and fixed the permission error that followed.
3. I asked for a minimal, premium real estate design inspired by New Western. I rejected the earlier versions and moved to a white and black editorial layout.

## Where the AI was wrong
- The SQL left out table grants. The seed script failed with "permission denied" (42501), and adding grants to service_role fixed it.
- The screens used `export const dynamic`, which clashed with Cache Components in my Next.js version. The build error showed it, and I turned that setting off.
- It assumed Tailwind was processing styles. The page was unstyled and the terminal showed "Unknown at rule: @theme". Installing and configuring the PostCSS plugin fixed it.
- Its first version ignored "Dead" with no reason, with no message. Its own review flagged this, and I added an error message.

## How I verified the work
- 4 Vitest tests on stage moves and attention flags.
- `npm run build` to catch type and build errors.
- Manual checks of notes, next steps, stage moves and persistence.
- [Add only what you did: phone, private window, redeploy, hand-checked totals.]

## What I did without AI
[Write this yourself: choices you made, code you read or changed. On a team, what would you not trust AI to do?]

## Full history
[Share link or file path to the exported chat]