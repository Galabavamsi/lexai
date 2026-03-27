"use client";

import React, { useEffect, useState } from "react";
import mermaid from "mermaid";

interface SimulationViewerProps {
    simulation: any;
}

export default function SimulationViewer({ simulation }: SimulationViewerProps) {
    const [svgCode, setSvgCode] = useState<string>("");

    useEffect(() => {
        if (!simulation?.judge_eval?.mermaid) return;

        mermaid.initialize({ startOnLoad: false, theme: 'dark' });

        const renderMermaid = async () => {
            try {
                // Ensure unique ID for mermaid diagram to prevent collisions
                const id = `mermaid-chart-${Math.random().toString(36).substr(2, 9)}`;
                const { svg } = await mermaid.render(id, simulation.judge_eval.mermaid);
                setSvgCode(svg);
            } catch (err) {
                console.error("Mermaid Render Error", err);
            }
        };

        renderMermaid();
    }, [simulation]);

    if (!simulation) {
        return <div className="p-8 text-center text-gray-500">Awaiting Courtroom Simulation...</div>;
    }

    return (
        <div className="flex flex-col gap-6 w-full p-6 bg-gray-900 rounded-xl border border-gray-700">
            <h2 className="text-2xl font-bold text-white">Courtroom Analysis</h2>
            
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-800 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold text-blue-400">Plaintiff Arguments</h3>
                    <p className="whitespace-pre-line text-sm mt-2 text-gray-300">{simulation.plaintiff_args}</p>
                </div>
                <div className="bg-gray-800 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold text-red-400">Defence Arguments</h3>
                    <p className="whitespace-pre-line text-sm mt-2 text-gray-300">{simulation.defence_args}</p>
                </div>
            </div>

            <div className="bg-gray-800 p-4 rounded-lg border-l-4 border-yellow-500">
                <h3 className="text-lg font-semibold text-yellow-500">Judge's Evaluation</h3>
                <div className="flex justify-between mt-4">
                    <div className="text-xl">Plaintiff Score: <span className="font-bold text-white">{simulation.judge_eval.overall_plaintiff}</span></div>
                    <div className="text-xl">Defence Score: <span className="font-bold text-white">{simulation.judge_eval.overall_defence}</span></div>
                </div>
            </div>

            {svgCode && (
                <div className="mt-4 flex justify-center p-4 bg-gray-800 rounded-lg" dangerouslySetInnerHTML={{ __html: svgCode }} />
            )}
            
            <div className="bg-blue-900/40 p-4 rounded-lg mt-4">
                <h3 className="text-lg font-semibold text-blue-200">Strategy Brief</h3>
                <p className="text-sm mt-2 text-gray-200">{simulation.strategy_brief}</p>
            </div>
        </div>
    );
}
