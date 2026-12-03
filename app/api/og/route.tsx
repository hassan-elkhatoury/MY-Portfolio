import { ImageResponse } from "next/og"
import { profile } from "@/lib/portfolio-data"

export const runtime = "edge"

export async function GET() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", backgroundImage: "linear-gradient(120deg,#0a0f1c,#191e42)", color: "#eef2ff", padding: 72 }}>
      <div style={{ display: "flex", fontSize: 25 }}>{profile.name} · {profile.title}</div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 94, fontWeight: 700, lineHeight: 1.05, letterSpacing: -4 }}><span>Building systems</span><span style={{ color: "#9a90ff" }}>that just work.</span></div>
      <div style={{ display: "flex", fontSize: 22, color: "#adb9d2" }}>Marrakech, Morocco · Seeking PFE 2027</div>
    </div>, { width: 1200, height: 630 }
  )
}
