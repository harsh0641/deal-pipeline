import Link from "next/link";
import "./globals.css";

export const metadata = { title: "Deal Pipeline" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body className="mx-auto max-w-2xl p-4">
      <nav className="mb-4 flex gap-4 font-semibold">
        <Link href="/">Daniel: Today</Link><Link href="/pipeline">Priya: Pipeline</Link>
      </nav>
      {children}
    </body></html>
  );
}