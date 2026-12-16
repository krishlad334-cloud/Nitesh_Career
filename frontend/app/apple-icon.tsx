import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B192C",
          borderRadius: 40,
          border: "6px solid rgba(201, 164, 92, 0.55)",
          color: "#C9A45C",
        }}
      >
        <span
          style={{
            fontSize: 104,
            fontWeight: 700,
            fontFamily: "Georgia, serif",
            lineHeight: 1,
          }}
        >
          N
        </span>
        <div
          style={{
            width: 64,
            height: 6,
            borderRadius: 999,
            background: "#C9A45C",
            marginTop: 8,
            opacity: 0.85,
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
