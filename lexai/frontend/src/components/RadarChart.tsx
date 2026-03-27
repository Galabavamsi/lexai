"use client";
import { useEffect, useRef } from "react";
import type { RadarDim } from "@/lib/mockData";

interface Props { dims: RadarDim[]; size?: number; }

export default function RadarChart({ dims, size = 240 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width  = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2, cy = size / 2;
    const r  = size / 2 - 30;
    const n  = dims.length;
    const ang = (i: number) => (Math.PI * 2 * i) / n - Math.PI / 2;

    // grid rings
    [0.25, 0.5, 0.75, 1].forEach(t => {
      ctx.beginPath();
      dims.forEach((_, i) => {
        const x = cx + r * t * Math.cos(ang(i));
        const y = cy + r * t * Math.sin(ang(i));
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.strokeStyle = "rgba(255,255,255,0.07)";
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // spokes
    dims.forEach((_, i) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + r * Math.cos(ang(i)), cy + r * Math.sin(ang(i)));
      ctx.strokeStyle = "rgba(255,255,255,0.07)";
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // data polygon
    ctx.beginPath();
    dims.forEach((d, i) => {
      const t = d.value / d.max;
      const x = cx + r * t * Math.cos(ang(i));
      const y = cy + r * t * Math.sin(ang(i));
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle   = "rgba(200,169,110,0.18)";
    ctx.strokeStyle = "rgba(200,169,110,0.8)";
    ctx.lineWidth   = 1.5;
    ctx.fill();
    ctx.stroke();

    // dots
    dims.forEach((d, i) => {
      const t = d.value / d.max;
      const x = cx + r * t * Math.cos(ang(i));
      const y = cy + r * t * Math.sin(ang(i));
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fillStyle = "#c8a96e";
      ctx.fill();
    });

    // labels
    ctx.font      = `11px 'DM Sans', sans-serif`;
    ctx.fillStyle = "#9da8b6";
    ctx.textAlign = "center";
    dims.forEach((d, i) => {
      const lx = cx + (r + 18) * Math.cos(ang(i));
      const ly = cy + (r + 18) * Math.sin(ang(i));
      ctx.fillText(d.label, lx, ly + 4);
    });
  }, [dims, size]);

  return <canvas ref={canvasRef} style={{ width: size, height: size, display: "block" }} />;
}
