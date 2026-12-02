import { ImageResponse } from "next/og";

export const dynamic = "force-static";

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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#16834A",
        }}
      >
        <svg width="148" height="148" viewBox="0 0 32 32">
          <path
            fill="#5EC8F0"
            d="M12 6.4c0 0-5.1 7.4-5.1 11.2a5.1 5.1 0 0 0 10.2 0C17.1 13.8 12 6.4 12 6.4z"
          />
          <path
            fill="none"
            stroke="#5EC8F0"
            strokeWidth="1.2"
            strokeLinecap="round"
            d="M6.6 22.8c1.6.9 3.5 1.4 5.4 1.4s3.8-.5 5.4-1.4"
          />
          <path fill="#C5E86A" d="M18.8 7c5.4.3 9 4.4 9.6 9-5 .2-8.8-3-9.6-9z" />
          <path
            fill="none"
            stroke="#12452B"
            strokeWidth="0.75"
            strokeLinecap="round"
            d="M19 7.4c1.7 3.3 4.4 6.4 9 7.8"
          />
          <path
            fill="none"
            stroke="#F28C28"
            strokeWidth="2.15"
            strokeLinecap="round"
            d="M8 25c5.6-1.5 13.2-4.8 19.2-10.6"
          />
        </svg>
      </div>
    ),
    size,
  );
}
