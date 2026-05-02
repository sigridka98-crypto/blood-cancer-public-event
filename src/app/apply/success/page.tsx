import Link from "next/link";
import { ArrowLeft, CheckCircle2, LifeBuoy, MailCheck } from "lucide-react";

export default function ApplySuccessPage() {
  return (
    <main className="section-shell pb-20">
      <div className="relative mx-auto max-w-4xl overflow-hidden card p-8 text-center sm:p-12">
        <div className="hero-orb left-[-40px] top-10 h-40 w-40 bg-leaf/20" />
        <div className="hero-orb right-[-20px] top-16 h-40 w-40 bg-ember/20" />
        <div className="relative">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-leaf/10 text-leaf">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <div className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-leaf/20 bg-leaf/10 px-4 py-2 text-sm font-semibold text-leaf">
            <MailCheck className="h-4 w-4" />
            Submission received
          </div>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Application Submitted Successfully
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Thank you for applying to participate in our World Leukemia Day fundraising event.
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
            Our team will review your submission. You will receive an email confirming your
            approval status after the review is complete.
          </p>

          <div className="mx-auto mt-8 grid max-w-3xl gap-4 text-left sm:grid-cols-3">
            <div className="rounded-3xl bg-slate-50 px-5 py-5">
              <p className="text-sm font-semibold text-ember">What happens now</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Your application enters a pending review queue for manual assessment.
              </p>
            </div>
            <div className="rounded-3xl bg-slate-50 px-5 py-5">
              <p className="text-sm font-semibold text-ember">What we review</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Organization details, campaign story, video submission, and supporting documents.
              </p>
            </div>
            <div className="rounded-3xl bg-slate-50 px-5 py-5">
              <p className="text-sm font-semibold text-ember">How you’ll hear back</p>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                Your organization will receive an email with the approval outcome.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/" className="button-primary gap-2">
              <ArrowLeft className="h-4 w-4" />
              Return Home
            </Link>
            <Link href="mailto:support@worldleukemiaday.org" className="button-secondary gap-2">
              <LifeBuoy className="h-4 w-4" />
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
