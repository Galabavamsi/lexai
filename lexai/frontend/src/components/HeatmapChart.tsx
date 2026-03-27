"use client";
import { useEffect, useRef } from "react";

interface Props { data: number[][]; rowLabels: string[]; colLabels: string[]; }

function lerpColor(t: number): string {
  // green (0) → amber (0.5) → red (1)
  if (t < 0.5) {
    const u = t * 2;
    const r = Math.round(76  + u * (232 - 76));
    const g = Math.round(175 + u * (165 - 175));
    const b = Math.round(130 + u * (58  - 130));
    return `rgb(${r},${g},${b})`;
  } else {
    const u = (t - 0.5) * 2;
    const r = Math.round(232 + u * (224 - 232));
    const g = Math.round(165 + u * (92  - 165));
    const b = Math.round(58  + u * (92  - 58));
    return `rgb(${r},${g},${b})`;
  }
}

export default function HeatmapChart({ data, rowLabels, colLabels }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rows = data.length;
    const cols = data[0]?.length ?? 0;
    const labelW  = 90;
    const labelH  = 22;
    const cellW   = 52;
    const cellH   = 38;
    const W = labelW + cols * cellW;
    const H = labelH + rows * cellH;
    const dpr = window.devicePixelRatio || 1;

    canvas.width  = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width  = W + "px";
    canvas.style.height = H + "px";
    ctx.scale(dpr, dpr);

    ctx.fillStyle = "#151c26";
    ctx.fillRect(0, 0, W, H);

    // col labels
    ctx.font      = "10px 'DM Mono', monospace";
    ctx.fillStyle = "#5c6a7a";
    ctx.textAlign = "center";
    colLabels.forEach((l, j) => {
      ctx.fillText(l, labelW + j * cellW + cellW / 2, labelH - 6);
    });

    // row labels + cells
    data.forEach((row, i) => {
      ctx.font      = "11px 'DM Sans', sans-serif";
      ctx.fillStyle = "#9da8b6";
      ctx.textAlign = "right";
      ctx.fillText(rowLabels[i] ?? "", labelW - 6, labelH + i * cellH + cellH / 2 + 4);

      row.forEach((v, j) => {
        const t = v / 100;
        const x = labelW + j * cellW;
        const y = labelH + i * cellH;
        // tile background — use globalAlpha for proper semi-transparency
        ctx.globalAlpha = 0.55;
        ctx.fillStyle   = lerpColor(t);
        ctx.fillRect(x + 1, y + 1, cellW - 2, cellH - 2);
        ctx.globalAlpha = 1;

        // number — always black for contrast
        ctx.fillStyle = "#111111";
        ctx.font      = "bold 11px 'DM Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(`${v}`, x + cellW / 2, y + cellH / 2 + 4);
      });
    });
  }, [data, rowLabels, colLabels]);

  return (
    <div style={{ overflowX: "auto" }}>
      <canvas ref={canvasRef} />
    </div>
  );
}
