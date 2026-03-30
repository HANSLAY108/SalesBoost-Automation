import { NextResponse } from "next/server";
import { suggestNextAction } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const { status, lastNote } = await req.json();
    const suggestion = await suggestNextAction(status, lastNote);
    return NextResponse.json({ suggestion });
  } catch (error) {
    return NextResponse.json({ error: "Failed to get suggestions" }, { status: 500 });
  }
}
