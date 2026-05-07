import { createClient } from "@supabase/supabase-js";

import type { StoredApplication, StoredDocument } from "@/lib/applications/types";

function getSupabaseServerClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Supabase environment variables are not configured for application storage.");
  }

  return createClient(supabaseUrl, supabaseKey, {
    auth: {
      persistSession: false
    }
  });
}

export async function createApplicationRecord(
  application: Omit<StoredApplication, "id" | "created_at">
): Promise<StoredApplication> {
  const supabase = getSupabaseServerClient();

  const { data, error } = await supabase
    .from("applications")
    .insert(application)
    .select("*")
    .single();

  if (error || !data) {
    throw new Error(error?.message || "Unable to save application record.");
  }

  return data as StoredApplication;
}

export async function createDocumentRecords(
  documents: Array<Omit<StoredDocument, "id" | "created_at">>
): Promise<StoredDocument[]> {
  if (!documents.length) {
    return [];
  }

  const supabase = getSupabaseServerClient();

  const { data, error } = await supabase.from("documents").insert(documents).select("*");

  if (error || !data) {
    throw new Error(error?.message || "Unable to save supporting document records.");
  }

  return data as StoredDocument[];
}
