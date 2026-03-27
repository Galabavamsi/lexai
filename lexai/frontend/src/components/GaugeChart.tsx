"use client";
import { useEffect, useRef } from "react";

interface Props { value: number; color: string; label: string; size?: number; }

export default function GaugeChart({ value, color, label, size = 180 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width  = size * dpr;
    canvas.height = (size * 0.65) * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size * 0.6;
    const r  = size * 0.38;
    const startAngle = Math.PI;
    const endAngle   = 2 * Math.PI;
    const fillAngle  = startAngle + (endAngle - startAngle) * (value / 100);

    // Track
    ctx.beginPath();
    ctx.arc(cx, cy, r, startAngle, endAngle);
    ctx.lineWidth   = 14;
    ctx.strokeStyle = "rgba(255,255,255,0.06)";
    ctx.lineCap     = "round";
    ctx.stroke();

    // Fill
    ctx.beginPath();
    ctx.arc(cx, cy, r, startAngle, fillAngle);
    ctx.lineWidth   = 14;
    ctx.strokeStyle = color;
    ctx.lineCap     = "round";
    ctx.stroke();

    // Value text
    ctx.font      = `bold 28px 'Playfair Display', serif`;
    ctx.fillStyle = "#e8e4dc";
    ctx.textAlign = "center";
    ctx.fillText(`${value}%`, cx, cy - 2);

    // Label
    ctx.font      = `11px 'DM Sans', sans-serif`;
    ctx.fillStyle = "#5c6a7a";
    ctx.fillText(label, cx, cy + 16);
  }, [value, color, label, size]);

  return <canvas ref={canvasRef} style={{ width: size, height: size * 0.65, display: "block" }} />;
}
