import { NextResponse } from "next/server";
import { ALL_CASES } from "@/lib/mockData";

/** POST /api/mock/cases/[id]/simulate */
export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  // Simulate 3s multi-agent deliberation wait
  await new Promise(r => setTimeout(r, 3000));
  const { id } = await params;
  const c = ALL_CASES.find(c => c.id === id);
  if (!c) return NextResponse.json({ error: "Case not found" }, { status: 404 });
  return NextResponse.json(c.simulation);
}
