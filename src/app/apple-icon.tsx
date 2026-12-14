import { ImageResponse } from "next/og";
import { lensMarkSvg, svgDataUri } from "@/lib/seo/brand-svg";

// Home-screen icon for iPhone/iPad (iOS rounds the corners itself).
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0C0D12",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
        <img src={svgDataUri(lensMarkSvg())} alt="" width={112} height={121} />
      </div>
    ),
    size,
  );
}
