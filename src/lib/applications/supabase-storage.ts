import { randomUUID } from "node:crypto";

import { createClient } from "@supabase/supabase-js";

import type { UploadedAsset } from "@/lib/applications/types";

const DOCUMENT_BUCKET = "documents";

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

function sanitizeFileName(fileName: string) {
  return fileName.replace(/[^a-zA-Z0-9.\-_]/g, "-");
}

function buildDocumentPath(applicationId: string, originalName: string) {
  const safeName = sanitizeFileName(originalName);
  return `applications/${applicationId}/${Date.now()}-${randomUUID()}-${safeName}`;
}

export async function storeDocumentFiles(
  applicationId: string,
  files: File[]
): Promise<UploadedAsset[]> {
  const supabase = getSupabaseServerClient();

  return Promise.all(
    files.map(async (file) => {
      const objectPath = buildDocumentPath(applicationId, file.name);
      const arrayBuffer = await file.arrayBuffer();

      const { error: uploadError } = await supabase.storage
        .from(DOCUMENT_BUCKET)
        .upload(objectPath, arrayBuffer, {
          contentType: file.type || "application/octet-stream",
          upsert: false
        });

      if (uploadError) {
        throw new Error(uploadError.message);
      }

      const { data: publicUrlData } = supabase.storage
        .from(DOCUMENT_BUCKET)
        .getPublicUrl(objectPath);

      return {
        fileName: file.name,
        fileType: file.type || "application/octet-stream",
        fileUrl: publicUrlData.publicUrl
      };
    })
  );
}
