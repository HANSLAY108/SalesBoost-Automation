"use client";

import { useState } from "react";
import { 
  FileText, Phone, Mail, User, 
  ChevronDown, Reply, MoreHorizontal, 
  Calendar, CheckCircle2, Loader2, Plus, Zap
} from "lucide-react";

interface Interaction {
  id: string | number;
  type: string;
  note: string;
  date: string;
}

interface ActivityTimelineProps {
  interactions: Interaction[];
  loading?: boolean;
  leadName?: string;
  onAddActivity?: (type: string, note: string) => void;
  onSummarize?: (id: string | number, note: string) => void;
  summarizationStates?: Record<string | number, boolean>;
}

export default function ActivityTimeline({ 
  interactions, 
  loading, 
  leadName, 
  onAddActivity,
  onSummarize,
  summarizationStates = {}
}: ActivityTimelineProps) {
  const [isLogging, setIsLogging] = useState(false);
  const [newNote, setNewNote] = useState("");
  const [noteType, setNoteType] = useState("call");

  const getInteractionIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'call': return { icon: Phone, color: "text-blue-500 bg-blue-50" };
      case 'email': return { icon: Mail, color: "text-purple-500 bg-purple-50" };
      case 'meeting': return { icon: Calendar, color: "text-green-500 bg-green-50" };
      default: return { icon: FileText, color: "text-orange-500 bg-orange-50" };
    }
  };

  const handleSubmitActivity = () => {
    if (!newNote.trim()) return;
    onAddActivity?.(noteType, newNote);
    setNewNote("");
    setIsLogging(false);
  };

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Loading Timeline...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-8">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
         <div className="flex items-center gap-8">
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Activity Timeline</h3>
            <div className="flex bg-slate-50 p-1 rounded-lg">
              <button className="px-3 py-1.5 text-[10px] font-black text-slate-900 bg-white rounded-md shadow-sm">All Events ({interactions.length})</button>
            </div>
         </div>
         <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsLogging(!isLogging)}
              className="flex items-center gap-2 px-6 py-2.5 bg-white border border-gray-100 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm"
            >
               <Plus className="w-4 h-4 text-slate-400" />
               Log Activity
            </button>
            <div className="flex items-center gap-2">
               <button className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
                  <Phone className="w-3.5 h-3.5" /> Call {leadName?.split(' ')[0]}
               </button>
               <button className="flex items-center gap-2 px-6 py-2.5 bg-purple-600 text-white rounded-xl text-xs font-bold hover:bg-purple-700 transition-all shadow-lg shadow-purple-600/20">
                  <Mail className="w-3.5 h-3.5" /> Email
               </button>
            </div>
         </div>
      </div>

      {/* Log Activity Form */}
      {isLogging && (
        <div className="bg-white p-8 rounded-[2rem] border border-primary/20 shadow-xl shadow-primary/5 animate-in slide-in-from-top duration-300">
           <div className="flex gap-4 mb-4">
              {['call', 'email', 'meeting'].map(type => (
                <button 
                  key={type}
                  onClick={() => setNoteType(type)}
                  className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                    noteType === type ? "bg-primary text-white" : "bg-slate-50 text-slate-400"
                  }`}
                >
                  {type}
                </button>
              ))}
           </div>
           <textarea 
             placeholder="Write a note about this interaction..."
             className="w-full h-32 p-6 bg-slate-50 border border-transparent rounded-2xl text-sm font-medium focus:bg-white focus:border-primary transition-all outline-none mb-4 resize-none"
             value={newNote}
             onChange={(e) => setNewNote(e.target.value)}
           />
           <div className="flex justify-end gap-3">
              <button 
                onClick={() => setIsLogging(false)}
                className="px-6 py-2 text-xs font-bold text-slate-400 hover:text-slate-900 transition-colors"
                >Cancel</button>
              <button 
                onClick={handleSubmitActivity}
                className="px-6 py-2 bg-primary text-white rounded-xl text-xs font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
              >Save Activity</button>
           </div>
        </div>
      )}

      {/* Timeline List */}
      <div className="relative pt-10">
         <div className="absolute left-[22px] top-0 bottom-0 w-0.5 bg-slate-100 rounded-full" />
         
         <div className="space-y-12">
            {interactions.length === 0 ? (
               <div className="text-center py-10 opacity-50">
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">No activities logged yet</p>
               </div>
            ) : (
              interactions.map((activity) => {
                const { icon: Icon, color } = getInteractionIcon(activity.type);
                return (
                  <div key={activity.id} className="relative pl-16">
                      <div className={`absolute left-0 top-0 w-12 h-12 rounded-xl border-4 border-[#f8fafc] flex items-center justify-center z-10 shadow-sm ${color}`}>
                        <Icon className="w-5 h-5" />
                      </div>

                      <div className="group relative">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                              <div className="flex items-center gap-3 mb-1">
                                  <h4 className="text-[17px] font-black text-slate-900 tracking-tight leading-none">
                                    {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)} Logged
                                  </h4>
                              </div>
                              <div className="flex items-center gap-3 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                                  <Clock4 className="w-3 h-3" /> {new Date(activity.date).toLocaleString()}
                              </div>
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl shadow-slate-200/10 mb-6 group/note relative">
                            <p className="text-sm font-medium text-slate-600 leading-relaxed italic border-l-4 border-slate-100 pl-6">
                              "{activity.note}"
                            </p>
                            {activity.note.length > 50 && onSummarize && (
                              <button 
                                onClick={() => onSummarize(activity.id, activity.note)}
                                disabled={summarizationStates[activity.id]}
                                className="absolute top-4 right-4 opacity-0 group-hover/note:opacity-100 transition-opacity bg-primary/5 text-primary px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-primary hover:text-white"
                              >
                                {summarizationStates[activity.id] ? <Loader2 className="w-3 h-3 animate-spin" /> : <Zap className="w-3 h-3" />}
                                AI Summarize
                              </button>
                            )}
                        </div>

                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                              <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[8px] font-black text-slate-500 border border-white">YOU</div>
                              <span className="text-[11px] font-black text-slate-900 tracking-tight">System User</span>
                            </div>
                            <button className="text-[11px] font-black text-primary uppercase tracking-widest flex items-center gap-2 hover:underline">
                              Reply / View Details <Reply className="w-3.5 h-3.5" />
                            </button>
                        </div>
                      </div>
                  </div>
                );
              })
            )}
         </div>

         <div className="mt-16 text-center py-12 relative">
            <div className="absolute left-[22px] top-0 h-10 w-0.5 bg-gradient-to-b from-slate-100 to-transparent" />
            <div className="w-8 h-8 rounded-lg border-2 border-slate-100 bg-white flex items-center justify-center mx-auto mb-6 text-slate-200">
               <CheckCircle2 className="w-4 h-4" />
            </div>
            <h5 className="text-[13px] font-black text-slate-900 tracking-tight mb-2">End of activity</h5>
            <p className="text-[11px] font-medium text-slate-400 max-w-xs mx-auto mb-8">This is the start of the lead record journey.</p>
         </div>
      </div>
    </div>
  );
}

function Clock4({ className }: { className?: string }) {
  return <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
}
