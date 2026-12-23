import Link from "next/link";
import { Jost } from "next/font/google";
import "./globals.css";

const sans = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
});
export const metadata = { title: "Deal Pipeline" };
const link = "flex min-h-11 items-center underline-offset-8 hover:underline";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <header className="border-b-2 border-gold">
          <div className="mx-auto max-w-3xl px-5 pt-7 pb-2 text-center">
            <Link
              href="/"
              className="text-xl font-normal uppercase tracking-[0.4em]"
            >
              Deal Pipeline
            </Link>
            <nav className="mt-3 flex justify-center gap-10 text-[11px] uppercase tracking-[0.22em]">
              <Link href="/" className={link}>
                Today
              </Link>
              <Link href="/pipeline" className={link}>
                Pipeline
              </Link>
            </nav>
          </div>
        </header>
        <div className="mx-auto max-w-3xl px-5 py-12">{children}</div>
      </body>
    </html>
  );
}
