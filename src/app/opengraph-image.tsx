import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { lensMarkSvg, svgDataUri } from "@/lib/seo/brand-svg";

// Share card for the whole site. Pages can add their own opengraph-image later
// (e.g. one per blog post) and it overrides this one.
export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const [display, mono] = await Promise.all([
  readFile(join(process.cwd(), "assets/fonts/BricolageGrotesque-ExtraBold.ttf")),
  readFile(join(process.cwd(), "assets/fonts/JetBrainsMono-Medium.ttf")),
]);

export default async function OpengraphImage() {

  const ghost = svgDataUri(lensMarkSvg({ frame: "#14161D", lens: "#14161D" }));
  const mark = svgDataUri(lensMarkSvg());

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0C0D12",
          padding: "56px 64px",
          position: "relative",
          fontFamily: "Bricolage",
          color: "#F4EFE6",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
        <img src={ghost} alt="" width={560} height={607} style={{ position: "absolute", right: -90, top: 40 }} />

        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
          <img src={mark} alt="" width={84} height={91} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 24, color: "#FF5A2C", lineHeight: 1 }}>the</span>
            <span style={{ fontSize: 56, letterSpacing: -2, lineHeight: 0.95 }}>DECODERZ</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 92, letterSpacing: -4, lineHeight: 0.95 }}>
            <div style={{ display: "flex" }}>
              <span>The story&nbsp;</span>
              <span style={{ color: "#FF5A2C" }}>behind</span>
            </div>
            <span>the headline.</span>
          </div>
          <span style={{ fontFamily: "Mono", fontSize: 22, letterSpacing: 5, color: "#9A9CA8" }}>
            {siteConfig.pillarsLine}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage", data: display, style: "normal", weight: 800 },
        { name: "Mono", data: mono, style: "normal", weight: 500 },
      ],
    },
  );
}
