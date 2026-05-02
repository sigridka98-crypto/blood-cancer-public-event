import type { Metadata } from "next";
import Link from "next/link";

import "./globals.css";

export const metadata: Metadata = {
  title: "World Leukemia Day Applications",
  description:
    "Application portal for nonprofits joining the World Leukemia Day fundraising platform."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="section-shell py-6">
          <div className="flex flex-col gap-3 rounded-[28px] border border-white/70 bg-white/70 px-4 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:px-5 sm:py-3">
            <Link href="/" className="text-sm font-semibold uppercase tracking-[0.24em] text-leaf">
              World Leukemia Day
            </Link>
            <nav className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <Link href="/apply" className="hover:text-ink">
                Apply
              </Link>
              <Link href="/terms" className="hover:text-ink">
                Terms
              </Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="section-shell pb-10 pt-6">
          <div className="rounded-[28px] border border-white/70 bg-white/60 px-5 py-4 text-sm text-slate-600 backdrop-blur">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-medium text-slate-700">World Leukemia Day Applications</p>
              <p>Human-reviewed nonprofit intake workflow</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
