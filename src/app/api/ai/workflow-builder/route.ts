import { NextResponse } from "next/server";
import { generateWorkflowFromPrompt } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();
    if (!prompt) return NextResponse.json({ error: "Prompt is required" }, { status: 400 });

    const steps = await generateWorkflowFromPrompt(prompt);
    
    return NextResponse.json({ steps });
  } catch (error: any) {
    console.error("AI Builder API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
