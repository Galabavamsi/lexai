import { NextResponse } from "next/server";
import { ALL_CASES } from "@/lib/mockData";

/** GET /api/mock/cases/[id] — returns full case data */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await new Promise(r => setTimeout(r, 600));
  const { id } = await params;
  const c = ALL_CASES.find(c => c.id === id);
  if (!c) return NextResponse.json({ error: "Case not found" }, { status: 404 });
  return NextResponse.json(c);
}
