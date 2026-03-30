import { useState } from "react";
import { Zap, Sparkles, Send, Loader2, X } from "lucide-react";

interface AICommandBarProps {
  onGenerate: (prompt: string) => void;
  isLoading: boolean;
}

export default function AICommandBar({ onGenerate, isLoading }: AICommandBarProps) {
  const [prompt, setPrompt] = useState("");

  const suggestions = [
    "New lead nurture sequence",
    "Re-engage cold leads",
    "Onboarding for Enterprise",
    "Instagram DM follow-up"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onGenerate(prompt);
      setPrompt("");
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-16 relative z-[60]">
       <div className="bg-white p-2 rounded-[2rem] border border-gray-100 shadow-2xl shadow-primary/10 flex items-center gap-2 group focus-within:border-primary/30 transition-all">
          <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary shrink-0">
             <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          
          <form onSubmit={handleSubmit} className="flex-1 flex items-center gap-2 pr-2">
             <input 
              type="text" 
              placeholder="Describe your automation... (e.g. 'nurture Instagram leads')"
              className="flex-1 bg-transparent border-none outline-none text-sm font-bold text-slate-700 placeholder:text-slate-300 py-3"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
             />
             <button 
                type="submit"
                disabled={isLoading || !prompt.trim()}
                className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
             >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
             </button>
          </form>
       </div>

       <div className="flex flex-wrap gap-2 mt-4 justify-center">
          {suggestions.map((s) => (
             <button 
              key={s}
              onClick={() => onGenerate(s)}
              className="px-4 py-1.5 bg-white/80 backdrop-blur-sm border border-gray-100 rounded-full text-[10px] font-black text-slate-400 uppercase tracking-widest hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm"
             >
                {s}
             </button>
          ))}
       </div>
    </div>
  );
}
