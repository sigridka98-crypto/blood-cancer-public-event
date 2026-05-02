import type { ApplicationStatus } from "@/lib/types";

export type ApplicationSubmissionInput = {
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

export type UploadedAsset = {
  fileName: string;
  fileType: string;
  fileUrl: string;
};

export type StoredApplication = {
  id: string;
  organization_name: string;
  registration_number: string;
  country: string;
  email: string;
  phone: string;
  website: string | null;
  contact_name: string;
  contact_role: string;
  contact_email: string;
  contact_phone: string;
  campaign_title: string;
  short_description: string;
  full_description: string;
  goal_amount: number;
  category: string;
  video_url: string;
  status: ApplicationStatus;
  created_at: string;
};

export type StoredDocument = {
  id: string;
  application_id: string;
  file_url: string;
  file_type: string;
  file_name: string | null;
  created_at: string;
};

export type LocalDatabase = {
  applications: StoredApplication[];
  documents: StoredDocument[];
};
