"use client";
import { useEffect, useRef } from "react";

declare global {
  interface Window { mermaid?: { initialize: (cfg: object) => void; render: (id: string, txt: string) => Promise<{ svg: string }> }; }
}

interface Props { chart: string; }

export default function MermaidDiagram({ chart }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    const render = async () => {
      // Dynamically import mermaid to avoid SSR issues
      const m = (await import("mermaid")).default;
      m.initialize({
        startOnLoad: false,
        theme: "dark",
        themeVariables: {
          background: "#151c26",
          mainBkg: "#1e2a3a",
          nodeBorder: "rgba(255,255,255,0.1)",
          lineColor: "#5c6a7a",
          textColor: "#9da8b6",
          actorBkg: "#1e2a3a",
          actorBorder: "rgba(200,169,110,0.3)",
          actorTextColor: "#e8e4dc",
          activationBkgColor: "rgba(200,169,110,0.1)",
          activationBorderColor: "rgba(200,169,110,0.5)",
          signalColor: "#c8a96e",
          signalTextColor: "#e8e4dc",
          labelBoxBkgColor: "#151c26",
          labelBoxBorderColor: "rgba(255,255,255,0.07)",
          labelTextColor: "#9da8b6",
        },
        sequence: { actorMargin: 80, width: 150, height: 65, boxMargin: 10, boxTextMargin: 5, noteMargin: 10, messageMargin: 35 },
      });

      if (!ref.current || cancelled) return;
      const id = `mermaid-${Math.random().toString(36).slice(2)}`;
      try {
        const { svg } = await m.render(id, chart);
        if (!cancelled && ref.current) {
          ref.current.innerHTML = svg;
          // Style the SVG to fit the container
          const svgEl = ref.current.querySelector("svg");
          if (svgEl) {
            svgEl.style.maxWidth = "100%";
            svgEl.style.height   = "auto";
          }
        }
      } catch (e) {
        if (!cancelled && ref.current) {
          ref.current.innerHTML = `<pre style="font-size:11px;color:var(--text3);white-space:pre-wrap">${chart}</pre>`;
        }
      }
    };
    render();
    return () => { cancelled = true; };
  }, [chart]);

  return (
    <div
      ref={ref}
      className="mermaid-wrap"
      style={{ minHeight: 80, display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <span style={{ fontSize: 12, color: "var(--text3)" }}>Rendering diagram…</span>
    </div>
  );
}
