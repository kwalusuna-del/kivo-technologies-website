import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "KIVO Technologies — Building Tomorrow, Today";
export const size = { width: 1200, height: 630 };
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
          padding: "72px",
          color: "#FFFFFF",
          background: "radial-gradient(circle at 78% 28%, #4b1015 0%, #171014 36%, #09090c 76%)",
          fontFamily: "Arial, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", right: "-110px", top: "-190px", width: "620px", height: "620px", border: "1px solid rgba(255,255,255,.13)", borderRadius: "50%", display: "flex" }} />
        <div style={{ position: "absolute", right: "-30px", top: "-110px", width: "460px", height: "460px", border: "1px solid rgba(181,18,27,.55)", borderRadius: "50%", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{ width: "72px", height: "72px", borderRadius: "16px", background: "#B5121B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "54px", fontWeight: 900 }}>K</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: "34px", fontWeight: 800, letterSpacing: "5px" }}>
            KIVO
            <span style={{ fontSize: "13px", letterSpacing: "6px", color: "#c8c1c1", marginTop: "3px" }}>TECHNOLOGIES</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: "850px" }}>
          <div style={{ color: "#ef777e", fontSize: "18px", letterSpacing: "5px", marginBottom: "22px" }}>KNOWLEDGE · INNOVATION · VISION · OPPORTUNITIES</div>
          <div style={{ fontSize: "68px", lineHeight: 1.08, fontWeight: 800, letterSpacing: "-2px" }}>Building Tomorrow,<br />Today.</div>
          <div style={{ fontSize: "25px", color: "#c8c1c1", marginTop: "25px" }}>Software · Business Systems · IT · Networking</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "17px", color: "#aaa1a1", letterSpacing: "2px" }}>
          <span>KIVOTECHNOLOGIES.CO.KE</span>
          <span>TECHNOLOGY THAT MOVES YOU FORWARD</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
