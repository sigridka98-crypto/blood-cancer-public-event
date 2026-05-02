"use client";

import { useRouter } from "next/navigation";

import { createClient } from "@/lib/supabase/browser";

export function SignOutButton() {
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <button type="button" className="button-primary" onClick={signOut}>
      Sign out
    </button>
  );
}
