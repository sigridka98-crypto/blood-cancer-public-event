"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  FileText,
  Flag,
  Info,
  Loader2,
  Pencil,
  Sparkles,
  UploadCloud,
  Video
} from "lucide-react";

import { categories, formSteps } from "@/lib/types";
import { cn } from "@/lib/utils";

type FormState = {
  organizationName: string;
  registrationNumber: string;
  country: string;
  email: string;
  phone: string;
  website: string;
  contactName: string;
  contactRole: string;
  contactEmail: string;
  contactPhone: string;
  campaignTitle: string;
  shortDescription: string;
  fullDescription: string;
  goalAmount: string;
  category: string;
  crowdVideoLink: string;
  screenVideoLink: string;
  homeVideoLink: string;
  otherVideoLink: string;
  acceptTerms: boolean;
};

const initialState: FormState = {
  organizationName: "",
  registrationNumber: "",
  country: "",
  email: "",
  phone: "",
  website: "",
  contactName: "",
  contactRole: "",
  contactEmail: "",
  contactPhone: "",
  campaignTitle: "",
  shortDescription: "",
  fullDescription: "",
  goalAmount: "",
  category: categories[0],
  crowdVideoLink: "",
  screenVideoLink: "",
  homeVideoLink: "",
  otherVideoLink: "",
  acceptTerms: false
};

function getWordCount(value: string) {
  return value.trim() ? value.trim().split(/\s+/).length : 0;
}

