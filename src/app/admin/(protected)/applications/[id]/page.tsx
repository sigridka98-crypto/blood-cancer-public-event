import Link from "next/link";
import { notFound } from "next/navigation";

import { StatusActions } from "@/components/admin/status-actions";
import { createClient } from "@/lib/supabase/server";
import type { ApplicationRecord, DocumentRecord } from "@/lib/types";
import { formatCurrency, formatDate, getVideoEmbedUrl, isExternalVideo } from "@/lib/utils";

type ApplicationDetailPageProps = {
  params: {
    id: string;
  };
};

export default async function ApplicationDetailPage({
  params
}: ApplicationDetailPageProps) {
  const supabase = createClient();

  const [{ data: application, error }, { data: documents }] = await Promise.all([
    supabase.from("applications").select("*").eq("id", params.id).single(),
    supabase.from("documents").select("*").eq("application_id", params.id).order("created_at")
  ]);

  if (error || !application) {
    notFound();
  }

  const record = application as ApplicationRecord;
  const docs = (documents ?? []) as DocumentRecord[];
  const embedUrl = getVideoEmbedUrl(record.video_url);
  const uploadedVideo = !isExternalVideo(record.video_url);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/admin/applications" className="text-sm font-semibold text-leaf hover:text-ink">
          Back to applications
        </Link>
        <p className="text-sm text-slate-500">Submitted {formatDate(record.created_at)}</p>
      </div>

      <section className="card p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ember">
              Application Details
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">
              {record.organization_name}
            </h1>
            <p className="mt-2 text-sm text-slate-600">{record.campaign_title}</p>
          </div>
          <StatusActions id={record.id} currentStatus={record.status} />
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="card p-6">
          <h2 className="text-xl font-semibold text-ink">Organization</h2>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Registration Number</dt>
              <dd className="mt-1 text-sm text-slate-700">{record.registration_number}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Country</dt>
              <dd className="mt-1 text-sm text-slate-700">{record.country}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Official Email</dt>
              <dd className="mt-1 text-sm text-slate-700">{record.email}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Phone</dt>
              <dd className="mt-1 text-sm text-slate-700">{record.phone}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs uppercase tracking-wide text-slate-500">Website</dt>
              <dd className="mt-1 text-sm text-slate-700">{record.website || "Not provided"}</dd>
            </div>
          </dl>
        </article>

        <article className="card p-6">
          <h2 className="text-xl font-semibold text-ink">Contact person</h2>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Full Name</dt>
              <dd className="mt-1 text-sm text-slate-700">{record.contact_name}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Role</dt>
              <dd className="mt-1 text-sm text-slate-700">{record.contact_role}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Email</dt>
              <dd className="mt-1 text-sm text-slate-700">{record.contact_email}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Phone</dt>
              <dd className="mt-1 text-sm text-slate-700">{record.contact_phone}</dd>
            </div>
          </dl>
        </article>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="card p-6">
          <h2 className="text-xl font-semibold text-ink">Campaign</h2>
          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Category</dt>
              <dd className="mt-1 text-sm text-slate-700">{record.category}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">Goal amount</dt>
              <dd className="mt-1 text-sm text-slate-700">{formatCurrency(record.goal_amount)}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs uppercase tracking-wide text-slate-500">Short description</dt>
              <dd className="mt-1 text-sm leading-7 text-slate-700">{record.short_description}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs uppercase tracking-wide text-slate-500">Full description</dt>
              <dd className="mt-1 whitespace-pre-wrap text-sm leading-7 text-slate-700">
                {record.full_description}
              </dd>
            </div>
          </dl>
        </article>

        <article className="card p-6">
          <h2 className="text-xl font-semibold text-ink">Video submission</h2>
          <div className="mt-5 overflow-hidden rounded-3xl bg-slate-100">
            {embedUrl ? (
              <iframe
                title="Application video"
                src={embedUrl}
                className="aspect-video w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : uploadedVideo ? (
              <video controls className="aspect-video w-full" src={record.video_url}>
                Your browser does not support the video tag.
              </video>
            ) : (
              <div className="p-6 text-sm text-slate-600">
                The submitted video could not be embedded. Open the direct link below.
              </div>
            )}
          </div>
          <a
            href={record.video_url}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex text-sm font-semibold text-leaf hover:text-ink"
          >
            Open video source
          </a>
        </article>
      </section>

      <section className="card p-6">
        <h2 className="text-xl font-semibold text-ink">Documents</h2>
        <div className="mt-5 grid gap-3">
          {docs.length ? (
            docs.map((document) => (
              <a
                key={document.id}
                href={document.file_url}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 transition hover:border-leaf hover:text-ink"
              >
                {document.file_name || "Supporting document"} · {document.file_type}
              </a>
            ))
          ) : (
            <p className="text-sm text-slate-500">No supporting documents were uploaded.</p>
          )}
        </div>
      </section>
    </div>
  );
}

