/**
 * Reads the S3_* settings and forgives the usual copy-paste slips:
 * spaces, "Asia Pacific (Sydney) ap-southeast-2" instead of the code,
 * a bucket URL or ARN instead of the bare bucket name.
 * Shared by the upload code and next.config (no server-only imports here).
 */
export function readS3Env() {
  const clean = (v: string | undefined) => (v ?? "").trim().replace(/^["']|["']$/g, "");

  const rawRegion = clean(process.env.S3_REGION);
  const region = rawRegion.match(/[a-z]{2}(?:-gov)?-[a-z]+-\d/)?.[0] ?? rawRegion;

  const rawBucket = clean(process.env.S3_BUCKET);
  const bucket =
    rawBucket.match(/^arn:aws:s3:::([^/]+)/)?.[1] ?? // arn:aws:s3:::name
    rawBucket.match(/^https?:\/\/([^./]+)\.s3[.-]/)?.[1] ?? // https://name.s3.region.amazonaws.com
    rawBucket.match(/^s3:\/\/([^/]+)/)?.[1] ?? // s3://name
    rawBucket.replace(/\/+$/, "");

  return {
    region,
    bucket,
    accessKeyId: clean(process.env.S3_ACCESS_KEY_ID),
    secretAccessKey: clean(process.env.S3_SECRET_ACCESS_KEY),
    publicUrl: clean(process.env.S3_PUBLIC_URL).replace(/\/+$/, ""),
  };
}

/** Plain-language problem with the settings, or null when they look right. */
export function s3EnvProblem(env = readS3Env()): string | null {
  if (!/^[a-z]{2}(?:-gov)?-[a-z]+-\d$/.test(env.region)) {
    return `S3_REGION should be a region code like ap-southeast-2 (got "${env.region}").`;
  }
  if (!/^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/.test(env.bucket)) {
    return `S3_BUCKET should be just the bucket name, lowercase, no spaces (got "${env.bucket}").`;
  }
  if (!/^(AKIA|ASIA)[A-Z0-9]{12,}$/.test(env.accessKeyId)) return "S3_ACCESS_KEY_ID does not look like an AWS access key (AKIA…).";
  if (env.secretAccessKey.length < 30) return "S3_SECRET_ACCESS_KEY looks too short.";
  return null;
}
