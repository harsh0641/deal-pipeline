import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

const db = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY);
const props = JSON.parse(readFileSync("data/properties.json", "utf8"));

const stages = ["lead","evaluating","offer_made","negotiating","under_contract"];
const names = ["Maria Lopez","James Carter","Aisha Khan","Robert Nguyen","Linda Brooks","Sam Ortiz"];
const day = 86400000;
const at = (n) => new Date(Date.now() + n * day).toISOString();

const deals = props.map((p, i) => {
  const stage = i >= 26 ? "dead" : i >= 24 ? "closed" : stages[i % 5];
  const open = i < 24;
  return {
    id: p.id, address: p.address, city: p.city,
    list_price: p.list_price, arv_estimate: p.arv_estimate,
    repair_estimate: p.repair_estimate,
    seller_name: names[i % names.length], stage,
    next_step: open && i % 7 !== 0 ? "Follow up with seller" : null,
    next_step_due: open && i % 7 !== 0 ? at((i % 6) - 2).slice(0, 10) : null,
    closing_date: stage === "under_contract" ? at(3 + (i % 3) * 7).slice(0, 10) : null,
    dead_reason: stage === "dead" ? "Seller declined offer" : null,
    last_activity_at: at(-(i % 4 === 0 ? 12 : i % 3)),
  };
});

const notes = deals.flatMap((d) => [
  { deal_id: d.id, note: "Lead received from homeowner", created_at: at(-30) },
  { deal_id: d.id, note: d.dead_reason ?? `Now in stage: ${d.stage}`, created_at: d.last_activity_at },
]);

const check = ({ error }) => { if (error) throw error; };
check(await db.from("deals").delete().neq("id", ""));
check(await db.from("deals").insert(deals));
check(await db.from("activities").insert(notes));
console.log(`Seeded ${deals.length} deals`);