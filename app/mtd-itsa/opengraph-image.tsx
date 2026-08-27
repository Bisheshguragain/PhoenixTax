import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "MTD ITSA support from Phoenix Tax Accountancy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "76px", color: "white", background: "linear-gradient(135deg, #1e3a5f 0%, #1a1a2e 72%)", fontFamily: "serif" }}>
        <div style={{ display: "flex", alignItems: "center", color: "#c9a84c", fontSize: 30, fontWeight: 700, letterSpacing: 4, textTransform: "uppercase" }}>Phoenix Tax Accountancy</div>
        <div style={{ width: 150, height: 6, margin: "28px 0", background: "linear-gradient(90deg, #d63031, #c9a84c)" }} />
        <div style={{ display: "flex", fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>MTD ITSA Support</div>
        <div style={{ display: "flex", marginTop: 25, maxWidth: 900, color: "#e8dcc0", fontSize: 33, lineHeight: 1.25 }}>Self Assessment, CIS and digital records support for sole traders and landlords.</div>
        <div style={{ display: "flex", marginTop: 44, color: "#ffffff", fontSize: 24 }}>Free consultation · Fixed pricing from £150</div>
      </div>
    ),
    size,
  );
}
