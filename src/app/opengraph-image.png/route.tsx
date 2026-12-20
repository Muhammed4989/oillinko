import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Render once at build time, keeping the public address of the original card.
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{
        display: "flex", flexDirection: "column", justifyContent: "space-between",
        width: "100%", height: "100%", padding: "60px 76px",
        background: "#132b40", color: "#ffffff", borderTop: "16px solid #f97316",
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ color: "#fb923c", fontSize: 42, letterSpacing: 5, fontWeight: 700 }}>
            {site.name.toUpperCase()}
          </div>
          <div style={{ color: "#d7e3ed", fontSize: 30 }}>{site.headOffice.address}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 78, fontWeight: 700, lineHeight: 1.14, letterSpacing: -2 }}>
          <div>Oil &amp; Gas Equipment</div>
          <div>Sourcing &amp; Procurement</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px solid #527087", paddingTop: 32, fontSize: 32 }}>
          <div style={{ color: "#d7e3ed" }}>Specifications, sourcing and quotations</div>
          <div style={{ color: "#fb923c", fontWeight: 700 }}>{new URL(site.domain).host}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
