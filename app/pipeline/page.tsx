import Link from "next/link";
import { db, label, money } from "@/lib/db";
import { flags, MOVES } from "@/lib/rules";
export const dynamic = "force-dynamic";

const small = "text-[11px] uppercase tracking-[0.2em]";

export default async function Pipeline() {
  const { data, error } = await db().from("deals").select("*");
  if (error) throw error;
  const sum = (rows: typeof data) => rows.reduce((t, d) => t + Number(d.list_price), 0);
  const stages = Object.keys(MOVES).map((s) => ({ s, rows: data.filter((d) => d.stage === s) }));
  const max = Math.max(...stages.map((x) => sum(x.rows)), 1);

  return (
    <main>
      <h1 className="text-center text-2xl">Pipeline</h1>
      <p className={`${small} mt-3 mb-12 text-center text-muted`}>{data.length} deals · value at list price</p>
      {stages.map(({ s, rows }) => {
        const stuck = rows.filter((d) => flags(d).length);
        return (
          <section key={s} className="card">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-sm">{label(s)}</h2>
              <span className="text-2xl">{money(sum(rows))}</span>
            </div>
            <div className="mt-3 h-px bg-line" aria-hidden="true">
              <div className="h-px bg-black" style={{ width: `${(sum(rows) / max) * 100}%` }} />
            </div>
            <div className={`${small} mt-3 flex justify-between`}>
              <span className="text-muted">{rows.length} deals</span>
              {stuck.length > 0 && <span className="text-red-800">{stuck.length} stuck</span>}
            </div>
            {stuck.length > 0 && (
              <details className="mt-2">
                <summary>View stuck deals</summary>
                {stuck.map((d) => (
                  <Link key={d.id} href={`/deals/${d.id}`} className="block border-b border-line py-3 text-sm underline-offset-4 hover:underline">
                    {d.address}
                    <span className="block text-muted">{flags(d).join(" · ")}</span>
                  </Link>))}
              </details>)}
          </section>
        );
      })}
    </main>
  );
}