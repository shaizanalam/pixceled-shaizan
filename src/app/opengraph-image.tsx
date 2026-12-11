import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/portfolio";

export const alt = `${PROFILE.name} — Full-Stack Developer, AI Builder & IoT Tinkerer`;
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
          backgroundColor: "#8ed2f2",
          color: "#15111f",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top Content Card */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "56px 64px 0 64px",
            gap: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                width: "24px",
                height: "24px",
                backgroundColor: "#f29b38",
                border: "4px solid #15111f",
              }}
            />
            <span>WORLD 1 · {PROFILE.location}</span>
          </div>

          <div
            style={{
              fontSize: "92px",
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: "0.02em",
              color: "#fff7e6",
              textShadow: "6px 6px 0 #15111f",
              textTransform: "uppercase",
            }}
          >
            {PROFILE.name}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              backgroundColor: "#fff7e6",
              border: "5px solid #15111f",
              boxShadow: "10px 10px 0 #15111f",
              padding: "28px 34px",
              maxWidth: "960px",
              gap: "12px",
            }}
          >
            <div
              style={{
                fontSize: "30px",
                fontWeight: 700,
                color: "#15111f",
              }}
            >
              {PROFILE.playerClass}
            </div>
            <div
              style={{
                fontSize: "22px",
                lineHeight: 1.4,
                color: "#2a2142",
              }}
            >
              XPLORA 6.0 · Chhattisgarh Coaching Institute · Gillu AI · NutriMentor · ESP32 IoT
            </div>
          </div>
        </div>

        {/* Bottom Retro Ground Bar */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
          }}
        >
          <div style={{ height: "14px", backgroundColor: "#74c48c" }} />
          <div style={{ height: "10px", backgroundColor: "#2f7a5b" }} />
          <div style={{ height: "5px", backgroundColor: "#15111f" }} />
          <div
            style={{
              height: "84px",
              backgroundColor: "#2a2142",
              color: "#fff7e6",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 64px",
              fontSize: "22px",
              fontWeight: 600,
              letterSpacing: "0.06em",
            }}
          >
            <span>GITHUB.COM/{PROFILE.githubHandle.toUpperCase()}</span>
            <span style={{ color: "#f8cc47" }}>SHAIZAN.RUNS-ON.DEV</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
