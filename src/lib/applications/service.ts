import { randomUUID } from "node:crypto";

import { createApplicationRecord, createDocumentRecords } from "@/lib/applications/local-repository";
import { storeDocumentFiles, storeVideoFiles } from "@/lib/applications/local-storage";
import type { ApplicationSubmissionInput } from "@/lib/applications/types";
import { validateSubmissionInput } from "@/lib/applications/validation";

function formatPastedVideoLinks(input: ApplicationSubmissionInput) {
  const entries = [
    ["Speaking to a crowd", input.crowdVideoLink.trim()],
    ["Speaking on screen or TV station", input.screenVideoLink.trim()],
    ["Personal home speaking", input.homeVideoLink.trim()],
    ["Other speaking video", input.otherVideoLink.trim()]
  ].filter(([, value]) => value);

  return entries.map(([label, value]) => `${label}: ${value}`).join("\n");
}

function formatUploadedVideoLinks(assets: { fileName: string; fileUrl: string }[]) {
  return assets
    .map((asset, index) => `Video ${index + 1}: ${asset.fileName} - ${asset.fileUrl}`)
    .join("\n");
}

export async function submitApplication(
  input: ApplicationSubmissionInput,
  files: {
    videoFiles: File[];
    documents: File[];
  }
) {
  const validation = validateSubmissionInput(input, {
    videoFileCount: files.videoFiles.length,
    documentCount: files.documents.length
  });

  if (!validation.success) {
    throw new Error(validation.message);
  }

  const applicationId = randomUUID();

  const videoAssets = files.videoFiles.length > 0
    ? await storeVideoFiles(applicationId, files.videoFiles)
    : [];

  const application = await createApplicationRecord({
    organization_name: input.organizationName.trim(),
    registration_number: input.registrationNumber.trim(),
    country: input.country.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    website: input.website.trim() || null,
    contact_name: input.contactName.trim(),
    contact_role: input.contactRole.trim(),
    contact_email: input.contactEmail.trim(),
    contact_phone: input.contactPhone.trim(),
    campaign_title: input.campaignTitle.trim(),
    short_description: input.shortDescription.trim(),
    full_description: input.fullDescription.trim(),
    goal_amount: Number(input.goalAmount),
    category: input.category,
    video_url: videoAssets.length > 0 ? formatUploadedVideoLinks(videoAssets) : formatPastedVideoLinks(input),
    status: "pending"
  });

  const documentAssets = await storeDocumentFiles(application.id, files.documents);

  await createDocumentRecords(
    documentAssets.map((asset) => ({
      application_id: application.id,
      file_url: asset.fileUrl,
      file_type: asset.fileType,
      file_name: asset.fileName
    }))
  );

  return {
    id: application.id,
    status: application.status
  };
}
