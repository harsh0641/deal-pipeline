import { expect, test } from "vitest";
import { canMove, flags, type Deal } from "./rules";

const now = new Date("2026-12-23T18:00:00Z");
const ok: Deal = { stage: "lead", next_step_due: "2026-12-24", closing_date: null, last_activity_at: "2026-12-23T12:00:00Z" };

test("stage moves", () => {
  expect(canMove("lead", "evaluating")).toBe(true);
  expect(canMove("lead", "closed")).toBe(false);
  expect(canMove("dead", "lead")).toBe(false);
});

test("healthy deal has no flags", () => {
  expect(flags(ok, now)).toEqual([]);
});

test("overdue and stale deal", () => {
  const d = { ...ok, next_step_due: "2026-12-22", last_activity_at: "2026-12-20T12:00:00Z" };
  expect(flags(d, now)).toEqual(["Next step overdue", "No activity for 3 days"]);
});

test("closed deals are never flagged", () => {
  expect(flags({ ...ok, stage: "closed", next_step_due: null }, now)).toEqual([]);
});