# Decision Log

## The user and the problem
Daniel, a real estate agent with about 30 live deals, misses follow-ups because information is scattered. Success: he knows what to do each morning, and his manager Priya sees status without asking.

## Five decisions
1. **Decision:** Six forward stages plus Dead. **Options:** fewer, broader stages; more detailed ones. **Why:** each stage matches a different action and waiting time.
2. **Decision:** Stale limits by stage (lead 2, evaluating 5, offer 3, negotiating 3, contract 7 days). **Options:** one limit for all. **Why:** a new lead cools faster than a signed contract.
3. **Decision:** Today view ranks overdue, closing soon, stale, then no next step. **Options:** sort by value or stage. **Why:** missed commitments need action first.
4. **Decision:** Next.js server actions with Supabase, secret key on the server only. **Options:** separate API server; database access from the browser. **Why:** less to build and no key exposed.
5. **Decision:** Host on Vercel. **Options:** Render, a self-managed server. **Why:** deploys on each push and is free at this scale.

## Assumptions
- One agent and one manager. More agents would need logins and deal ownership.
- List price stands in for deal value. If Priya cares about offer price or profit, pipeline totals must change.
- The stale limits are estimates and should be checked with real agents.

## What I cut
Login, creating new deals, search and filters, AI-drafted messages and conversion rates. The core flow mattered more in 24 hours.

## What broke
- npm peer conflict installing Vitest: added a newer @types/node.
- Seed failed with permission denied: added table grants.
- Build error from Cache Components: turned it off.
- Styles missing: configured Tailwind's PostCSS plugin.
- Live link asked for a Vercel login: used the production domain.

## Hosting and cost
Vercel and Supabase Postgres, $0 per month on free tiers. With 1,000 users, the first problem is no authentication or data separation. Next, pages load all deals at once and would need pagination.

## If I had one more week
1. Login and roles, to protect data.
2. Save each update and its history entry in one transaction, so history stays accurate.
3. Create-deal form and search, for daily use.