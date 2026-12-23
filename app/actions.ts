
"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { canMove, type Stage } from "@/lib/rules";

async function save(id: string, patch: object, note: string) {
  const s = db();
  const a = await s
    .from("deals")
    .update({ ...patch, last_activity_at: new Date().toISOString() })
    .eq("id", id);

  if (a.error) throw a.error;

  const b = await s.from("activities").insert({
    deal_id: id,
    note,
  });

  if (b.error) throw b.error;

  revalidatePath("/", "layout");
}

const text = (f: FormData, k: string) =>
  String(f.get(k) ?? "").trim();

export async function addNote(id: string, f: FormData) {
  if (text(f, "note")) {
    await save(id, {}, text(f, "note"));
  }
}

export async function setNext(id: string, f: FormData) {
  const step = text(f, "step"),
    due = text(f, "due"),
    closing = text(f, "closing");

  if (!step || !due) return;

  await save(
    id,
    {
      next_step: step,
      next_step_due: due,
      ...(closing && { closing_date: closing }),
    },
    `Next step: ${step} (due ${due})${closing ? `, closing ${closing}` : ""}`,
  );
}

export async function move(id: string, f: FormData) {
  const to = text(f, "to") as Stage,
    reason = text(f, "reason");

  const { data, error } = await db()
    .from("deals")
    .select("stage")
    .eq("id", id)
    .single();

  if (error) throw error;

  if (to === "dead" && !reason) {
    redirect(`/deals/${id}?error=reason`);
  }

  if (!canMove(data.stage, to)) return;

  const ended = to === "dead" || to === "closed";

  await save(
    id,
    {
      stage: to,
      ...(ended && { next_step: null, next_step_due: null }),
      ...(to === "dead" && { dead_reason: reason }),
    },
    `Moved from ${data.stage} to ${to}${to === "dead" ? `: ${reason}` : ""}`,
  );

  redirect(`/deals/${id}`);
}
