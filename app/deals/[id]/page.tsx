
import { db, label, money } from "@/lib/db";
import { flags, MOVES, type Stage } from "@/lib/rules";
import { addNote, move, setNext } from "@/app/actions";

export const dynamic = "force-dynamic";

const box = "w-full rounded border p-2 bg-transparent";
const btn = "rounded border px-3 py-2 font-semibold";

export default async function DealPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id } = await params;
  const { error: problem } = await searchParams;

  const s = db();

  const { data: d, error } = await s
    .from("deals")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  const { data: log } = await s
    .from("activities")
    .select("*")
    .eq("deal_id", id)
    .order("created_at", { ascending: false });

  const next = MOVES[d.stage as Stage];

  return (
    <main className="space-y-4">
      <div>
        <h1 className="text-xl font-bold">
          {d.address}, {d.city}
        </h1>

        <p>
          {d.seller_name} · {label(d.stage)} · {money(d.list_price)}
        </p>

        <p className="text-red-600">
          {flags(d).join(" · ")}
        </p>

        {d.next_step && (
          <p>
            Next: {d.next_step} ({d.next_step_due})
          </p>
        )}
      </div>

      {next.length > 0 && (
        <>
          <form
            action={setNext.bind(null, id)}
            className="space-y-2"
          >
            <input
              name="step"
              placeholder="Next step"
              required
              className={box}
            />

            <label className="block">
              Due
              <input
                type="date"
                name="due"
                required
                className={box}
              />
            </label>

            <label className="block">
              Closing date (optional)
              <input
                type="date"
                name="closing"
                className={box}
              />
            </label>

            <button className={btn}>
              Save next step
            </button>
          </form>

          <form
            action={move.bind(null, id)}
            className="space-y-2"
          >
            {problem === "reason" && (
              <p role="alert" className="text-red-600">
                Enter a reason to mark this deal dead.
              </p>
            )}

            <select name="to" className={box}>
              {next.map((n) => (
                <option key={n} value={n}>
                  {label(n)}
                </option>
              ))}
            </select>

            <input
              name="reason"
              placeholder="Reason (required for dead)"
              className={box}
            />

            <button className={btn}>
              Move stage
            </button>
          </form>
        </>
      )}

      <form
        action={addNote.bind(null, id)}
        className="space-y-2"
      >
        <input
          name="note"
          placeholder="Add a note"
          required
          className={box}
        />

        <button className={btn}>
          Add note
        </button>
      </form>

      <ul>
        {log?.map((a) => (
          <li
            key={a.id}
            className="border-b py-2 text-sm"
          >
            {new Date(a.created_at).toLocaleDateString(
              "en-US",
              { timeZone: "America/Chicago" }
            )}
            : {a.note}
          </li>
        ))}
      </ul>
    </main>
  );
}
