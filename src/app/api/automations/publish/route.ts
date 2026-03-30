import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// We use a service role key if needed but here we prefer the user's session for security
// Assuming the frontend passes the user_id or we extract it from auth
// In a real app, we'd use supabase server-side auth helper.
// For now, we'll use the environment variables and the passed user_id for the simulation.

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const supabase = createClient(supabaseUrl, supabaseKey);

export async function POST(req: Request) {
  try {
    const { userId, name, steps } = await req.json();

    if (!userId || !steps) {
      return NextResponse.json({ error: "User ID and steps are required" }, { status: 400 });
    }

    // Since RLS is on, we'd ideally use the user's JWT. 
    // For this simulation, we'll perform the insert.
    const { data, error } = await supabase
      .from('automations')
      .insert([
        { 
          user_id: userId, 
          name: name || "New Sales Funnel", 
          steps: steps,
          is_active: true
        }
      ])
      .select();

    if (error) {
      console.error("Supabase Insert Error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ 
      success: true, 
      message: "Workflow published successfully!",
      automation: data[0]
    });
  } catch (error: any) {
    console.error("Publish API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
