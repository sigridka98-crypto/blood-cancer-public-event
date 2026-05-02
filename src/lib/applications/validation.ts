import { categories } from "@/lib/types";

import type { ApplicationSubmissionInput } from "@/lib/applications/types";

export type ValidationResult =
  | { success: true }
  | { success: false; message: string };

const MAX_VIDEO_FILES = 4;

function countWords(value: string) {
  return value.trim() ? value.trim().split(/\s+/).length : 0;
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidUrl(value: string) {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

function getPastedVideoLinks(input: ApplicationSubmissionInput) {
  return [
    input.crowdVideoLink.trim(),
    input.screenVideoLink.trim(),
    input.homeVideoLink.trim(),
    input.otherVideoLink.trim()
  ].filter(Boolean);
}

export function validateSubmissionInput(
  input: ApplicationSubmissionInput,
  options: {
    videoFileCount: number;
    documentCount: number;
  }
): ValidationResult {
  const shortDescriptionWordCount = countWords(input.shortDescription);
  const goalAmount = Number(input.goalAmount);
  const pastedVideoLinks = getPastedVideoLinks(input);

  if (!input.organizationName.trim()) {
    return { success: false, message: "Organization name is required." };
  }

  if (!input.registrationNumber.trim()) {
    return { success: false, message: "Registration number or tax ID is required." };
  }

  if (!input.country.trim()) {
    return { success: false, message: "Country or location is required." };
  }

  if (!isValidEmail(input.email.trim())) {
    return { success: false, message: "A valid official email address is required." };
  }

  if (!input.phone.trim()) {
    return { success: false, message: "Phone number is required." };
  }

  if (!input.contactName.trim()) {
    return { success: false, message: "Contact full name is required." };
  }

  if (!input.contactRole.trim()) {
    return { success: false, message: "Contact role is required." };
  }

  if (!isValidEmail(input.contactEmail.trim())) {
    return { success: false, message: "A valid contact email is required." };
  }

  if (!input.contactPhone.trim()) {
    return { success: false, message: "Contact phone number is required." };
  }

  if (!input.campaignTitle.trim()) {
    return { success: false, message: "Campaign title is required." };
  }

  if (!input.shortDescription.trim()) {
    return { success: false, message: "Short description is required." };
  }

  if (shortDescriptionWordCount > 200) {
    return { success: false, message: "Short description must be 200 words or fewer." };
  }

  if (!input.fullDescription.trim()) {
    return { success: false, message: "Full description is required." };
  }

  if (!Number.isFinite(goalAmount) || goalAmount < 0) {
    return { success: false, message: "Fundraising goal must be a valid amount." };
  }

  if (!categories.includes(input.category)) {
    return { success: false, message: "Please choose a valid campaign category." };
  }

  if (options.videoFileCount === 0 && pastedVideoLinks.length === 0) {
    return { success: false, message: "Upload up to four videos or paste at least one speaking-video link." };
  }

  if (options.videoFileCount > 0 && pastedVideoLinks.length > 0) {
    return { success: false, message: "Choose either uploaded videos or pasted video links, not both." };
  }

  if (options.videoFileCount > MAX_VIDEO_FILES) {
    return { success: false, message: "You can upload up to four videos only." };
  }

  if (pastedVideoLinks.some((link) => !isValidUrl(link))) {
    return { success: false, message: "Each pasted video link must be a valid URL." };
  }

  if (!input.acceptTerms) {
    return { success: false, message: "You must agree to the platform terms before submitting." };
  }

  if (input.website.trim() && !isValidUrl(input.website.trim())) {
    return { success: false, message: "Website must be a valid URL." };
  }

  return { success: true };
}

