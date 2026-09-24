import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const alt = `${site.name} — ${site.kind} in ${site.address.city}, ${site.address.region}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(path.join(process.cwd(), "public/assets/logo-mark.png"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, background: "#0f3340", color: "#ffffff", borderBottom: "18px solid #c6d85b" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        {/* Local bytes keep image generation independent of network access. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${logo.toString("base64")}`} width="144" height="144" alt="Dependable Care cross mark" />
        <div style={{ fontSize: 68, fontWeight: 700 }}>{site.name}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 46, color: "#c6d85b" }}>{site.kind}</div>
        <div style={{ fontSize: 32, color: "#edf2f0" }}>{`${site.address.city}, ${site.address.region}`}</div>
      </div>
    </div>,
    size,
  );
}
