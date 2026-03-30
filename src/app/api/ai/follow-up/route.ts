import { NextResponse } from "next/server";
import { generateFollowUp } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const { name, status, lastInteraction } = await req.json();
    const message = await generateFollowUp(name, status, lastInteraction);
    return NextResponse.json({ message });
  } catch (error) {
    return NextResponse.json({ error: "Failed to generate follow-up" }, { status: 500 });
  }
}
