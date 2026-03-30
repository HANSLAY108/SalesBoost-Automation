import { NextResponse } from "next/server";
import { generateAdvisorChatResponse } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages array" }, { status: 400 });
    }

    const reply = await generateAdvisorChatResponse(messages);

    return NextResponse.json({ success: true, reply });
  } catch (error: any) {
    console.error("Advisor Chat API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
