import { NextResponse } from "next/server";
import { ALL_CASES } from "@/lib/mockData";

/** GET /api/mock/cases — returns sidebar list (summary only) */
export async function GET() {
  // Simulate 400ms network hop so the loading state is visible
  await new Promise(r => setTimeout(r, 400));
  const list = ALL_CASES.map(c => ({
    id: c.id,
    title: c.title,
    shortTitle: c.shortTitle,
    court: c.court,
    type: c.type,
  }));
  return NextResponse.json(list);
}
