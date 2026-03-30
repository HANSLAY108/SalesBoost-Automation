"use client";

import { useState } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import TopBar from "@/components/dashboard/TopBar";
import { 
  Zap, Mail, Clock, MessageSquare, 
  Plus, Save, Play, Search, 
  ChevronDown, MoreVertical, Settings, X, Loader2,
  Phone, Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AICommandBar from "@/components/dashboard/AICommandBar";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/lib/supabase";

const initialSteps = [
  {
    id: "1",
    type: "trigger",
    title: "New Lead Created",
    desc: "Triggered when a lead is added via API, Import, or Landing Page form.",
    icon: Zap,
    iconColor: "text-orange-500 bg-orange-50",
  },
  {
    id: "2",
    type: "action",
    title: "Send Welcome Email",
    desc: "Template: 'New Welcome v2' From: Sales Support (support@salesboost.io)",
    icon: Mail,
    iconColor: "text-blue-500 bg-blue-50",
  },
];

const stepLibrary = [
  { group: "Triggers", items: [
    { name: "New Lead", icon: Zap, type: 'trigger', desc: 'Runs when a new lead is detected.' },
    { name: "Manual Start", icon: Play, type: 'trigger', desc: 'Allows you to trigger this flow manually.' },
  ]},
  { group: "Messaging Actions", items: [
    { name: "Send Email", icon: Mail, type: 'action', desc: 'Automatically send a templated email.' },
    { name: "SMS Message", icon: MessageSquare, type: 'action', desc: 'Send a quick SMS notification.' },
  ]},
  { group: "Logic & Delays", items: [
    { name: "Wait Delay", icon: Clock, type: 'delay', desc: 'Pause the flow for a specific duration.' },
    { name: "Condition", icon: Settings, type: 'condition', desc: 'Branch the flow based on lead data.' },
  ]},
];

export default function AutomationPage() {
  const { user, loading: authLoading } = useAuth();
  const [steps, setSteps] = useState(initialSteps);
  const [isSaving, setIsSaving] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const getIcon = (type: string, actionType?: string) => {
    if (type === 'trigger') return Zap;
    if (type === 'delay') return Clock;
    switch (actionType) {
      case 'email': return Mail;
      case 'message': return MessageSquare;
      case 'call': return Phone;
      default: return Zap;
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case 'trigger': return "text-orange-500 bg-orange-50";
      case 'action': return "text-blue-500 bg-blue-50";
      case 'delay': return "text-purple-500 bg-purple-50";
      default: return "text-slate-500 bg-slate-50";
    }
  };

  const onGenerateAI = async (prompt: string) => {
    setIsGenerating(true);
    try {
      const res = await fetch("/api/ai/workflow-builder", {
        method: "POST",
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (data.steps) {
        const processedSteps = data.steps.map((s: any) => ({
          ...s,
          id: Math.random().toString(36).substr(2, 9),
          icon: getIcon(s.type, s.actionType),
          iconColor: getIconColor(s.type)
        }));
        setSteps(processedSteps);
      }
    } catch (error) {
      console.error("AI Generation Error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const addStep = (item: any) => {
    const newStep = {
      id: Math.random().toString(36).substr(2, 9),
      type: item.type,
      title: item.name,
      desc: item.desc,
      icon: item.icon,
      iconColor: item.type === 'trigger' ? "text-orange-500 bg-orange-50" : 
                 item.type === 'action' ? "text-blue-500 bg-blue-50" : "text-slate-500 bg-slate-50"
    };
    setSteps([...steps, newStep]);
  };

  const removeStep = (id: string) => {
    if (steps.length <= 1) return; // Keep at least one trigger
    setSteps(steps.filter(s => s.id !== id));
  };

  const [isPublishing, setIsPublishing] = useState(false);

  const handlePublish = async () => {
    if (!user) {
      alert("You must be logged in to publish a workflow.");
      return;
    }
    
    setIsPublishing(true);
    try {
      // Clean steps of non-serializable components (icons)
      const cleanSteps = steps.map(({ icon, iconColor, ...rest }: any) => rest);

      const { error } = await supabase
        .from('automations')
        .insert([
          { 
            user_id: user.id, 
            name: "Active Sales Funnel", 
            steps: cleanSteps,
            is_active: true
          }
        ]);

      if (error) throw error;

      alert("Workflow published successfully! Your funnel is now live.");
    } catch (error: any) {
       console.error("Publish Error:", error);
       alert("Failed to publish workflow: " + (error.message || "Unknown error occurred"));
    } finally {
      setIsPublishing(false);
    }
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 2000);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar />
        
        <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Flow Builder Canvas */}
          <div className="flex-1 overflow-y-auto p-8 lg:p-12 relative bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px]">
             {/* Canvas Header */}
             <div className="flex justify-between items-center mb-12 relative z-10">
                <div>
                  <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Automation</h1>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Flow: <span className="text-primary underline">Active Sales Funnel</span></p>
                </div>
                <div className="flex items-center gap-4">
                   <button 
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center gap-2 px-6 py-2.5 bg-white border border-gray-100 rounded-xl text-xs font-black text-slate-700 shadow-sm hover:bg-slate-50 transition-all disabled:opacity-50"
                   >
                      {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4 text-slate-400" />}
                      {isSaving ? "Saving..." : "Save Progress"}
                   </button>
                   <button 
                    onClick={handlePublish}
                    disabled={isPublishing}
                    className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-xs font-black shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all disabled:opacity-50"
                   >
                      {isPublishing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                      {isPublishing ? "Publishing..." : "Publish Workflow"}
                   </button>
                </div>
             </div>

              <AICommandBar onGenerate={onGenerateAI} isLoading={isGenerating} />

             {/* The Flow Line */}
             <div className="flex flex-col items-center relative gap-8 pb-32">
                <AnimatePresence>
                  {steps.map((step, idx) => (
                    <motion.div 
                      key={step.id} 
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="relative flex flex-col items-center w-full max-w-lg"
                    >
                      {/* Node Card */}
                      <div className="w-full bg-white p-6 rounded-[2rem] border border-gray-100 shadow-xl shadow-slate-200/10 group hover:shadow-2xl hover:shadow-primary/5 transition-all relative z-10">
                         <div className="flex items-start gap-4">
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${step.iconColor}`}>
                               <step.icon className="w-5 h-5 font-bold" />
                            </div>
                            <div className="flex-1">
                               <div className="flex justify-between items-center mb-1">
                                  <h4 className="text-[15px] font-black text-slate-900 tracking-tight">{step.title}</h4>
                                  <button 
                                    onClick={() => removeStep(step.id)}
                                    className="text-slate-300 hover:text-red-500 transition-colors"
                                  >
                                     <X className="w-4 h-4" />
                                  </button>
                               </div>
                               <p className="text-[12px] font-medium text-slate-500 leading-relaxed">{step.desc}</p>
                               <button className="mt-4 text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 hover:text-primary transition-colors">
                                  <Settings className="w-3.5 h-3.5" /> Configure Settings
                               </button>
                            </div>
                         </div>
                      </div>

                      {/* Connector & Add Button */}
                      {idx < steps.length - 1 && (
                        <div className="flex flex-col items-center py-4">
                           <div className="w-0.5 h-8 bg-slate-200" />
                           <div className="w-8 h-8 rounded-full bg-slate-50 border border-gray-100 shadow-sm flex items-center justify-center text-slate-300">
                              <Plus className="w-4 h-4" />
                           </div>
                           <div className="w-0.5 h-8 bg-slate-200" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {/* Final Add Node */}
                <div className="flex flex-col items-center mt-4">
                   <div className="w-0.5 h-8 bg-slate-200" />
                   <div className="p-8 rounded-[2rem] border-2 border-dashed border-slate-200 bg-white/50 flex flex-col items-center gap-4 w-64 text-center">
                      <div className="w-10 h-10 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-300">
                         <Plus className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Click library item to add step</span>
                   </div>
                </div>
             </div>
          </div>

          {/* Right Step Library */}
          <aside className="w-full lg:w-80 bg-white border-l border-gray-100 p-8 overflow-y-auto">
             <div className="mb-10">
                <h3 className="text-lg font-black text-slate-900 tracking-tight mb-4">Step Library</h3>
                <div className="relative">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                   <input 
                    type="text" 
                    placeholder="Search tools..."
                    className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-transparent rounded-lg text-xs font-bold focus:bg-white focus:border-gray-200 transition-all outline-none"
                   />
                </div>
             </div>

             <div className="space-y-10">
                {stepLibrary.map((group) => (
                  <div key={group.group}>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">{group.group}</p>
                    <div className="grid grid-cols-1 gap-3">
                       {group.items.map((item) => (
                         <button 
                          key={item.name}
                          onClick={() => addStep(item)}
                          className="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md hover:border-primary/20 transition-all text-left w-full group"
                         >
                            <div className="w-8 h-8 bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-primary rounded-lg flex items-center justify-center transition-all">
                               <item.icon className="w-4 h-4" />
                            </div>
                            <span className="text-[12px] font-bold text-slate-700">{item.name}</span>
                         </button>
                       ))}
                    </div>
                  </div>
                ))}
             </div>

             <div className="mt-12 p-6 bg-blue-50/50 rounded-2xl border border-blue-100/50">
                <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-2">Pro Tip</p>
                <p className="text-[11px] font-medium text-blue-900 leading-relaxed italic">
                   "Wait delays help humanize your outreach and increase response rates by 40%."
                </p>
             </div>
          </aside>
        </main>
      </div>
    </div>
  );
}
