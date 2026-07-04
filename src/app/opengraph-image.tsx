import { ImageResponse } from "next/og";

export const alt =
  "RantauDrive — self-drive cars and scooters for exploring West Sumatra's highlands";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// OG image mirrors the hero: dark cinematic highland band, brand mark,
// headline, and the deep-teal accent. Elegant modern mobility.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #0b3b37 100%)",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* soft teal glow */}
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -120,
            width: 520,
            height: 520,
            borderRadius: 520,
            background: "radial-gradient(closest-side, rgba(45,212,191,0.35), rgba(45,212,191,0))",
          }}
        />

        {/* Brand row */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#f8fafc",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#0f172a",
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            R
          </div>
          <div
            style={{
              color: "#f8fafc",
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: -0.5,
            }}
          >
            RantauDrive
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: "#2dd4bf",
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: 2,
            }}
          >
            <span>BUKITTINGGI · WEST SUMATRA</span>
          </div>
          <div
            style={{
              color: "#f8fafc",
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -1.5,
              maxWidth: 900,
            }}
          >
            Explore the Minangkabau highlands on your own terms.
          </div>
          <div style={{ color: "#cbd5e1", fontSize: 28, maxWidth: 860 }}>
            Self-drive cars · chauffeur trips · scooters — clean, insured, and
            transparently priced.
          </div>
        </div>

        {/* Footer chips */}
        <div style={{ display: "flex", gap: 14 }}>
          {["Harau Valley", "Lake Maninjau", "Sianok Canyon", "Padang · PDG"].map(
            (t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  color: "#e2e8f0",
                  fontSize: 22,
                  padding: "10px 20px",
                  borderRadius: 999,
                  background: "rgba(248,250,252,0.08)",
                  border: "1px solid rgba(226,232,240,0.18)",
                }}
              >
                {t}
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}
