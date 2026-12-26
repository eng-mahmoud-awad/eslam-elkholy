import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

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
          backgroundColor: "#271A14",
          padding: "5px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1.5px solid rgba(184, 155, 114, 0.55)",
            color: "#B89B72",
            fontSize: 28,
            fontWeight: 700,
            fontFamily: "Georgia, serif",
            letterSpacing: "-0.04em",
          }}
        >
          EK
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
