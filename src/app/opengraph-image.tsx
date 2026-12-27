import { ImageResponse } from "next/og";

export const alt =
  "Kishan Lokhil — DevOps Engineer focused on SRE, Platform Engineering, and DevSecOps";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          color: "#f8fafc",
          background: "linear-gradient(135deg, #050816 0%, #172554 100%)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            marginBottom: "20px",
            color: "#93c5fd",
            fontSize: 28,
            fontWeight: 700,
          }}
        >
          DEVOPS ENGINEER · INDIA
        </div>
        <div style={{ display: "flex", fontSize: 76, fontWeight: 800 }}>
          Kishan Lokhil
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "20px",
            color: "#cbd5e1",
            fontSize: 32,
          }}
        >
          SRE · Platform Engineering · DevSecOps
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "36px",
            color: "#bfdbfe",
            fontSize: 24,
          }}
        >
          Kubernetes · Cloud Infrastructure · CI/CD Automation
        </div>
      </div>
    ),
    size,
  );
}
