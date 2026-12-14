import "server-only";
import { randomUUID } from "node:crypto";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { readS3Env, s3EnvProblem } from "./s3-env";

/**
 * Image uploads go straight from the browser to S3 with a short-lived
 * pre-signed URL, so files never pass through (or count against) Vercel.
 *
 * Env (names avoid AWS_*, which Vercel reserves):
 *   S3_REGION, S3_BUCKET, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY
 *   S3_PUBLIC_URL (optional) — CloudFront or bucket URL that serves the files.
 *
 * Every file goes under the "thedecoderz/" folder, so the bucket can be shared
 * with other projects (khidmathomecare) without their files ever mixing.
 */

const KEY_PREFIX = "thedecoderz/";

export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"] as const;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

function config() {
  const env = readS3Env();
  if (!env.region || !env.bucket || !env.accessKeyId || !env.secretAccessKey) return null;
  return {
    region: env.region,
    bucket: env.bucket,
    credentials: { accessKeyId: env.accessKeyId, secretAccessKey: env.secretAccessKey },
    publicUrl: env.publicUrl || `https://${env.bucket}.s3.${env.region}.amazonaws.com`,
  };
}

/** Why uploads cannot work with the current settings (shown to admins), or null. */
export const uploadConfigProblem = () => s3EnvProblem();

export const isUploadConfigured = () => config() !== null;

let client: S3Client | undefined;

export async function createImageUpload(fileName: string, contentType: string) {
  const cfg = config();
  if (!cfg) throw new Error("Image uploads are not configured.");

  client ??= new S3Client({
    region: cfg.region,
    credentials: cfg.credentials,
    // Otherwise the SDK signs a checksum of an empty body and browser uploads fail.
    requestChecksumCalculation: "WHEN_REQUIRED",
  });

  const now = new Date();
  const ext = (fileName.split(".").pop() || "img").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5);
  const base = fileName
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  const key = `${KEY_PREFIX}uploads/${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${randomUUID()}-${base || "image"}.${ext}`;

  const cacheControl = "public, max-age=31536000, immutable";
  const uploadUrl = await getSignedUrl(
    client,
    new PutObjectCommand({ Bucket: cfg.bucket, Key: key, ContentType: contentType, CacheControl: cacheControl }),
    { expiresIn: 120 },
  );

  // The browser must send exactly these headers: they are part of the signature.
  return {
    uploadUrl,
    headers: { "Content-Type": contentType, "Cache-Control": cacheControl },
    publicUrl: `${cfg.publicUrl}/${key}`,
  };
}
