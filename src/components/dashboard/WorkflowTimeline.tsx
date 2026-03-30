import { CheckCircle2, Circle, Clock, Mail, Phone, MessageSquare } from "lucide-react";

interface WorkflowStep {
  task: string;
  due_in_days: number;
  type: 'email' | 'call' | 'message';
  status?: 'pending' | 'completed';
}

interface WorkflowTimelineProps {
  workflow: {
    steps: WorkflowStep[];
    status: string;
  } | null;
}

export default function WorkflowTimeline({ workflow }: WorkflowTimelineProps) {
  if (!workflow) return null;

  const getIcon = (type: string) => {
    switch (type) {
      case 'email': return Mail;
      case 'call': return Phone;
      default: return MessageSquare;
    }
  };

  return (
    <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-xl shadow-slate-200/20">
       <div className="flex justify-between items-center mb-10">
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">AI Automation Workflow</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Follow-up Plan</p>
          </div>
          <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${workflow.status === 'active' ? 'bg-primary/10 text-primary' : 'bg-slate-100 text-slate-400'}`}>
             {workflow.status}
          </div>
       </div>

       <div className="space-y-8 relative">
          <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-slate-100 rounded-full" />
          
          {workflow.steps.map((step, idx) => {
             const Icon = getIcon(step.type);
             const isCompleted = step.status === 'completed';
             
             return (
                <div key={idx} className="relative pl-10 group">
                   <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-2 bg-white flex items-center justify-center z-10 transition-all ${isCompleted ? 'border-primary' : 'border-slate-200'}`}>
                      {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5 text-primary" /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-primary/40 transition-colors" />}
                   </div>
                   
                   <div className="flex justify-between items-start">
                      <div>
                        <h4 className={`text-sm font-black transition-colors ${isCompleted ? 'text-slate-400 line-through' : 'text-slate-900'}`}>{step.task}</h4>
                        <div className="flex items-center gap-3 mt-1.5">
                           <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                              <Icon className="w-3 h-3" /> {step.type}
                           </div>
                           <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                              <Clock className="w-3 h-3" /> Due in {step.due_in_days} days
                           </div>
                        </div>
                      </div>
                      {!isCompleted && (
                        <button className="px-4 py-1.5 bg-slate-50 border border-gray-100 rounded-lg text-[9px] font-black text-slate-500 uppercase tracking-widest hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm">
                           Complete
                        </button>
                      )}
                   </div>
                </div>
             )
          })}
       </div>
    </div>
  );
}
