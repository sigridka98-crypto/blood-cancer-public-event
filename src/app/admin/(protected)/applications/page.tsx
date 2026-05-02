import Link from "next/link";

import { createClient } from "@/lib/supabase/server";
import { cn, formatCurrency, formatDate } from "@/lib/utils";
import type { ApplicationRecord, ApplicationStatus } from "@/lib/types";

type ApplicationsPageProps = {
  searchParams?: {
    status?: ApplicationStatus;
    q?: string;
  };
};

const statuses: Array<ApplicationStatus | "all"> = ["all", "pending", "approved", "rejected"];

export default async function AdminApplicationsPage({
  searchParams
}: ApplicationsPageProps) {
  const supabase = createClient();
  const status = searchParams?.status ?? "all";
  const queryText = searchParams?.q ?? "";

  let query = supabase
    .from("applications")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false });

  if (status !== "all") {
    query = query.eq("status", status);
  }

  if (queryText) {
    query = query.ilike("organization_name", `%${queryText}%`);
  }

  const [{ data: applications, error }, { count: pendingCount }] = await Promise.all([
    query,
    supabase
      .from("applications")
      .select("*", { count: "exact", head: true })
      .eq("status", "pending")
  ]);

  if (error) {
    throw new Error(error.message);
  }

  return (
    <div className="space-y-6">
      <section className="card p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ember">
              Review Queue
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
              Applications list
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Pending count:{" "}
              <span className="rounded-full bg-ember/10 px-3 py-1 font-semibold text-ember">
                {pendingCount ?? 0}
              </span>
            </p>
          </div>
          <form className="flex flex-wrap gap-3">
            <input
              type="search"
              name="q"
              defaultValue={queryText}
              placeholder="Search organization name"
              className="min-w-[220px]"
            />
            <select name="status" defaultValue={status}>
              {statuses.map((item) => (
                <option key={item} value={item}>
                  {item === "all" ? "All statuses" : item}
                </option>
              ))}
            </select>
            <button className="button-primary" type="submit">
              Filter
            </button>
          </form>
        </div>
      </section>

      <section className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-6 py-4 font-medium">Org Name</th>
                <th className="px-6 py-4 font-medium">Campaign</th>
                <th className="px-6 py-4 font-medium">Goal</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {(applications as ApplicationRecord[] | null)?.map((application) => (
                <tr key={application.id} className="border-t border-slate-200/80">
                  <td className="px-6 py-4 font-medium text-ink">
                    {application.organization_name}
                  </td>
                  <td className="px-6 py-4 text-slate-600">{application.campaign_title}</td>
                  <td className="px-6 py-4 text-slate-600">
                    {formatCurrency(application.goal_amount)}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
                        application.status === "pending" && "bg-amber-100 text-amber-800",
                        application.status === "approved" && "bg-green-100 text-green-800",
                        application.status === "rejected" && "bg-rose-100 text-rose-800"
                      )}
                    >
                      {application.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{formatDate(application.created_at)}</td>
                  <td className="px-6 py-4">
                    <Link
                      href={`/admin/applications/${application.id}`}
                      className="font-semibold text-leaf hover:text-ink"
                    >
                      Review
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!applications?.length && (
            <div className="px-6 py-10 text-center text-sm text-slate-500">
              No applications matched the current filter.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

