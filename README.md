# Deal Pipeline
Helps a real estate agent see which deals are slipping, and lets his manager see the pipeline without asking.

**Live URL:** https://deal-pipeline-roan.vercel.app/
**Track:** 2, Agent Deal Pipeline
**Video walkthrough:** ADD LINK

## The problem
Daniel juggles about 30 deals across spreadsheets, texts and sticky notes, so follow-ups get missed. Priya can't see where deals stand without asking him.

## What I built
1. **Today:** deals needing attention, with the reason for each.
2. Open a deal to set a next step, move its stage or add a note.
3. **Pipeline:** count, list value and stuck deals by stage.

## Key decisions
See [DECISION_LOG.md](DECISION_LOG.md).
- Stale limits depend on stage (2 to 7 days).
- Overdue next steps rank first.
- No login; Today and Pipeline are open views for this demo.

## Architecture
Next.js on Vercel, with server actions writing to Supabase Postgres. Rules are in `lib/rules.ts`. Cost at this scale: $0 on free tiers.

## Running locally
Requires Node 22+ and a Supabase project.

1. `git clone https://github.com/harsh0641/deal-pipeline.git`
2. `cd deal-pipeline` and `npm install`
3. Run `supabase/schema.sql` in the Supabase SQL Editor.
4. Create `.env.local` with `SUPABASE_URL` and `SUPABASE_SECRET_KEY`.
5. `node --env-file=.env.local scripts/seed.mjs` (this wipes existing deals)
6. `npm run dev`

## Tests
`npx vitest run`: stage moves, healthy deals, overdue and stale flags, closed deals.

## AI usage
See [AI_LOG.md](AI_LOG.md) and the exported history linked there.

## Known limitations
- No authentication: anyone with the URL can edit.
- A deal update and its history entry are not saved in one transaction.
- Single agent only.
- Closing-date flags and server actions have no automated tests.
- Seed dates are relative to the seeding day, so more deals go stale over time.
<<<<<<< Updated upstream
- A free Supabase project can pause after inactivity.
=======
- A free Supabase project can pause after inactivity.
>>>>>>> Stashed changes
