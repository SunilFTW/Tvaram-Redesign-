import { ImageResponse } from "next/og";

export const alt =
  "Tvaram — Technology that connects the dots. Enterprise technology portfolio, Bengaluru.";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px 72px",
          background: "#17243a",
          color: "#f5f6f8",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.055) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 5,
                width: 44,
              }}
            >
              <div style={{ display: "flex", gap: 5 }}>
                <div
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: 999,
                    background: "#f5f6f8",
                  }}
                />
                <div
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: 999,
                    background: "#f5f6f8",
                  }}
                />
                <div
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: 999,
                    background: "#f5f6f8",
                  }}
                />
              </div>
              <div
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 999,
                  background: "#a9a4ff",
                }}
              />
              <div
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 999,
                  background: "#f5f6f8",
                }}
              />
            </div>
            <div
              style={{
                fontSize: 34,
                fontWeight: 600,
                letterSpacing: -1.4,
                color: "#f5f6f8",
              }}
            >
              tvaram
            </div>
          </div>

          <div
            style={{
              display: "flex",
              padding: "10px 18px",
              border: "1px solid rgba(255,255,255,0.18)",
              borderRadius: 999,
              fontSize: 15,
              letterSpacing: 2.4,
              textTransform: "uppercase",
              color: "#aab3c2",
            }}
          >
            Bengaluru · Est. 2025
          </div>
        </div>

        <div style={{ position: "relative", display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginBottom: 26,
              fontSize: 17,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#a9a4ff",
            }}
          >
            <div style={{ width: 44, height: 2, background: "#a9a4ff" }} />
            Enterprise technology portfolio
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 94,
              fontWeight: 600,
              lineHeight: 0.98,
              letterSpacing: -4.5,
              color: "#f5f6f8",
            }}
          >
            <span>Technology that</span>
            <span>
              connects the dots<span style={{ color: "#a9a4ff" }}>.</span>
            </span>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 26,
            borderTop: "1px solid rgba(255,255,255,0.14)",
            fontSize: 20,
            letterSpacing: 0.4,
            color: "#aab3c2",
          }}
        >
          <span>Email · Voice · Data · Finance</span>
          <span>Six products. One connected view.</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
