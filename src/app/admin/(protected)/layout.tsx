import Link from "next/link";
import { redirect } from "next/navigation";

import { SignOutButton } from "@/components/admin/sign-out-button";
import { createClient } from "@/lib/supabase/server";

export default async function ProtectedAdminLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user || user.app_metadata?.role !== "admin") {
    redirect("/admin/login");
  }

  return (
    <main className="section-shell pb-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[28px] border border-white/70 bg-white/80 px-6 py-5 backdrop-blur">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-leaf">
            Admin Dashboard
          </p>
          <p className="mt-1 text-sm text-slate-600">{user.email}</p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/applications" className="button-secondary">
            Applications
          </Link>
          <SignOutButton />
        </div>
      </div>
      {children}
    </main>
  );
}
