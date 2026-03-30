import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { generateWorkflow, scoreLead } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const { name, email, platform, message } = await req.json();
    
    // 1. Get current user
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    // 2. Create the Lead
    const { data: lead, error: leadError } = await supabase
      .from('leads')
      .insert([{
        user_id: user.id,
        name,
        email: email || `${name.toLowerCase().replace(' ', '.')}@captured.io`,
        source_platform: platform,
        status: 'new'
      }])
      .select()
      .single();

    if (leadError) throw leadError;

    // 3. Log initial interaction
    await supabase.from('interactions').insert([{
      lead_id: lead.id,
      user_id: user.id,
      type: 'message',
      note: `[Captured from ${platform}]: ${message}`
    }]);

    // 4. Generate AI Workflow
    const steps = await generateWorkflow(name, platform, message);
    const aiScore = await scoreLead([{ type: 'message', note: message }], 'new');

    const { data: workflow, error: workflowError } = await supabase
      .from('ai_workflows')
      .insert([{
        user_id: user.id,
        lead_id: lead.id,
        steps,
        status: 'active'
      }])
      .select()
      .single();

    if (workflowError) throw workflowError;

    return NextResponse.json({ 
      success: true, 
      leadId: lead.id, 
      workflowId: workflow.id,
      aiScore 
    });

  } catch (error: any) {
    console.error("Lead Capture Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
