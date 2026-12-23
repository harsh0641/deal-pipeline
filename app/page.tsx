import Link from "next/link";
import { db, label, money } from "@/lib/db";
import { flags, MOVES } from "@/lib/rules";
export const dynamic = "force-dynamic";

const rank = (f: string[]) => !f.length ? 4 : f[0].startsWith("Next step") ? 0
  : f[0].startsWith("Closing") ? 1 : f[0].startsWith("No activity") ? 2 : 3;
const small = "text-[11px] uppercase tracking-[0.2em]";

export default async function Today() {
  const { data, error } = await db().from("deals").select("*").order("next_step_due");
  if (error) throw error;
  const deals = data.map((d) => ({ ...d, f: flags(d) }));
  const open = deals.filter((d) => d.stage !== "closed" && d.stage !== "dead");
  const urgent = deals.filter((d) => d.f.length).sort((a, b) => rank(a.f) - rank(b.f));
  const stats = [
    ["Open deals", open.length],
    ["Attention", urgent.length],
    ["List value", money(open.reduce((t, d) => t + Number(d.list_price), 0))],
  ];

  const row = (d: (typeof deals)[number]) => (
    <Link key={d.id} href={`/deals/${d.id}`} className="card group block">
      <div className={`${small} text-brass`}>{label(d.stage)}</div>
      <div className="mt-2 flex items-baseline justify-between gap-4">
        <span className="text-xl font-normal underline-offset-8 group-hover:underline">{d.address}</span>
        <span className="text-lg">{money(d.list_price)}</span>
      </div>
      <div className="text-sm text-muted">{d.city} · {d.seller_name}</div>
      {d.f.length > 0 && <div className={`${small} mt-4 text-red-800`}>{d.f.join("  /  ")}</div>}
      {d.next_step && <div className="mt-1 text-sm">{d.next_step} · {d.next_step_due}</div>}
    </Link>
  );

  return (
    <main>
      <h1 className="text-center text-2xl">Today’s priorities</h1>
      <dl className="my-12 grid grid-cols-3 text-center">
        {stats.map(([k, v]) => (
          <div key={k}>
            <dd className="text-2xl sm:text-3xl">{v}</dd>
            <dt className={`${small} mt-1 text-muted`}>{k}</dt>
          </div>))}
      </dl>
      <h2 className="mb-2 border-b border-black pb-3 text-sm">Needs attention</h2>
      {urgent.map(row)}
      <h2 className="mt-16 mb-2 border-b border-black pb-3 text-sm">All deals</h2>
      {Object.keys(MOVES).map((s) => (
        <details key={s}>
          <summary>{label(s)} ({deals.filter((d) => d.stage === s).length})</summary>
          {deals.filter((d) => d.stage === s).map(row)}
        </details>
      ))}
    </main>
  );
}