export default function TermsPage() {
  return (
    <main className="section-shell pb-20">
      <div className="mx-auto max-w-4xl card p-8 sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ember">
          Terms & Policies
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink">
          Platform terms for fundraising applications
        </h1>
        <div className="mt-8 space-y-6 text-sm leading-7 text-slate-600">
          <p>
            Applicants must provide truthful information, valid organizational documents, and an
            accurate description of how funds will be used if approved for the platform.
          </p>
          <p>
            Submitting an application does not guarantee approval. Our team reserves the right to
            approve or reject submissions after human review of the organization, campaign, video,
            and supporting documentation.
          </p>
          <p>
            By applying, you confirm that your organization is authorized to raise funds for the
            described cause and that any uploaded materials may be used internally for evaluation.
          </p>
        </div>
      </div>
    </main>
  );
}

