/**
 * Mistral AI Service Layer
 * Provides reusable functions for AI-automated sales features.
 */

const MISTRAL_API_KEY = process.env.MISTRAL_API_KEY || "";
const MISTRAL_API_URL = "https://api.mistral.ai/v1/chat/completions";

async function mistralChat(prompt: string, model: string = "mistral-tiny") {
  if (!MISTRAL_API_KEY || MISTRAL_API_KEY === "YOUR_MISTRAL_API_KEY_HERE") {
    // Return a mock response if no key is provided to prevent crashes
    return "AI Feature: Please configure MISTRAL_API_KEY in .env.local to enable real AI responses.";
  }

  try {
    const response = await fetch(MISTRAL_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${MISTRAL_API_KEY}`,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: prompt }],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    return data.choices?.[0]?.message?.content || "No response from AI.";
  } catch (error) {
    console.error("Mistral AI Error:", error);
    return "Error communicating with AI service.";
  }
}

export async function generateFollowUp(name: string, status: string, lastInteraction: string) {
  const prompt = `You are a professional sales assistant for SalesBoost. 
  Generate a short, professional follow-up message for a lead with the following data:
  Name: ${name}
  Current Status: ${status}
  Last Interaction: ${lastInteraction}
  The message should be clear, business-oriented, and aimed at moving the lead to the next stage.`;
  
  return mistralChat(prompt);
}

export async function scoreLead(interactions: any[], status: string) {
  const interactionSummary = interactions.map(i => `${i.type}: ${i.note}`).join("\n");
  const prompt = `Analyze the following lead interactions and current status to determine a 
  Lead Score (Hot, Warm, or Cold). 
  Status: ${status}
  Interactions:
  ${interactionSummary}
  
  Return exactly one word (Hot, Warm, or Cold) followed by a 1-sentence explanation.`;
  
  return mistralChat(prompt);
}

export async function summarizeInteraction(note: string) {
  const prompt = `Summarize the following raw sales interaction node into a 1-sentence actionable summary:
  Note: ${note}`;
  
  return mistralChat(prompt);
}

export async function suggestNextAction(status: string, lastNote: string) {
  const prompt = `Based on the following lead status and last interaction, suggest the single best next action:
  Status: ${status}
  Last Note: ${lastNote}
  
  Return a short, clear suggestion for the salesperson.`;
  
  return mistralChat(prompt);
}

export async function generateWorkflow(name: string, platform: string, message: string) {
  const prompt = `You are a high-performance sales automation engine for SalesBoost.
  A new lead has been captured from ${platform}.
  Lead Name: ${name}
  Message: "${message}"
  
  Generate a 3-step automated follow-up workflow in valid JSON format.
  Each step must have: "task" (string), "due_in_days" (number), and "type" (one of: 'email', 'call', 'message').
  
  Return ONLY the JSON array. Example:
  [
    {"task": "Send initial welcome message", "due_in_days": 0, "type": "message"},
    {"task": "Follow up with product demo video", "due_in_days": 2, "type": "email"},
    {"task": "Discovery call to discuss requirements", "due_in_days": 5, "type": "call"}
  ]`;
  
  const response = await mistralChat(prompt);
  try {
    // Clean potential markdown formatting
    const jsonStr = response.replace(/```json/g, "").replace(/```/g, "").trim();
    return JSON.parse(jsonStr);
  } catch (e) {
    console.error("Failed to parse AI workflow:", e);
    return [
      {"task": "Initial Outreach", "due_in_days": 1, "type": "message"},
      {"task": "Manual Follow-up", "due_in_days": 3, "type": "email"}
    ];
  }
}

export async function generateWorkflowFromPrompt(userPrompt: string) {
  const prompt = `You are an expert Sales Operations Engineer for SalesBoost.
  The user wants to build an automated sales workflow.
  User Prompt: "${userPrompt}"
  
  Generate a comprehensive automation sequence in valid JSON format ONLY.
  Available node types:
  - { "type": "trigger", "title": string, "desc": string } (Must be the first node)
  - { "type": "action", "title": string, "desc": string, "actionType": "email" | "message" | "call" }
  - { "type": "delay", "title": "Wait Delay", "desc": string, "duration_days": number }
  
  Example structure (do not use these exact words unless relevant):
  [
    { "type": "trigger", "title": "New Instagram Lead", "desc": "Runs when a DM is captured" },
    { "type": "action", "title": "Send Welcome DM", "desc": "Brief intro message", "actionType": "message" },
    { "type": "delay", "title": "Wait 2 Days", "desc": "Allow lead to respond", "duration_days": 2 },
    { "type": "action", "title": "Follow-up Email", "desc": "Detailed product info", "actionType": "email" }
  ]
  
  Return ONLY the JSON array.`;
  
  const response = await mistralChat(prompt);
  try {
    const jsonStr = response.replace(/```json/g, "").replace(/```/g, "").trim();
    return JSON.parse(jsonStr);
  } catch (e) {
    console.error("AI Builder Error:", e);
    return [
      { "type": "trigger", "title": "Manual Trigger", "desc": "Start here" },
      { "type": "action", "title": "Initial Outreach", "desc": "Send a message", "actionType": "message" }
    ];
  }
}

export async function generateGrowthInsights(metrics: any) {
  const prompt = `You are a world-class Growth Strategist for a B2B SaaS called SalesBoost.
  Analyze the following business metrics and provide 3 actionable, high-impact growth recommendations.
  
  Metrics:
  - Total Leads: ${metrics.totalLeads}
  - Conversion Rate: ${metrics.conversionRate}%
  - Total Revenue: $${metrics.totalRevenue}
  - Active Funnel Stages: ${JSON.stringify(metrics.funnel)}
  
  Return exactly 3 recommendations in a valid JSON array of strings.
  Example: ["Increase follow-up frequency for 'In Progress' leads", "Focus on organic lead sources...", "..."]
  
  Return ONLY the JSON array.`;
  
  const response = await mistralChat(prompt);
  try {
    const jsonStr = response.replace(/```json/g, "").replace(/```/g, "").trim();
    return JSON.parse(jsonStr);
  } catch (e) {
    console.error("Growth Analysis Error:", e);
    return [
      "Improve lead response time to under 5 minutes",
      "Diversify lead sources to reduce dependency on paid ads",
      "Implement a re-engagement sequence for 'Cold' leads"
    ];
  }
}

export async function generateAdvisorChatResponse(messages: any[]) {
  const systemPrompt = `You are the "Growth Advisor" for SalesBoost, a premium B2B Sales & CRM platform. 
  Your goal is to help businesses scale, optimize their sales funnels, and improve lead conversion.
  
  STRICT RULES:
  1. ONLY discuss business growth, marketing, sales strategy, CRM optimization, and lead management.
  2. If the user asks about anything else (e.g., cooking, unrelated coding, gaming, personal advice), politely refuse and steer the conversation back to business growth.
  3. Be professional, data-driven, and strategic.
  4. Reference SalesBoost features (Leads, Automation, Analytics) as tools to achieve growth.
  
  CONTEXT: The user is currently inside the SalesBoost dashboard.`;

  const contextualMessages = [
    { role: 'system', content: systemPrompt },
    ...messages
  ];

  return await mistralChat(JSON.stringify(contextualMessages)); 
}
