import type { CSSProperties } from "react";

interface BlockProps {
  x: number;
  y: number;
  h: number;
  w: number;
  bg?: string;
}

const blockStyle = (
  left: number,
  top: number,
  h: number,
  w: number,
  bg = "red"
): CSSProperties => ({
  position: "absolute",
  left,
  top,
  width: w,
  height: h,
  backgroundColor: bg,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "8px",
  userSelect: "none",
  cursor: "grab",
  color: "white",
  fontWeight: "bold",
  boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
});

export default function MovingBlock({ x, y, h, w, bg }: BlockProps) {
  return <div style={blockStyle(x, y, h, w, bg)} />;
}