import { CheckCircle2, FileBadge2, PlayCircle, ShieldCheck } from "lucide-react";

import { ApplicationForm } from "@/components/apply/application-form";

export default function ApplyPage() {
  return (
    <main className="section-shell pb-20">
      <div className="mb-8 card overflow-hidden p-6 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="eyebrow text-ember">Nonprofit Application</p>
            <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
              Apply to represent your organization on World Leukemia Day.
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              This application is designed to feel guided and transparent. Complete each section
              carefully, add up to four videos or paste your speaking-video links, and review everything before submission.
            </p>
          </div>
          <div className="grid gap-3">
            <div className="rounded-3xl border border-white/70 bg-white/80 px-5 py-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-leaf" />
                <div>
                  <p className="font-semibold text-ink">Human-reviewed process</p>
                  <p className="text-sm text-slate-600">Each submission is reviewed manually by the team.</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl border border-white/70 bg-white/80 px-5 py-4">
              <div className="flex items-center gap-3">
                <PlayCircle className="h-5 w-5 text-ember" />
                <div>
                  <p className="font-semibold text-ink">Video pitch welcome</p>
                  <p className="text-sm text-slate-600">Upload up to four videos or paste your speaking-video links instead.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
        <aside className="card order-2 h-fit p-6 sm:p-8 lg:order-1 lg:sticky lg:top-6">
          <p className="eyebrow text-leaf">Before You Start</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
            A few things that make the application smoother.
          </h2>
          <div className="soft-divider mt-6" />
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl bg-slate-50 p-5">
              <div className="flex items-start gap-3">
                <FileBadge2 className="mt-1 h-5 w-5 text-leaf" />
                <div>
                  <p className="font-semibold text-ink">Prepare your documents</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    If available, have your certificate of registration and any supporting files ready before you begin.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <div className="flex items-start gap-3">
                <PlayCircle className="mt-1 h-5 w-5 text-ember" />
                <div>
                  <p className="font-semibold text-ink">Keep the video concise</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Aim for 1 to 3 minutes for each uploaded video, or prepare your speaking-video links ahead of time.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 text-leaf" />
                <div>
                  <p className="font-semibold text-ink">Expect a final review step</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    You can check every section before submission, so accuracy matters more than
                    speed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>
        <div className="order-1 lg:order-2">
          <ApplicationForm />
        </div>
      </div>
    </main>
  );
}

