export type ApplicationStatus = "pending" | "approved" | "rejected";

export type ApplicationRecord = {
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

export type DocumentRecord = {
  id: string;
  application_id: string;
  file_url: string;
  file_type: string;
  file_name: string | null;
  created_at: string;
};

export const categories = [
  "Leukemia",
  "Blood cancer support",
  "Research",
  "Patient care",
  "Awareness",
  "Community outreach"
];

export const formSteps = [
  "Organization",
  "Host",
  "Campaign",
  "Video",
  "Documents",
  "Terms",
  "Review"
];
