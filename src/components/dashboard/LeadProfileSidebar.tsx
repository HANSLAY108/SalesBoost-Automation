"use client";

import { 
  ShieldCheck, Edit3, Mail, Phone, 
  MapPin, Globe, User, Clock, Loader2 
} from "lucide-react";

interface LeadProfileSidebarProps {
  lead: {
    name: string;
    role: string;
    company: string;
    score: number;
    email: string;
    phone: string;
    location: string;
    website: string;
    status: string;
    owner: string;
    lastInteraction: string;
  };
  aiScore?: string;
  isScoring?: boolean;
  onRescore?: () => void;
}

export default function LeadProfileSidebar({ lead, aiScore, isScoring, onRescore }: LeadProfileSidebarProps) {
  if (!lead) return null;

  // Extract score if aiScore is a string like "Hot: ..."
  const scoreBadgeColor = aiScore?.toLowerCase().includes("hot") ? "bg-red-50 text-red-600" : 
                         aiScore?.toLowerCase().includes("warm") ? "bg-orange-50 text-orange-600" :
                         "bg-blue-50 text-blue-600";

  return (
    <div className="w-full lg:w-96 flex flex-col gap-8">
      {/* Profile Header Card */}
      <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-xl shadow-slate-200/20 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-primary/10" />
        <div className="w-24 h-24 rounded-full bg-slate-900 mx-auto mb-6 border-4 border-white shadow-xl flex items-center justify-center text-white text-2xl font-black overflow-hidden relative">
           <div className="bg-[#1e293b] w-full h-full flex items-center justify-center">
              {lead.name?.split(' ').map(n => n[0]).join('') || "?"}
           </div>
        </div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-1">{lead.name}</h2>
        <p className="text-sm font-bold text-slate-400 mb-8">{lead.role || 'Lead'} at <span className="text-primary">{lead.company || 'Unknown Co.'}</span></p>
        
        <div className="flex gap-4">
           <button className="flex-1 bg-primary text-white py-3 rounded-xl text-[13px] font-black shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
              + Automate
           </button>
           <button className="flex-1 bg-slate-50 text-slate-900 py-3 rounded-xl text-[13px] font-black border border-gray-100 hover:bg-slate-100 transition-all">
              Edit Profile
           </button>
        </div>
      </div>

      {/* Lead Score Card */}
      <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-xl shadow-slate-200/20">
         <div className="flex justify-between items-center mb-6">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">AI Lead Score</p>
            <button 
              onClick={onRescore}
              disabled={isScoring}
              className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-primary hover:bg-blue-100 transition-all disabled:opacity-50"
            >
               {isScoring ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
            </button>
         </div>
         <div className="space-y-4">
            <div className={`px-4 py-2 rounded-xl text-xs font-black inline-block ${scoreBadgeColor}`}>
               {aiScore || "PENDING ANALYSIS"}
            </div>
            <div className="flex items-center gap-6">
               <span className="text-5xl font-black text-slate-900 tracking-tighter">{lead.score || 0} <span className="text-lg text-slate-300">/ 100</span></span>
               <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${lead.score || 0}%` }} />
               </div>
            </div>
            <p className="text-[10px] font-bold text-slate-400 leading-relaxed uppercase tracking-wider">
               Score based on interaction volume and CRM status transitions.
            </p>
         </div>
      </div>

      {/* Primary Contact */}
      <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-xl shadow-slate-200/20 space-y-8">
         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Primary Contact</p>
         
         <div className="space-y-6">
            <div className="flex items-center gap-4 group">
               <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-primary transition-all">
                  <Mail className="w-4 h-4" />
               </div>
               <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Email Address</p>
                  <p className="text-sm font-bold text-slate-900 break-all">{lead.email}</p>
               </div>
            </div>

            <div className="flex items-center gap-4 group">
               <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-primary transition-all">
                  <Phone className="w-4 h-4" />
               </div>
               <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Mobile Phone</p>
                  <p className="text-sm font-bold text-slate-900">{lead.phone || 'N/A'}</p>
               </div>
            </div>

            <div className="flex items-center gap-4 group">
               <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-primary transition-all">
                  <MapPin className="w-4 h-4" />
               </div>
               <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Location</p>
                  <p className="text-sm font-bold text-slate-900">{lead.location || 'N/A'}</p>
               </div>
            </div>

            <div className="flex items-center gap-4 group">
               <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-primary transition-all">
                  <Globe className="w-4 h-4" />
               </div>
               <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Website</p>
                  <p className="text-sm font-bold text-slate-900 text-primary">{lead.website || 'N/A'}</p>
               </div>
            </div>
         </div>
      </div>

      {/* Deal Context */}
      <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-xl shadow-slate-200/20 space-y-8">
         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Deal Context</p>
         
         <div className="grid grid-cols-2 gap-6">
            <div>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Status</p>
               <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black uppercase tracking-wider">{lead.status}</span>
            </div>
            <div>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Owner</p>
               <p className="text-xs font-black text-slate-900">{lead.owner || 'You'}</p>
            </div>
         </div>

         <div className="pt-6 border-t border-gray-50 flex items-center gap-3">
            <Clock className="w-4 h-4 text-slate-300" />
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Last Interaction: <span className="text-slate-900">{lead.lastInteraction || 'None'}</span></span>
         </div>
      </div>
    </div>
  );
}
