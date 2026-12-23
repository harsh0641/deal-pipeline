import Link from "next/link";
import { db, label, money } from "@/lib/db";
import { flags, MOVES } from "@/lib/rules";
export const dynamic = "force-dynamic";

export default async function Pipeline() {
  const { data, error } = await db().from("deals").select("*");
  if (error) throw error;
  return (
    <main>
      <h1 className="mb-2 text-xl font-bold">Pipeline (value = list price)</h1>
      {Object.keys(MOVES).map((s) => {
        const rows = data.filter((d) => d.stage === s);
        const stuck = rows.filter((d) => flags(d).length);
        return (
          <section key={s} className="mb-2 rounded border p-3">
            <b className="capitalize">{label(s)}</b>: {rows.length} deals · {money(rows.reduce((t, d) => t + Number(d.list_price), 0))} · {stuck.length} stuck
            {stuck.map((d) => (
              <Link key={d.id} href={`/deals/${d.id}`} className="block text-sm underline">
                {d.address}: {flags(d).join(", ")}
              </Link>))}
          </section>
        );
      })}
    </main>
  );
}