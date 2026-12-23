import Link from "next/link";
import { db, label } from "@/lib/db";
import { flags, MOVES } from "@/lib/rules";
export const dynamic = "force-dynamic";

const rank = (f: string[]) => !f.length ? 4 : f[0].startsWith("Next step") ? 0
  : f[0].startsWith("Closing") ? 1 : f[0].startsWith("No activity") ? 2 : 3;

export default async function Today() {
  const { data, error } = await db().from("deals").select("*").order("next_step_due");
  if (error) throw error;
  const deals = data.map((d) => ({ ...d, f: flags(d) }));
  const urgent = deals.filter((d) => d.f.length).sort((a, b) => rank(a.f) - rank(b.f));
  const card = (d: (typeof deals)[number]) => (
    <Link key={d.id} href={`/deals/${d.id}`}
      className={`mb-2 block rounded border p-3 ${d.f.length ? "border-l-4 border-l-red-500" : ""}`}>
      <b>{d.address}</b> · {d.seller_name} · {label(d.stage)}
      {d.f.length > 0 && <div className="text-sm text-red-600">{d.f.join(" · ")}</div>}
      {d.next_step && <div className="text-sm">Next: {d.next_step} ({d.next_step_due})</div>}
    </Link>
  );
  return (
    <main>
      <h1 className="mb-2 text-xl font-bold">Needs attention ({urgent.length})</h1>
      {urgent.map(card)}
      <h2 className="mt-6 text-xl font-bold">All deals by stage</h2>
      {Object.keys(MOVES).map((s) => (
        <details key={s} className="mt-2">
          <summary className="capitalize">{label(s)} ({deals.filter((d) => d.stage === s).length})</summary>
          {deals.filter((d) => d.stage === s).map(card)}
        </details>
      ))}
    </main>
  );
}