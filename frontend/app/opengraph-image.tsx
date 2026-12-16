import { ImageResponse } from "next/og";

export const alt =
  "Nitesh Malviya — Founder of TimePe Accounting Services | Accounting & Finance Professional";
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
          padding: "64px 72px",
          background: "#0B192C",
          color: "#FFFFFF",
          border: "10px solid #102542",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row: Monogram + Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 18,
                background: "#102542",
                border: "2px solid rgba(201, 164, 92, 0.55)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 34,
                fontWeight: 700,
                fontFamily: "Georgia, serif",
                color: "#C9A45C",
              }}
            >
              N
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: "#FFFFFF",
                  letterSpacing: "0.02em",
                }}
              >
                Nitesh Malviya
              </span>
              <span
                style={{
                  fontSize: 15,
                  color: "#C9A45C",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  marginTop: 4,
                }}
              >
                Founder of TimePe Accounting Services
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "10px 22px",
              borderRadius: 999,
              background: "rgba(201, 164, 92, 0.14)",
              border: "1px solid rgba(201, 164, 92, 0.45)",
              color: "#C9A45C",
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            13+ Years Experience
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <h1
            style={{
              fontSize: 54,
              fontWeight: 700,
              lineHeight: 1.15,
              margin: 0,
              color: "#FFFFFF",
            }}
          >
            Experience Builds Knowledge. Knowledge Builds Better Decisions.
          </h1>
          <p
            style={{
              fontSize: 24,
              lineHeight: 1.45,
              margin: 0,
              color: "#CBD5E1",
              maxWidth: "960px",
            }}
          >
            Financial Accounting • GST &amp; Income Tax Compliance • Business Advisory • TimePe Accounting Software
          </p>
        </div>

        {/* Bottom Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 24,
            borderTop: "1px solid rgba(201, 164, 92, 0.28)",
            fontSize: 18,
            color: "#94A3B8",
          }}
        >
          <span>Surat, Gujarat, India</span>
          <span style={{ color: "#C9A45C", fontWeight: 600 }}>
            timepeservice.com • +91 8141001515
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
