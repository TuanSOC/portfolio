import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 60% 45%, rgba(229, 34, 45, 0.22) 0%, rgba(9, 9, 11, 0) 60%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
          borderTop: "6px solid #e5222d",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 18, color: "#e5222d", fontWeight: 700, letterSpacing: "0.14em" }}>
          SYSTEMS · INFRASTRUCTURE · NETWORKING · SOC/IR · R&amp;D
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 82, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 0.95 }}>
            PHAM MINH TUAN.
          </div>
          <div style={{ fontSize: 28, color: "#a1a1aa", lineHeight: 1.35, maxWidth: 920 }}>
            Cybersecurity, Systems &amp; Infrastructure Engineer — Kafka, Proxmox, OSI Networking, SOC/IR, AI Automation &amp; Security R&amp;D.
          </div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {["0.92 ROC-AUC ML", "4+ Telemetry Sources", "Cosigma + SWS", "6 Verified Certs"].map((chip) => (
            <div
              key={chip}
              style={{
                display: "flex",
                padding: "10px 18px",
                border: "1px solid rgba(255,255,255,0.16)",
                borderRadius: 6,
                backgroundColor: "rgba(255,255,255,0.04)",
                fontSize: 16,
                color: "#f4f4f5",
                fontWeight: 600,
              }}
            >
              {chip}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
