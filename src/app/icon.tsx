import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Clean modern monogram: "R" mark on deep-slate with teal underline accent.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0f172a",
          borderRadius: 7,
          position: "relative",
        }}
      >
        <div
          style={{
            fontSize: 21,
            fontWeight: 700,
            color: "#f8fafc",
            fontFamily: "sans-serif",
            lineHeight: 1,
          }}
        >
          R
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 6,
            width: 14,
            height: 3,
            borderRadius: 2,
            background: "#2dd4bf",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
