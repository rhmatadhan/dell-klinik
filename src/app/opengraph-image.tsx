import { ImageResponse } from "next/og";
import { klinik } from "@/data/klinik";

export const alt = `${klinik.nama}, klinik gigi keluarga`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function GambarPratinjau() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#bceecf",
        color: "#173b33",
      }}
    >
      <div style={{ fontSize: 36 }}>{klinik.nama}</div>
      <div style={{ fontSize: 88, lineHeight: 1.1, marginTop: 24 }}>
        Gigi sehat, senyum tanpa ragu
      </div>
      <div style={{ fontSize: 32, marginTop: 32 }}>
        Klinik gigi keluarga
      </div>
    </div>,
    size,
  );
}
