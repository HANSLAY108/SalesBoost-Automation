"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Sidebar from "@/components/dashboard/Sidebar";
import TopBar from "@/components/dashboard/TopBar";
import LeadProfileSidebar from "@/components/dashboard/LeadProfileSidebar";
import ActivityTimeline from "@/components/dashboard/ActivityTimeline";
import Link from "next/link";
import { ChevronLeft, Loader2, Activity, Zap, MessageSquare } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export default function LeadDetailPage() {
  const { user, loading: authLoading } = useAuth();
  const params = useParams();
  const router = useRouter();
  const leadId = params.id as string;
  const [lead, setLead] = useState<any>(null);
  const [interactions, setInteractions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // AI States
  const [aiScore, setAiScore] = useState<string>("");
  const [aiSuggestion, setAiSuggestion] = useState<string>("");
  const [aiFollowUp, setAiFollowUp] = useState<string>("");
  const [isScoring, setIsScoring] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [isGeneratingMessage, setIsGeneratingMessage] = useState(false);
  const [summarizationStates, setSummarizationStates] = useState<Record<string | number, boolean>>({});

  useEffect(() => {
    if (user) {
      fetchLeadDetails();
    }
  }, [user, leadId]);

  const fetchLeadDetails = async () => {
    setLoading(true);
    try {
      const { data: leadData, error: leadError } = await supabase
        .from('leads')
        .select('*')
        .eq('id', leadId)
        .single();

      if (leadError) throw leadError;

      const { data: interactionData, error: interactionError } = await supabase
        .from('interactions')
        .select('*')
        .eq('lead_id', leadId)
        .order('date', { ascending: false });

      if (interactionError) throw interactionError;

      setLead(leadData);
      setInteractions(interactionData || []);
      
      // Initial AI Suggestion
      if (interactionData && interactionData.length > 0) {
        handleGetSuggestion(leadData.status, interactionData[0].note);
      }
    } catch (error) {
      console.error("Error fetching lead details:", error);
      router.push("/dashboard/leads");
    } finally {
      setLoading(false);
    }
  };

  const handleAIRescore = async () => {
    if (!interactions.length) return;
    setIsScoring(true);
    try {
      const res = await fetch("/api/ai/score", {
        method: "POST",
        body: JSON.stringify({ interactions, status: lead.status }),
      });
      const data = await res.json();
      setAiScore(data.score);
    } catch (e) {
      console.error("AI Scoring Error:", e);
    } finally {
      setIsScoring(false);
    }
  };

  const handleGetSuggestion = async (status: string, lastNote: string) => {
    setIsSuggesting(true);
    try {
      const res = await fetch("/api/ai/suggestions", {
        method: "POST",
        body: JSON.stringify({ status, lastNote }),
      });
      const data = await res.json();
      setAiSuggestion(data.suggestion);
    } catch (e) {
      console.error("AI Suggestion Error:", e);
    } finally {
      setIsSuggesting(false);
    }
  };

  const handleGenerateFollowUp = async () => {
    setIsGeneratingMessage(true);
    try {
      const res = await fetch("/api/ai/follow-up", {
        method: "POST",
        body: JSON.stringify({ 
          name: lead.name, 
          status: lead.status, 
          lastInteraction: interactions[0]?.note || "Initial connection" 
        }),
      });
      const data = await res.json();
      setAiFollowUp(data.message);
    } catch (e) {
      console.error("AI Follow-up Error:", e);
    } finally {
      setIsGeneratingMessage(false);
    }
  };

  const handleSummarize = async (id: string | number, note: string) => {
    setSummarizationStates(prev => ({ ...prev, [id]: true }));
    try {
      const res = await fetch("/api/ai/summary", {
        method: "POST",
        body: JSON.stringify({ note }),
      });
      const data = await res.json();
      
      // Update the local interaction state with the summary
      setInteractions(prev => prev.map(i => i.id === id ? { ...i, note: `[AI SUMMARY]: ${data.summary}` } : i));
    } catch (e) {
      console.error("AI Summarization Error:", e);
    } finally {
      setSummarizationStates(prev => ({ ...prev, [id]: false }));
    }
  };

  const handleAddActivity = async (type: string, note: string) => {
    try {
      const { error } = await supabase
        .from('interactions')
        .insert([{
          lead_id: leadId,
          type,
          note,
          date: new Date().toISOString(),
        }]);

      if (error) throw error;
      await fetchLeadDetails(); // Refresh
    } catch (error) {
      console.error("Error adding interaction:", error);
      alert("Failed to log activity.");
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
           <Loader2 className="w-10 h-10 text-primary animate-spin" />
        </div>
      </div>
    );
  }

  if (!user || !lead) return null;

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar />
        
        <main className="flex-1 overflow-y-auto p-8 lg:p-12">
          <Link 
            href="/dashboard/leads" 
            className="flex items-center gap-2 text-[11px] font-black text-slate-400 uppercase tracking-widest mb-10 group hover:text-primary transition-colors"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Leads Management
          </Link>

          {/* AI Suggestion Banner */}
          {aiSuggestion && (
            <div className="mb-12 p-6 bg-primary/5 border border-primary/10 rounded-[2rem] flex items-center justify-between gap-6 group">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm border border-primary/5">
                     {isSuggesting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Activity className="w-5 h-5" />}
                  </div>
                  <div>
                     <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">AI Next Action Suggestion</p>
                     <p className="text-[13px] font-bold text-slate-700 leading-relaxed">
                        {aiSuggestion}
                     </p>
                  </div>
               </div>
               <button 
                onClick={() => handleGetSuggestion(lead.status, interactions[0]?.note || "")}
                className="px-6 py-2.5 bg-white text-primary text-[10px] font-black uppercase tracking-widest rounded-xl border border-primary/10 hover:bg-primary hover:text-white transition-all shadow-sm"
               >
                  Refresh
               </button>
            </div>
          )}

          <div className="flex flex-col lg:flex-row gap-12">
             <LeadProfileSidebar 
               lead={{
                 name: lead.name,
                 role: "Strategic Account", 
                 company: "Cyberdyne Systems", 
                 score: 85, 
                 email: lead.email,
                 phone: lead.phone || 'N/A',
                 location: "San Francisco, CA", 
                 website: "cyberdyne.io", 
                 status: lead.status,
                 owner: "You",
                 lastInteraction: interactions[0] ? new Date(interactions[0].date).toLocaleDateString() : 'Never'
               }} 
               aiScore={aiScore}
               isScoring={isScoring}
               onRescore={handleAIRescore}
             />
             
             <div className="flex-1 flex flex-col gap-12">
                {/* AI Follow-up Draft Section */}
                <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-xl shadow-slate-200/20">
                   <div className="flex justify-between items-center mb-8">
                      <div>
                        <h3 className="text-xl font-black text-slate-900 tracking-tight">AI Communication Draft</h3>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Optimized for ${lead.status} stage</p>
                      </div>
                      <button 
                        onClick={handleGenerateFollowUp}
                        disabled={isGeneratingMessage}
                        className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl text-[11px] font-black hover:bg-slate-800 transition-all disabled:opacity-50"
                      >
                         {isGeneratingMessage ? <Loader2 className="w-3 h-3 animate-spin" /> : <Zap className="w-3 h-3 text-yellow-400" />}
                         Generate Follow-up
                      </button>
                   </div>
                   
                   {aiFollowUp ? (
                     <div className="space-y-6">
                        <div className="p-8 bg-slate-50 rounded-[2rem] border border-gray-100 text-sm font-medium text-slate-600 leading-relaxed relative">
                           {aiFollowUp}
                           <div className="absolute top-4 right-4 text-[10px] font-black text-slate-300 uppercase tracking-widest">Mistral-7B Draft</div>
                        </div>
                        <div className="flex gap-4">
                           <button className="flex-1 py-4 bg-primary text-white rounded-2xl text-xs font-black shadow-lg shadow-primary/20">Copy to Clipboard</button>
                           <button 
                            onClick={() => setAiFollowUp("")}
                            className="px-8 py-4 bg-slate-50 text-slate-400 rounded-2xl text-xs font-black"
                           >
                            Clear
                           </button>
                        </div>
                     </div>
                   ) : (
                     <div className="py-20 flex flex-col items-center justify-center text-center px-10 border-2 border-dashed border-slate-100 rounded-[2.5rem]">
                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                           <MessageSquare className="w-8 h-8" />
                        </div>
                        <p className="text-sm font-bold text-slate-400">No draft generated yet. Let SalesBoost AI help you compose the perfect response.</p>
                     </div>
                   )}
                </div>

                <ActivityTimeline 
                  interactions={interactions} 
                  loading={false} 
                  leadName={lead.name}
                  onAddActivity={handleAddActivity}
                  onSummarize={handleSummarize}
                  summarizationStates={summarizationStates}
                />
             </div>
          </div>

          <div className="mt-20 pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">© 2026 SalesBoost Inc. All rights reserved.</p>
             <div className="flex gap-8 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <button className="hover:text-primary transition-colors">Privacy Policy</button>
                <button className="hover:text-primary transition-colors">Terms of Service</button>
                <button className="hover:text-primary transition-colors">Help Center</button>
             </div>
          </div>
        </main>
      </div>
    </div>
  );
}
