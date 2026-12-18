import { ImageResponse } from "next/og";
import { BUSINESS } from "@/data/business";

export const alt =
  "BLS Laptop Service — Precision Laptop, Desktop, Mobile, Tablet & Custom PC Workshop in Old Pallavaram";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "radial-gradient(circle at 82% 28%, rgba(13, 74, 143, 0.45) 0%, rgba(6, 9, 17, 1) 62%)",
          backgroundColor: "#060911",
          color: "#F4F6FA",
          fontFamily: "sans-serif",
          border: "2px solid #1E293B",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              padding: "10px 18px",
              borderRadius: "12px",
              backgroundColor: "#0D4A8F",
              border: "2px solid #0095D9",
            }}
          >
            <span
              style={{
                fontSize: "28px",
                fontWeight: 700,
                letterSpacing: "0.06em",
                color: "#FFFFFF",
              }}
            >
              BLS
            </span>
            <span style={{ fontSize: "16px", color: "#F2C924", fontWeight: 600 }}>
              THE MODERN PRECISION STUDIO
            </span>
          </div>

          <span style={{ fontSize: "20px", color: "#22B8F0" }}>
            OLD PALLAVARAM · CHENNAI 600117
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.08,
              color: "#F4F6FA",
            }}
          >
            {BUSINESS.identity.name}
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#9AA8C0",
            }}
          >
            Chip-level laptop &amp; desktop repair, custom PC builds, and all-brand mobile &amp;
            tablet service.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid #1E293B",
            fontSize: "22px",
          }}
        >
          <span style={{ color: "#10B981", fontWeight: 600 }}>
            WhatsApp &amp; Call: {BUSINESS.contacts.primary.displayNumber}
          </span>
          <span style={{ color: "#F2C924" }}>
            {BUSINESS.location.addressLine1}, {BUSINESS.location.addressLine2}
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
