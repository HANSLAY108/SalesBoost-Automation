import { NextResponse } from "next/server";
import { scoreLead } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const { interactions, status } = await req.json();
    const score = await scoreLead(interactions, status);
    return NextResponse.json({ score });
  } catch (error) {
    return NextResponse.json({ error: "Failed to score lead" }, { status: 500 });
  }
}