function formatFileSize(size: number) {
  if (size >= 1024 * 1024) {
    return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  }

  return `${Math.max(1, Math.round(size / 1024))} KB`;
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function isValidUrl(value: string) {
  if (!value.trim()) {
    return true;
  }

  try {
    new URL(value.trim());
    return true;
  } catch {
    return false;
  }
}

type StepErrors = Partial<Record<keyof FormState | "video" | "documents", string>>;

function FieldError({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return (
    <p className="mt-2 flex items-start gap-2 text-sm text-rose-600">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{message}</span>
    </p>
  );
}

function FieldShell({
  label,
  htmlFor,
  hint,
  error,
  required,
  children
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={htmlFor}>
          {label}
          {required ? <span className="text-ember"> *</span> : null}
        </label>
        {hint ? <span className="text-xs text-slate-500">{hint}</span> : null}
      </div>
      {children}
      <FieldError message={error} />
    </div>
  );
}

function ReviewItem({
  label,
  value
}: {
  label: string;
  value: ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-slate-50 px-4 py-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <div className="mt-2 text-sm leading-7 text-slate-700">{value}</div>
    </div>
  );
}

function StepIntro({
  stepLabel,
  title,
  description,
  accent = "ember"
}: {
  stepLabel: string;
  title: string;
  description: string;
  accent?: "ember" | "leaf";
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <div
          className={cn(
            "metric-pill",
            accent === "ember" ? "text-ember" : "text-leaf"
          )}
        >
          <Sparkles className="h-3.5 w-3.5" />
          {stepLabel}
        </div>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-[2rem]">
          {title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
          {description}
        </p>
      </div>
    </div>
  );
}

function SectionHint({
  icon,
  text
}: {
  icon: ReactNode;
  text: string;
}) {
  return (
    <div className="rounded-3xl bg-slate-50 px-4 py-4 text-sm leading-7 text-slate-700">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 text-leaf">{icon}</div>
        <p>{text}</p>
      </div>
    </div>
  );
}

export function ApplicationForm() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [state, setState] = useState<FormState>(initialState);
  const [videoFiles, setVideoFiles] = useState<File[]>([]);
  const [documents, setDocuments] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [progressText, setProgressText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [stepErrors, setStepErrors] = useState<StepErrors>({});

  const progressPercent = useMemo(() => ((step + 1) / formSteps.length) * 100, [step]);
  const shortDescriptionWordCount = getWordCount(state.shortDescription);
  const pastedVideoLinks = [
    state.crowdVideoLink.trim(),
    state.screenVideoLink.trim(),
    state.homeVideoLink.trim(),
    state.otherVideoLink.trim()
  ].filter(Boolean);
  const hasPastedVideoLinks = pastedVideoLinks.length > 0;
  const hasUploadedVideos = videoFiles.length > 0;
  const canUsePastedVideoLinksOnly = hasPastedVideoLinks && !hasUploadedVideos;
  const canUseVideoFileOnly = hasUploadedVideos && !hasPastedVideoLinks;

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setState((current) => ({ ...current, [key]: value }));
    setStepErrors((current) => {
      if (!current[key]) {
        return current;
      }

      const nextErrors = { ...current };
      delete nextErrors[key];
      return nextErrors;
    });
  }

  function removeVideoFile(targetVideo: File) {
    setVideoFiles((current) =>
      current.filter(
        (video) =>
          !(
            video.name === targetVideo.name &&
            video.size === targetVideo.size &&
            video.lastModified === targetVideo.lastModified
          )
      )
    );
  }

  function clearPastedVideoLinks() {
    updateField("crowdVideoLink", "");
    updateField("screenVideoLink", "");
    updateField("homeVideoLink", "");
    updateField("otherVideoLink", "");
  }

  function nextStep() {
    if (step < formSteps.length - 1) {
      setStep((current) => current + 1);
      setError(null);
    }
  }

  function previousStep() {
    if (step > 0) {
      setStep((current) => current - 1);
      setError(null);
    }
  }

  function getStepErrors(targetStep: number): Array<[keyof StepErrors, string]> {
    switch (targetStep) {
      case 0: {
        const errors: Array<[keyof StepErrors, string]> = [];

        if (!state.organizationName.trim()) {
          errors.push(["organizationName", "Organization name is required."]);
        }
        if (!state.registrationNumber.trim()) {
          errors.push(["registrationNumber", "Registration number or tax ID is required."]);
        }
        if (!state.country.trim()) {
          errors.push(["country", "Country or location is required."]);
        }
        if (!state.email.trim()) {
          errors.push(["email", "Official email address is required."]);
        } else if (!isValidEmail(state.email)) {
          errors.push(["email", "Enter a valid official email address."]);
        }
        if (!state.phone.trim()) {
          errors.push(["phone", "Phone number is required."]);
        }
        if (state.website.trim() && !isValidUrl(state.website)) {
          errors.push(["website", "Enter a valid website URL, including https://"]);
        }

        return errors;
      }
      case 1: {
        const errors: Array<[keyof StepErrors, string]> = [];

        if (!state.contactName.trim()) {
          errors.push(["contactName", "Contact full name is required."]);
        }
        if (!state.contactRole.trim()) {
          errors.push(["contactRole", "Contact role is required."]);
        }
        if (!state.contactEmail.trim()) {
          errors.push(["contactEmail", "Contact email is required."]);
        } else if (!isValidEmail(state.contactEmail)) {
          errors.push(["contactEmail", "Enter a valid contact email address."]);
        }
        if (!state.contactPhone.trim()) {
          errors.push(["contactPhone", "Contact phone number is required."]);
        }

        return errors;
      }
      case 2: {
        const errors: Array<[keyof StepErrors, string]> = [];

        if (!state.campaignTitle.trim()) {
          errors.push(["campaignTitle", "Campaign title is required."]);
        }
        if (!state.shortDescription.trim()) {
          errors.push(["shortDescription", "Short description is required."]);
        } else if (shortDescriptionWordCount > 200) {
          errors.push(["shortDescription", "Short description must be 200 words or fewer."]);
        }
        if (!state.fullDescription.trim()) {
          errors.push(["fullDescription", "Full description is required."]);
        }
        if (!state.goalAmount.trim()) {
          errors.push(["goalAmount", "Fundraising goal is required."]);
        } else if (Number(state.goalAmount) < 0 || Number.isNaN(Number(state.goalAmount))) {
          errors.push(["goalAmount", "Enter a valid fundraising goal amount."]);
        }

        return errors;
      }
      case 3: {
        const errors: Array<[keyof StepErrors, string]> = [];

        if (!hasUploadedVideos && !hasPastedVideoLinks) {
          errors.push(["video", "Upload up to four videos or paste at least one speaking-video link."]);
        }
        if (hasUploadedVideos && hasPastedVideoLinks) {
          errors.push(["video", "Choose either uploaded videos or pasted video links, not both."]);
        }
        if (videoFiles.length > 4) {
          errors.push(["video", "You can upload up to four videos only."]);
        }
        if (videoFiles.some((video) => video.size > 100 * 1024 * 1024)) {
          errors.push(["video", "Each video upload must be 100MB or smaller."]);
        }
        if (state.crowdVideoLink.trim() && !isValidUrl(state.crowdVideoLink)) {
          errors.push(["crowdVideoLink", "Enter a valid speaking-to-a-crowd video link."]);
        }
        if (state.screenVideoLink.trim() && !isValidUrl(state.screenVideoLink)) {
          errors.push(["screenVideoLink", "Enter a valid on-screen or TV-station video link."]);
        }
        if (state.homeVideoLink.trim() && !isValidUrl(state.homeVideoLink)) {
          errors.push(["homeVideoLink", "Enter a valid personal home speaking video link."]);
        }
        if (state.otherVideoLink.trim() && !isValidUrl(state.otherVideoLink)) {
          errors.push(["otherVideoLink", "Enter a valid other speaking video link."]);
        }

        return errors;
      }
      case 4:
        return [];
      case 5: {
        const errors: Array<[keyof StepErrors, string]> = [];

        if (!state.acceptTerms) {
          errors.push(["acceptTerms", "You must agree to the terms before continuing."]);
        }

        return errors;
      }
      case 6:
        return [];
      default:
        return [];
    }
  }

  function validateCurrentStep() {
    const errors = getStepErrors(step);
    const nextErrors = Object.fromEntries(errors) as StepErrors;
    setStepErrors(nextErrors);
    return errors.length === 0;
  }

  function jumpToStep(targetStep: number) {
    setStep(targetStep);
    setError(null);
  }

  function removeDocument(targetDocument: File) {
    setDocuments((current) =>
      current.filter(
        (document) =>
          !(
            document.name === targetDocument.name &&
            document.size === targetDocument.size &&
            document.lastModified === targetDocument.lastModified
          )
      )
    );
    setStepErrors((current) => {
      const nextErrors = { ...current };
      delete nextErrors.documents;
      return nextErrors;
    });
  }

  const completedSteps = formSteps.filter((_, index) => getStepErrors(index).length === 0).length;

  async function handleSubmit() {
    if (!validateCurrentStep()) {
      setError("Please complete the required fields in this step before submitting.");
      return;
    }

    if (hasUploadedVideos && hasPastedVideoLinks) {
      setError("Choose either uploaded videos or pasted video links, not both.");
      return;
    }

    if (shortDescriptionWordCount > 200) {
      setError("Short description must be 200 words or fewer.");
      return;
    }

    if (videoFiles.length > 4) {
      setError("You can upload up to four videos only.");
      return;
    }

    if (videoFiles.some((video) => video.size > 100 * 1024 * 1024)) {
      setError("Each video upload must be 100MB or smaller.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const formData = new FormData();

      formData.set("organizationName", state.organizationName);
      formData.set("registrationNumber", state.registrationNumber);
      formData.set("country", state.country);
      formData.set("email", state.email);
      formData.set("phone", state.phone);
      formData.set("website", state.website);
      formData.set("contactName", state.contactName);
      formData.set("contactRole", state.contactRole);
      formData.set("contactEmail", state.contactEmail);
      formData.set("contactPhone", state.contactPhone);
      formData.set("campaignTitle", state.campaignTitle);
      formData.set("shortDescription", state.shortDescription);
      formData.set("fullDescription", state.fullDescription);
      formData.set("goalAmount", state.goalAmount);
      formData.set("category", state.category);
      formData.set("crowdVideoLink", state.crowdVideoLink);
      formData.set("screenVideoLink", state.screenVideoLink);
      formData.set("homeVideoLink", state.homeVideoLink);
      formData.set("otherVideoLink", state.otherVideoLink);
      formData.set("acceptTerms", String(state.acceptTerms));

      if (videoFiles.length > 0) {
        videoFiles.forEach((video) => {
          formData.append("videoFiles", video);
        });
      }

      documents.forEach((document) => {
        formData.append("documents", document);
      });

      setProgressText(hasUploadedVideos ? "Uploading videos and supporting files..." : "Submitting application...");

      const response = await fetch("/api/applications", {
        method: "POST",
        body: formData
      });

      const payload = (await response.json()) as {
        success: boolean;
        message?: string;
      };

      if (!response.ok || !payload.success) {
        throw new Error(payload.message || "Unable to save application.");
      }

      router.push("/apply/success");
      router.refresh();
    } catch (submissionError) {
      const message =
        submissionError instanceof Error
          ? submissionError.message
          : "Something went wrong while submitting your application.";
      setError(message);
    } finally {
      setSubmitting(false);
      setProgressText("");
    }
  }

  return (
    <div className="form-surface p-6 sm:p-8">
      <div className="relative">
        <div className="sticky-progress mb-8">
          <div className="mb-4 flex items-center justify-between text-sm text-slate-500">
            <span>
              Step {step + 1} of {formSteps.length}
            </span>
            <span>{Math.round(progressPercent)}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-ember transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {formSteps.map((label, index) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  if (index <= step) {
                    jumpToStep(index);
                  }
                }}
                disabled={index > step}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide transition",
                  index === step && "bg-ink text-white",
                  index < step && "bg-leaf/10 text-leaf hover:bg-leaf/15",
                  index > step && "cursor-not-allowed bg-slate-100 text-slate-500"
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-3xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
              <span className="font-semibold text-ink">{completedSteps}</span> of {formSteps.length} sections
              currently ready.
            </div>
            <div className="rounded-3xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
              Current step: <span className="font-semibold text-ink">{formSteps[step]}</span>
            </div>
            <div className="rounded-3xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
              Status: <span className="font-semibold text-leaf">Human-reviewed intake</span>
            </div>
          </div>
        </div>

      {step === 0 && (
        <section className="step-panel space-y-6">
          <StepIntro
            stepLabel="Section A"
            title="Organization details"
            description="Tell us about the nonprofit applying for participation so reviewers can establish the organization's identity quickly."
          />
          <SectionHint
            icon={<Info className="h-4 w-4" />}
            text="Use the official organization name and the same registration details that appear on your verification documents."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <FieldShell
                label="Organization Name"
                htmlFor="organizationName"
                error={stepErrors.organizationName}
                required
              >
                <input
                  id="organizationName"
                  value={state.organizationName}
                  onChange={(event) => updateField("organizationName", event.target.value)}
                  required
                />
              </FieldShell>
            </div>
            <div>
              <FieldShell
                label="Registration Number / Tax ID"
                htmlFor="registrationNumber"
                error={stepErrors.registrationNumber}
                required
              >
                <input
                  id="registrationNumber"
                  value={state.registrationNumber}
                  onChange={(event) => updateField("registrationNumber", event.target.value)}
                  required
                />
              </FieldShell>
            </div>
            <div>
              <FieldShell
                label="Country / Location"
                htmlFor="country"
                error={stepErrors.country}
                required
              >
                <input
                  id="country"
                  value={state.country}
                  onChange={(event) => updateField("country", event.target.value)}
                  required
                />
              </FieldShell>
            </div>
            <div>
              <FieldShell
                label="Official Email Address"
                htmlFor="email"
                error={stepErrors.email}
                required
              >
                <input
                  id="email"
                  type="email"
                  value={state.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  required
                />
              </FieldShell>
            </div>
            <div>
              <FieldShell label="Phone Number" htmlFor="phone" error={stepErrors.phone} required>
                <input
                  id="phone"
                  value={state.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  required
                />
              </FieldShell>
            </div>
            <div className="sm:col-span-2">
              <FieldShell
                label="Website"
                htmlFor="website"
                hint="Optional"
                error={stepErrors.website}
              >
                <input
                  id="website"
                  type="url"
                  value={state.website}
                  onChange={(event) => updateField("website", event.target.value)}
                  placeholder="https://"
                />
              </FieldShell>
            </div>
          </div>
        </section>
      )}

      {step === 1 && (
        <section className="step-panel space-y-6">
          <StepIntro
            stepLabel="Section B"
            title="Contact person"
            description="Add the main host or representative who can answer follow-up questions if the team needs clarification during review."
            accent="leaf"
          />
          <SectionHint
            icon={<Info className="h-4 w-4" />}
            text="Choose the person most likely to respond quickly if the team needs confirmation or a small correction."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <FieldShell label="Full Name" htmlFor="contactName" error={stepErrors.contactName} required>
                <input
                  id="contactName"
                  value={state.contactName}
                  onChange={(event) => updateField("contactName", event.target.value)}
                  required
                />
              </FieldShell>
            </div>
            <div>
              <FieldShell label="Role" htmlFor="contactRole" error={stepErrors.contactRole} required>
                <input
                  id="contactRole"
                  value={state.contactRole}
                  onChange={(event) => updateField("contactRole", event.target.value)}
                  placeholder="Founder, Director, etc."
                  required
                />
              </FieldShell>
            </div>
            <div>
              <FieldShell label="Email" htmlFor="contactEmail" error={stepErrors.contactEmail} required>
                <input
                  id="contactEmail"
                  type="email"
                  value={state.contactEmail}
                  onChange={(event) => updateField("contactEmail", event.target.value)}
                  required
                />
              </FieldShell>
            </div>
            <div className="sm:col-span-2">
              <FieldShell
                label="Phone Number"
                htmlFor="contactPhone"
                error={stepErrors.contactPhone}
                required
              >
                <input
                  id="contactPhone"
                  value={state.contactPhone}
                  onChange={(event) => updateField("contactPhone", event.target.value)}
                  required
                />
              </FieldShell>
            </div>
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="step-panel space-y-6">
          <StepIntro
            stepLabel="Section C"
            title="Campaign information"
            description="Describe the fundraising campaign you want to run on the platform and give reviewers a concise summary before the full story."
          />
          <SectionHint
            icon={<Info className="h-4 w-4" />}
            text="Keep the short description tight and memorable. Use the full description to explain need, audience, and expected impact."
          />
          <div className="grid gap-4">
            <div>
              <FieldShell
                label="Campaign Title"
                htmlFor="campaignTitle"
                error={stepErrors.campaignTitle}
                required
              >
                <input
                  id="campaignTitle"
                  value={state.campaignTitle}
                  onChange={(event) => updateField("campaignTitle", event.target.value)}
                  required
                />
              </FieldShell>
            </div>
            <div>
              <FieldShell
                label="Short Description"
                htmlFor="shortDescription"
                hint={`${shortDescriptionWordCount}/200 words`}
                error={stepErrors.shortDescription}
                required
              >
                <textarea
                  id="shortDescription"
                  value={state.shortDescription}
                  onChange={(event) => updateField("shortDescription", event.target.value)}
                  rows={4}
                  required
                />
              </FieldShell>
            </div>
            <div>
              <FieldShell
                label="Full Description"
                htmlFor="fullDescription"
                error={stepErrors.fullDescription}
                required
              >
                <textarea
                  id="fullDescription"
                  value={state.fullDescription}
                  onChange={(event) => updateField("fullDescription", event.target.value)}
                  rows={7}
                  required
                />
              </FieldShell>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <FieldShell
                  label="Fundraising Goal"
                  htmlFor="goalAmount"
                  error={stepErrors.goalAmount}
                  required
                >
                  <input
                    id="goalAmount"
                    type="number"
                    min="0"
                    value={state.goalAmount}
                    onChange={(event) => updateField("goalAmount", event.target.value)}
                    required
                  />
                </FieldShell>
              </div>
              <div>
                <FieldShell label="Category" htmlFor="category" required>
                  <select
                    id="category"
                    value={state.category}
                    onChange={(event) => updateField("category", event.target.value)}
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </FieldShell>
              </div>
            </div>
          </div>
        </section>
      )}

      {step === 3 && (
        <section className="step-panel space-y-6">
          <StepIntro
            stepLabel="Section D"
            title="Video submission"
            description="Upload up to four videos or paste your speaking-video links below. You cannot use both at the same time."
            accent="leaf"
          />
          <div className="rounded-3xl bg-sand/60 px-5 py-4 text-sm leading-7 text-slate-700">
            If you do not want to upload videos, paste the links for speaking to a crowd, speaking
            on screen or TV station, personal home speaking, or any other speaking video.
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <div
              className={cn(
                "upload-zone",
                canUsePastedVideoLinksOnly
                  ? "border-slate-200 bg-slate-100/80 opacity-60"
                  : "border-slate-300 bg-slate-50"
              )}
            >
              <div className="flex items-center gap-3 text-leaf">
                <UploadCloud className="h-5 w-5" />
                <p className="font-semibold">Upload video</p>
              </div>
              <p className="mt-3 text-sm text-slate-600">
                Max size: 100MB each. You can upload up to four videos.
              </p>
              <label className="upload-trigger mt-5">
                Choose video files
                <input
                  className="file-input-hidden"
                  type="file"
                  accept="video/mp4,video/*"
                  multiple
                  disabled={hasPastedVideoLinks}
                  onChange={(event) => setVideoFiles(Array.from(event.target.files ?? []).slice(0, 4))}
                />
              </label>
              <input
                className="file-input-hidden"
                type="file"
                accept="video/mp4,video/*"
                multiple
                disabled={hasPastedVideoLinks}
              />
              {videoFiles.length > 0 && (
                <div className="mt-4 grid gap-2">
                  {videoFiles.map((video) => (
                    <div
                      key={`${video.name}-${video.lastModified}`}
                      className="rounded-2xl bg-white px-4 py-3 text-sm text-slate-700"
                    >
                      <p className="font-medium text-ink">{video.name}</p>
                      <p className="mt-1 text-xs text-slate-500">{formatFileSize(video.size)}</p>
                      <button
                        type="button"
                        className="mt-3 font-semibold text-ember hover:text-ink"
                        onClick={() => removeVideoFile(video)}
                      >
                        Remove video
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div
              className={cn(
                "rounded-[28px] border p-6 transition",
                canUseVideoFileOnly ? "border-slate-200 bg-slate-100/80 opacity-60" : "border-slate-200 bg-white"
              )}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <FieldShell
                  label="Speaking to a crowd video link"
                  htmlFor="crowdVideoLink"
                  error={stepErrors.crowdVideoLink}
                >
                  <input
                    id="crowdVideoLink"
                    type="url"
                    value={state.crowdVideoLink}
                    disabled={hasUploadedVideos}
                    onChange={(event) => updateField("crowdVideoLink", event.target.value)}
                    placeholder="https://..."
                  />
                </FieldShell>
                <FieldShell
                  label="Speaking on screen or TV station video link"
                  htmlFor="screenVideoLink"
                  error={stepErrors.screenVideoLink}
                >
                  <input
                    id="screenVideoLink"
                    type="url"
                    value={state.screenVideoLink}
                    disabled={hasUploadedVideos}
                    onChange={(event) => updateField("screenVideoLink", event.target.value)}
                    placeholder="https://..."
                  />
                </FieldShell>
                <FieldShell
                  label="Personal home speaking video link"
                  htmlFor="homeVideoLink"
                  error={stepErrors.homeVideoLink}
                >
                  <input
                    id="homeVideoLink"
                    type="url"
                    value={state.homeVideoLink}
                    disabled={hasUploadedVideos}
                    onChange={(event) => updateField("homeVideoLink", event.target.value)}
                    placeholder="https://..."
                  />
                </FieldShell>
                <FieldShell
                  label="Other speaking video link"
                  htmlFor="otherVideoLink"
                  error={stepErrors.otherVideoLink}
                >
                  <input
                    id="otherVideoLink"
                    type="url"
                    value={state.otherVideoLink}
                    disabled={hasUploadedVideos}
                    onChange={(event) => updateField("otherVideoLink", event.target.value)}
                    placeholder="https://..."
                  />
                </FieldShell>
              </div>
              {hasPastedVideoLinks && (
                <button
                  type="button"
                  className="mt-3 text-sm font-semibold text-ember hover:text-ink"
                  onClick={clearPastedVideoLinks}
                >
                  Clear pasted video links
                </button>
              )}
            </div>
          </div>
          <FieldError message={stepErrors.video} />
        </section>
      )}

      {step === 4 && (
        <section className="step-panel space-y-6">
          <StepIntro
            stepLabel="Section E"
            title="Document upload"
            description="If available, upload your certificate of registration and any additional files that help verify your organization."
          />
          <div className="upload-zone">
            <p className="mb-4 text-sm text-slate-600">
              These files are helpful if you have them, but they are not compulsory.
            </p>
            <label className="upload-trigger">
              Choose documents
              <input
                className="file-input-hidden"
                type="file"
                multiple
                accept=".pdf,image/*"
                onChange={(event) => setDocuments(Array.from(event.target.files ?? []))}
              />
            </label>
            {documents.length > 0 && (
              <div className="mt-4 grid gap-2">
                {documents.map((document) => (
                  <div
                    key={`${document.name}-${document.lastModified}`}
                    className="flex items-center justify-between gap-4 rounded-2xl bg-white px-4 py-3 text-sm text-slate-700"
                  >
                    <div>
                      <p className="font-medium text-ink">{document.name}</p>
                      <p className="mt-1 text-xs text-slate-500">{formatFileSize(document.size)}</p>
                    </div>
                    <button
                      type="button"
                      className="font-semibold text-ember hover:text-ink"
                      onClick={() => removeDocument(document)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {step === 5 && (
        <section className="step-panel space-y-6">
          <StepIntro
            stepLabel="Section F"
            title="Terms and submission"
            description="Confirm your agreement before sending the application for review. This helps keep the fundraising intake process transparent and policy-aligned."
            accent="leaf"
          />
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={state.acceptTerms}
                onChange={(event) => updateField("acceptTerms", event.target.checked)}
                className="mt-1 h-4 w-4 rounded border-slate-300"
              />
              <span className="text-sm leading-7 text-slate-700">
                I agree to the platform terms and fundraising policies. Read the{" "}
                <Link href="/terms" className="font-semibold text-leaf hover:text-ink">
                  full terms page
                </Link>
                .
              </span>
            </label>
            <FieldError message={stepErrors.acceptTerms} />
          </div>
          <div className="rounded-3xl bg-sand/70 p-5 text-sm leading-7 text-slate-700">
            Your application will be saved with a pending status and reviewed manually by our
            team. No automated approval is used in this version.
          </div>
        </section>
      )}

      {step === 6 && (
        <section className="step-panel space-y-6">
          <StepIntro
            stepLabel="Section G"
            title="Review before submission"
            description="Take a final look at the information below. You can jump back to any section and edit it before sending the application."
          />
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-3xl bg-slate-50 px-4 py-4 text-sm text-slate-600">
              <p className="font-semibold text-ink">Application status after submit</p>
              <p className="mt-2 leading-7">Pending manual review</p>
            </div>
            <div className="rounded-3xl bg-slate-50 px-4 py-4 text-sm text-slate-600">
              <p className="font-semibold text-ink">Decision delivery</p>
              <p className="mt-2 leading-7">Shared with your organization by email</p>
            </div>
            <div className="rounded-3xl bg-slate-50 px-4 py-4 text-sm text-slate-600">
              <p className="font-semibold text-ink">Current confidence check</p>
              <p className="mt-2 leading-7">{completedSteps}/{formSteps.length} sections ready</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="review-panel">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-ink">Organization</h3>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-leaf hover:text-ink"
                  onClick={() => jumpToStep(0)}
                >
                  <Pencil className="h-4 w-4" />
                  Edit
                </button>
              </div>
              <div className="grid gap-3">
                <ReviewItem label="Organization Name" value={state.organizationName} />
                <ReviewItem label="Registration Number / Tax ID" value={state.registrationNumber} />
                <ReviewItem label="Country / Location" value={state.country} />
                <ReviewItem label="Official Email" value={state.email} />
                <ReviewItem label="Phone Number" value={state.phone} />
                <ReviewItem label="Website" value={state.website || "Not provided"} />
              </div>
            </div>

            <div className="review-panel">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-ink">Contact person</h3>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-leaf hover:text-ink"
                  onClick={() => jumpToStep(1)}
                >
                  <Pencil className="h-4 w-4" />
                  Edit
                </button>
              </div>
              <div className="grid gap-3">
                <ReviewItem label="Full Name" value={state.contactName} />
                <ReviewItem label="Role" value={state.contactRole} />
                <ReviewItem label="Email" value={state.contactEmail} />
                <ReviewItem label="Phone Number" value={state.contactPhone} />
              </div>
            </div>

            <div className="review-panel md:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-ink">Campaign</h3>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-leaf hover:text-ink"
                  onClick={() => jumpToStep(2)}
                >
                  <Pencil className="h-4 w-4" />
                  Edit
                </button>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <ReviewItem label="Campaign Title" value={state.campaignTitle} />
                <ReviewItem label="Fundraising Goal" value={state.goalAmount || "Not provided"} />
                <ReviewItem label="Category" value={state.category} />
                <ReviewItem label="Short Description" value={state.shortDescription} />
                <div className="md:col-span-2">
                  <ReviewItem label="Full Description" value={state.fullDescription} />
                </div>
              </div>
            </div>

            <div className="review-panel">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-ink">Video submission</h3>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-leaf hover:text-ink"
                  onClick={() => jumpToStep(3)}
                >
                  <Pencil className="h-4 w-4" />
                  Edit
                </button>
              </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="flex items-center gap-3 text-slate-700">
                <Video className="h-5 w-5 text-leaf" />
                <div className="text-sm">
                  {hasUploadedVideos ? (
                    <>
                      <p className="font-medium text-ink">Uploaded videos</p>
                      <div className="space-y-2">
                        {videoFiles.map((video) => (
                          <div key={`${video.name}-${video.lastModified}`}>
                            <p className="font-medium text-ink">{video.name}</p>
                            <p className="text-slate-500">{formatFileSize(video.size)}</p>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="space-y-3">
                      <p className="font-medium text-ink">Pasted speaking-video links</p>
                      <p className="break-all text-slate-500">Speaking to a crowd: {state.crowdVideoLink || "Not provided"}</p>
                      <p className="break-all text-slate-500">Speaking on screen or TV station: {state.screenVideoLink || "Not provided"}</p>
                      <p className="break-all text-slate-500">Personal home speaking: {state.homeVideoLink || "Not provided"}</p>
                      <p className="break-all text-slate-500">Other speaking video: {state.otherVideoLink || "Not provided"}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
            </div>

            <div className="review-panel">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-ink">Documents</h3>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-leaf hover:text-ink"
                  onClick={() => jumpToStep(4)}
                >
                  <Pencil className="h-4 w-4" />
                  Edit
                </button>
              </div>
              <div className="grid gap-2">
                {documents.map((document) => (
                  <div
                    key={`${document.name}-${document.lastModified}`}
                    className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700"
                  >
                    <FileText className="h-4 w-4 text-leaf" />
                    <div>
                      <p className="font-medium text-ink">{document.name}</p>
                      <p className="text-xs text-slate-500">{formatFileSize(document.size)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-leaf/20 bg-leaf/5 p-5 md:col-span-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-leaf" />
                <div className="text-sm leading-7 text-slate-700">
                  <p className="font-semibold text-ink">Ready to submit</p>
                  <p>
                    Your application will be saved with a pending status and reviewed by the team.
                    You will be redirected to the confirmation page after successful submission.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {(error || progressText) && (
        <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
          {error ? <p className="text-rose-600">{error}</p> : <p className="text-slate-600">{progressText}</p>}
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-6">
        <button
          type="button"
          className="button-secondary"
          onClick={previousStep}
          disabled={step === 0 || submitting}
        >
          Back
        </button>
        <div className="flex flex-wrap gap-3">
          {step < formSteps.length - 1 ? (
            <button
              type="button"
              className="button-primary gap-2"
              onClick={() => {
                if (!validateCurrentStep()) {
                  setError(
                    step === 2 && shortDescriptionWordCount > 200
                      ? "Short description must be 200 words or fewer before continuing."
                      : "Please complete the required fields in this step before continuing."
                  );
                  return;
                }

                nextStep();
              }}
              disabled={submitting}
            >
              Continue
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              className="button-primary gap-2"
              onClick={handleSubmit}
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit Application
                  <Flag className="h-4 w-4" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}



