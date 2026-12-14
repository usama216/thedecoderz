import { readS3Env } from "./s3-env";

/**
 * Hostname that serves uploaded images (S3 bucket or CloudFront). Images on
 * this host go through Next.js image optimisation; images from anywhere else
 * are shown as-is, so the optimiser can't be used to proxy arbitrary sites.
 * Used by next.config.ts and by the image components.
 */
export function mediaHostname(): string | null {
  const { publicUrl, bucket, region } = readS3Env();
  const url = publicUrl || (bucket && region ? `https://${bucket}.s3.${region}.amazonaws.com` : "");
  if (!url) return null;
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
}

export function isOptimizableImage(src: string): boolean {
  const host = mediaHostname();
  if (!host) return false;
  try {
    return new URL(src).hostname === host;
  } catch {
    return false;
  }
}
