import { createClient } from "@supabase/supabase-js";
export const db = () => createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!);
export const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
export const label = (s: string) => s.replaceAll("_", " ");