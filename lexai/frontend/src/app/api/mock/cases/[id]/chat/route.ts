import { NextResponse } from "next/server";
import { ALL_CASES } from "@/lib/mockData";

/** POST /api/mock/cases/[id]/chat?query=... */
export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await new Promise(r => setTimeout(r, 1200));
  const { id } = await params;
  const url = new URL(req.url);
  const query = url.searchParams.get("query") ?? "";

  const c = ALL_CASES.find(c => c.id === id);
  if (!c) return NextResponse.json({ answer: "Case not found.", citations: [] });

  const lower = query.toLowerCase();
  let answer: string;
  let citations: string[] = [];

  if (lower.includes("indemn") || lower.includes("trust")) {
    const cl = c.clauses.find(cl => cl.title.includes("Indemn") || cl.title.includes("Trust"));
    answer = `${cl?.aiNote ?? "Indemnification analysis"}\n\nBest argument: strike the clause as commercially unreasonable under Section 23 ICA.`;
    citations = ["p.63", "p.4"];
  } else if (lower.includes("risk") || lower.includes("danger") || lower.includes("clause")) {
    const high = c.clauses.filter(cl => cl.risk >= 70);
    answer = "Top risks:\n" + high.map(cl => `• ${cl.title} (${cl.risk}%): ${cl.aiNote}`).join("\n");
    citations = ["p.12"];
  } else if (lower.includes("prece") || lower.includes("case law")) {
    answer = "Top precedents:\n" + c.precedents.map((p, i) => `${i + 1}. ${p.title} (${p.court}, ${p.year}) — ${p.rel}\n   ${p.snippet.slice(0, 100)}…`).join("\n\n");
  } else if (lower.includes("strateg") || lower.includes("recommend")) {
    answer = `Strategy Brief:\n${c.simulation.brief}`;
  } else {
    const top = [...c.clauses].sort((a, b) => b.risk - a.risk)[0];
    answer = `Based on my analysis of all ${c.documents} documents in ${c.shortTitle}, the primary concern is ${top?.title} at ${top?.risk}% risk. Shall I elaborate on any specific clause or precedent?`;
  }

  return NextResponse.json({ answer, citations });
}
