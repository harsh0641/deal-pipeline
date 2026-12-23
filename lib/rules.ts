export type Stage = "lead"|"evaluating"|"offer_made"|"negotiating"|"under_contract"|"closed"|"dead";

export const MOVES: Record<Stage, Stage[]> = {
  lead: ["evaluating", "dead"],
  evaluating: ["offer_made", "dead"],
  offer_made: ["negotiating", "under_contract", "dead"],
  negotiating: ["offer_made", "under_contract", "dead"],
  under_contract: ["negotiating", "closed", "dead"],
  closed: [],
  dead: [],
};

const STALE_DAYS: Partial<Record<Stage, number>> = {
  lead: 2, evaluating: 5, offer_made: 3, negotiating: 3, under_contract: 7,
};

export type Deal = {
  stage: Stage;
  next_step_due: string | null;
  closing_date: string | null;
  last_activity_at: string;
};

const days = (from: string, to: Date) =>
  Math.floor((to.getTime() - new Date(from).getTime()) / 86400000);

export const canMove = (from: Stage, to: Stage) => MOVES[from].includes(to);

// Reasons are listed in priority order
export function flags(d: Deal, now = new Date()): string[] {
  const limit = STALE_DAYS[d.stage];
  if (limit === undefined) return [];
  const today = now.toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
  const out: string[] = [];
  if (d.next_step_due && d.next_step_due < today) out.push("Next step overdue");
  if (d.closing_date && days(today, new Date(d.closing_date)) <= 7) out.push("Closing soon or past due");
  const idle = days(d.last_activity_at, now);
  if (idle >= limit) out.push(`No activity for ${idle} days`);
  if (!d.next_step_due) out.push("No next step");
  return out;
}