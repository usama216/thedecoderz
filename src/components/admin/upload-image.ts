"use client";

import { requestImageUpload } from "@/lib/posts/actions";

/** Uploads an image straight to S3 and returns its public URL. Throws with a readable message. */
export async function uploadImage(file: File): Promise<string> {
  let result: Awaited<ReturnType<typeof requestImageUpload>>;
  try {
    result = await requestImageUpload({ name: file.name, type: file.type, size: file.size });
  } catch (error) {
    // After a new deploy, a page opened earlier calls an action the server no longer has.
    if (error instanceof Error && /Server Action/i.test(error.message)) {
      throw new Error("The site was just updated. Reload this page (Ctrl+Shift+R) and try again — save your work first.");
    }
    throw error;
  }
  if ("error" in result) throw new Error(result.error);

  let response: Response;
  try {
    response = await fetch(result.uploadUrl, { method: "PUT", headers: result.headers, body: file });
  } catch {
    // The browser blocks the request before it reaches S3 when CORS is wrong.
    throw new Error("The upload was blocked. Check the bucket's CORS rule allows PUT from this website.");
  }
  if (response.status === 403) {
    throw new Error("S3 refused the upload (403). Check the IAM user's policy and the bucket name.");
  }
  if (!response.ok) throw new Error(`Upload failed (${response.status}).`);
  return result.publicUrl;
}
