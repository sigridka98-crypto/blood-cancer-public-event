import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2, HeartHandshake, PlayCircle, Sparkles } from "lucide-react";

const trustPoints = [
  "Multi-step application built to reduce overwhelm",
  "Video storytelling helps reviewers understand your mission",
  "Verification documents keep the platform high-trust"
];

export default function HomePage() {
  return (
    <main className="pb-24">
      <section className="section-shell relative overflow-hidden pb-14 pt-6">
        <div className="hero-orb left-[-80px] top-10 h-52 w-52 bg-ember/20" />
        <div className="hero-orb right-[-40px] top-32 h-56 w-56 bg-leaf/20" />
        <div className="glass-panel relative overflow-hidden p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.18fr_0.82fr] lg:items-start">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-ember/20 bg-ember/10 px-4 py-2 text-sm font-semibold text-ember">
                <Sparkles className="h-4 w-4" />
                Apply to Represent Your Organization - World Leukemia Day
              </div>
              <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-ink sm:text-6xl sm:leading-[1.04]">
                A more trusted way for nonprofits to enter a global fundraising platform.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                This registration site gives nonprofit organizations a clear path into the World
                Leukemia Day fundraising experience. Share your campaign vision, your verification
                documents, and a short video so our team can review your application with context.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/apply" className="button-primary gap-2 sm:w-auto">
                  Apply Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/terms" className="button-secondary sm:w-auto">
                  Read Terms
                </Link>
              </div>
              <div className="mt-10 grid gap-3 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/70 bg-white/80 px-5 py-4">
                  <p className="text-3xl font-semibold text-ink">1 guided flow</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    From organization profile to final review, everything happens in one path.
                  </p>
                </div>
                <div className="rounded-3xl border border-white/70 bg-white/80 px-5 py-4">
                  <p className="text-3xl font-semibold text-ink">100MB</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Video upload limit for a short, human-centered introduction.
                  </p>
                </div>
                <div className="rounded-3xl border border-white/70 bg-white/80 px-5 py-4">
                  <p className="text-3xl font-semibold text-ink">Human review</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Every application is reviewed by people, not auto-approved by software.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="card p-6">
                <p className="eyebrow text-leaf">What You&apos;ll Submit</p>
                <div className="mt-5 grid gap-3">
                  <div className="rounded-3xl bg-slate-50 px-4 py-4">
                    <div className="flex items-center gap-3">
                      <HeartHandshake className="h-5 w-5 text-leaf" />
                      <div>
                        <p className="font-semibold text-ink">Organization details</p>
                        <p className="text-sm text-slate-600">
                          Identity, registration details, and lead contact information.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-3xl bg-slate-50 px-4 py-4">
                    <div className="flex items-center gap-3">
                      <PlayCircle className="h-5 w-5 text-ember" />
                      <div>
                        <p className="font-semibold text-ink">Video pitch</p>
                        <p className="text-sm text-slate-600">
                          A short introduction to your mission and funding use case.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-3xl bg-slate-50 px-4 py-4">
                    <div className="flex items-center gap-3">
                      <FileCheck2 className="h-5 w-5 text-leaf" />
                      <div>
                        <p className="font-semibold text-ink">Verification documents</p>
                        <p className="text-sm text-slate-600">
                          Registration proof and any extra files that support your credibility.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <p className="eyebrow text-ember">Why This Flow Works</p>
                <ul className="mt-5 space-y-4">
                  {trustPoints.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm leading-7 text-slate-600">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-leaf" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell">
        <div className="card grid gap-8 overflow-hidden p-8 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow text-leaf">How It Works</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink">
              A calmer application path with stronger trust signals at each stage.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
              The experience is designed to help your team present the right story clearly while
              giving our reviewers enough context to make a thoughtful decision.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                step: "Step 1",
                title: "Tell your story",
                text: "Complete the guided form with your organization profile, campaign idea, and fundraising goal."
              },
              {
                step: "Step 2",
                title: "Show credibility",
                text: "Upload your video pitch and verification documents so the team can evaluate with confidence."
              },
              {
                step: "Step 3",
                title: "Receive confirmation",
                text: "Submit once, get a confirmation page immediately, and wait for the approval decision."
              }
            ].map((item) => (
              <div key={item.title} className="rounded-[28px] bg-sand/70 p-5">
                <p className="text-sm font-semibold text-ember">{item.step}</p>
                <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell mt-8">
        <div className="card flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="eyebrow text-ember">Ready To Begin</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink">
              Start the application while your campaign story is still fresh.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              The form already includes a review step, document upload space, and clear submission
              confirmation so applicants know exactly where they stand.
            </p>
          </div>
          <Link href="/apply" className="button-primary w-full gap-2 sm:w-auto">
            Open Application
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}

