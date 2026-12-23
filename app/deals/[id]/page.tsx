import Link from "next/link";
import { db, label, money } from "@/lib/db";
import { flags, MOVES, type Stage } from "@/lib/rules";
import { addNote, move, setNext } from "@/app/actions";
export const dynamic = "force-dynamic";

const small = "text-[11px] uppercase tracking-[0.2em]";
const path = ["lead", "evaluating", "offer_made", "negotiating", "under_contract", "closed"];

export default async function DealPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> }) {
  const { id } = await params;
  const { error: problem } = await searchParams;
  const s = db();
  const [{ data: d, error }, { data: log }] = await Promise.all([
    s.from("deals").select("*").eq("id", id).single(),
    s.from("activities").select("*").eq("deal_id", id).order("created_at", { ascending: false }),
  ]);
  if (error) throw error;
  const next = MOVES[d.stage as Stage];
  const at = path.indexOf(d.stage);
  const facts = [["List", d.list_price], ["After repair", d.arv_estimate], ["Repairs", d.repair_estimate]];

  return (
    <main className="space-y-12">
      <Link href="/" className={small}>← Today</Link>
      <div className="text-center">
        <div className={`${small} text-brass`}>{label(d.stage)}</div>
        <h1 className="mt-3 text-2xl">{d.address}</h1>
        <p className="mt-2 text-muted">{d.city} · {d.seller_name}</p>
      </div>
      {at >= 0 ? (
        <ol className="grid grid-cols-6 gap-1" aria-label="Deal progress">
          {path.map((p, i) => (
            <li key={p} aria-current={i === at ? "step" : undefined}
              className={`border-t-2 pt-2 ${i <= at ? "border-black" : "border-line"}`}>
              <span className={`hidden text-[9px] uppercase tracking-widest sm:block ${i === at ? "font-medium" : "text-muted"}`}>{label(p)}</span>
            </li>))}
        </ol>
      ) : <p className="text-center text-red-800">Lost: {d.dead_reason}</p>}
      <dl className="grid grid-cols-3 border-y border-line py-6 text-center">
        {facts.map(([k, v]) => (
          <div key={k}>
            <dd className="text-xl">{v == null ? "n/a" : money(Number(v))}</dd>
            <dt className={`${small} mt-1 text-muted`}>{k}</dt>
          </div>))}
      </dl>
      <div className="text-center">
        {flags(d).map((x) => <p key={x} className={`${small} text-red-800`}>{x}</p>)}
        {d.next_step && <p className="mt-2 text-lg">{d.next_step} · {d.next_step_due}</p>}
      </div>
      {next.length > 0 && <>
        <form action={setNext.bind(null, id)} className="space-y-4">
          <h2 className="text-sm">Next step</h2>
          <input name="step" aria-label="Next step" placeholder="What happens next?" required className="field" />
          <label className="block text-sm">Due <input type="date" name="due" required className="field" /></label>
          <label className="block text-sm">Closing date (optional) <input type="date" name="closing" className="field" /></label>
          <button className="btn">Save</button>
        </form>
        <form action={move.bind(null, id)} className="space-y-4">
          <h2 className="text-sm">Move stage</h2>
          {problem === "reason" && <p role="alert" className="text-red-800">Enter a reason to mark this deal dead.</p>}
          <select name="to" aria-label="New stage" className="field">{next.map((n) => <option key={n} value={n}>{label(n)}</option>)}</select>
          <input name="reason" aria-label="Reason" placeholder="Reason (required for dead)" className="field" />
          <button className="btn">Move</button>
        </form>
      </>}
      <form action={addNote.bind(null, id)} className="space-y-4">
        <h2 className="text-sm">Add a note</h2>
        <input name="note" aria-label="Note" placeholder="What happened?" required className="field" />
        <button className="btn">Add note</button>
      </form>
      <section>
        <h2 className="mb-4 text-sm">History</h2>
        <ul>{log?.map((a) => (
          <li key={a.id} className="border-b border-line py-4 text-sm">
            <div className={`${small} text-muted`}>{new Date(a.created_at).toLocaleDateString("en-US", { timeZone: "America/Chicago" })}</div>
            {a.note}
          </li>))}
        </ul>
      </section>
    </main>
  );
}