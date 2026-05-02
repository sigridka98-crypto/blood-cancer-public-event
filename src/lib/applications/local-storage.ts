import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import type { UploadedAsset } from "@/lib/applications/types";

const MAX_VIDEO_BYTES = 100 * 1024 * 1024;
const PUBLIC_UPLOAD_ROOT = path.join(process.cwd(), "public", "uploads");

function sanitizeFileName(fileName: string) {
  return fileName.replace(/[^a-zA-Z0-9.\-_]/g, "-");
}

async function ensureDirectory(directory: string) {
  await mkdir(directory, { recursive: true });
}

async function saveBufferToPublicDirectory(
  buffer: Buffer,
  directorySegments: string[],
  originalName: string
) {
  const safeName = sanitizeFileName(originalName);
  const fileName = `${Date.now()}-${safeName}`;
  const targetDirectory = path.join(PUBLIC_UPLOAD_ROOT, ...directorySegments);
  const absolutePath = path.join(targetDirectory, fileName);

  await ensureDirectory(targetDirectory);
  await writeFile(absolutePath, buffer);

  return `/uploads/${directorySegments.join("/")}/${fileName}`;
}

export async function storeVideoFiles(
  applicationId: string,
  files: File[]
): Promise<UploadedAsset[]> {
  return Promise.all(
    files.map(async (file) => {
      if (file.size > MAX_VIDEO_BYTES) {
        throw new Error("Each video upload must be 100MB or smaller.");
      }

      const buffer = Buffer.from(await file.arrayBuffer());
      const fileUrl = await saveBufferToPublicDirectory(buffer, ["videos", applicationId], file.name);

      return {
        fileName: file.name,
        fileType: file.type || "application/octet-stream",
        fileUrl
      };
    })
  );
}

export async function storeDocumentFiles(
  applicationId: string,
  files: File[]
): Promise<UploadedAsset[]> {
  return Promise.all(
    files.map(async (file) => {
      const buffer = Buffer.from(await file.arrayBuffer());
      const fileUrl = await saveBufferToPublicDirectory(
        buffer,
        ["documents", applicationId],
        file.name
      );

      return {
        fileName: file.name,
        fileType: file.type || "application/octet-stream",
        fileUrl
      };
    })
  );
}
