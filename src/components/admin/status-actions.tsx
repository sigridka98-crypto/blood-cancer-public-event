"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { createClient } from "@/lib/supabase/browser";
import type { ApplicationStatus } from "@/lib/types";

type StatusActionsProps = {
  id: string;
  currentStatus: ApplicationStatus;
};

export function StatusActions({ id, currentStatus }: StatusActionsProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<ApplicationStatus>(currentStatus);

  function updateStatus(nextStatus: ApplicationStatus) {
    startTransition(async () => {
      setError(null);
      const supabase = createClient();

      const { error: updateError } = await supabase
        .from("applications")
        .update({ status: nextStatus })
        .eq("id", id);

      if (updateError) {
        setError(updateError.message);
        return;
      }

      setStatus(nextStatus);
      router.refresh();
    });
  }

  return (
    <div className="flex flex-col items-end gap-3">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          className="rounded-full bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-70"
          disabled={pending || status === "approved"}
          onClick={() => updateStatus("approved")}
        >
          {pending && status !== "rejected" ? "Updating..." : "Approve"}
        </button>
        <button
          type="button"
          className="rounded-full bg-rose-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-70"
          disabled={pending || status === "rejected"}
          onClick={() => updateStatus("rejected")}
        >
          {pending && status !== "approved" ? "Updating..." : "Reject"}
        </button>
      </div>
      <p className="text-xs uppercase tracking-wide text-slate-500">Current status: {status}</p>
      {error && <p className="text-sm text-rose-600">{error}</p>}
    </div>
  );
}
