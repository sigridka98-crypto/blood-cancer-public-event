import { NextResponse } from "next/server";

import type { ApplicationSubmissionInput } from "@/lib/applications/types";
import { submitApplication } from "@/lib/applications/service";

function getString(formData: FormData, key: keyof ApplicationSubmissionInput) {
  return String(formData.get(key) || "");
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const input: ApplicationSubmissionInput = {
      organizationName: getString(formData, "organizationName"),
      registrationNumber: getString(formData, "registrationNumber"),
      country: getString(formData, "country"),
      email: getString(formData, "email"),
      phone: getString(formData, "phone"),
      website: getString(formData, "website"),
      contactName: getString(formData, "contactName"),
      contactRole: getString(formData, "contactRole"),
      contactEmail: getString(formData, "contactEmail"),
      contactPhone: getString(formData, "contactPhone"),
      campaignTitle: getString(formData, "campaignTitle"),
      shortDescription: getString(formData, "shortDescription"),
      fullDescription: getString(formData, "fullDescription"),
      goalAmount: getString(formData, "goalAmount"),
      category: getString(formData, "category"),
      crowdVideoLink: getString(formData, "crowdVideoLink"),
      screenVideoLink: getString(formData, "screenVideoLink"),
      homeVideoLink: getString(formData, "homeVideoLink"),
      otherVideoLink: getString(formData, "otherVideoLink"),
      acceptTerms: formData.get("acceptTerms") === "true"
    };

    const videoEntries = formData.getAll("videoFiles");
    const videoFiles = videoEntries.filter(
      (entry): entry is File => entry instanceof File && entry.size > 0
    );

    const documentEntries = formData.getAll("documents");
    const documents = documentEntries.filter(
      (entry): entry is File => entry instanceof File && entry.size > 0
    );

    const result = await submitApplication(input, {
      videoFiles,
      documents
    });

    return NextResponse.json(
      {
        success: true,
        applicationId: result.id,
        status: result.status
      },
      { status: 201 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Something went wrong while submitting the application.";

    return NextResponse.json(
      {
        success: false,
        message
      },
      { status: 400 }
    );
  }
}
