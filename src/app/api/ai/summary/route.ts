import { NextResponse } from "next/server";
import { summarizeInteraction } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const { note } = await req.json();
    const summary = await summarizeInteraction(note);
    return NextResponse.json({ summary });
  } catch (error) {
    return NextResponse.json({ error: "Failed to summarize interaction" }, { status: 500 });
  }
}
