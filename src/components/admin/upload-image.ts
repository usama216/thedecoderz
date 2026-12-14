"use client";

import { requestImageUpload } from "@/lib/posts/actions";

/** Uploads an image straight to S3 and returns its public URL. Throws with a readable message. */
export async function uploadImage(file: File): Promise<string> {
  const result = await requestImageUpload({ name: file.name, type: file.type, size: file.size });
  if ("error" in result) throw new Error(result.error);

  const response = await fetch(result.uploadUrl, { method: "PUT", headers: result.headers, body: file });
  if (!response.ok) throw new Error(`Upload failed (${response.status}). Check the bucket's CORS settings.`);
  return result.publicUrl;
}
