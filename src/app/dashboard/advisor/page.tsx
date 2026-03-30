"use client";

import { useState, useEffect, useRef } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import TopBar from "@/components/dashboard/TopBar";
import { 
  Sparkles, Send, BrainCircuit, 
  Target, Zap, TrendingUp, 
  Bot, User, Loader2,
  ChevronRight, ArrowRight,
  MessageSquare, History,
  Info, ShieldCheck
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SUGGESTIONS = [
  "How can I improve my conversion rate?",
  "Analyze my current lead funnel.",
  "What automation should I set up next?",
  "Give me a 30-day growth plan.",
  "How to identify high-value leads?"
];

export default function AdvisorPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hello! I am your SalesBoost Growth Advisor. I specialize in scaling business revenue, optimizing sales funnels, and improving lead conversion. How can I help you grow today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string = input) => {
    if (!text.trim() || isLoading) return;

    const newMessages: Message[] = [...messages, { role: 'user', content: text }];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/growth/chat", {
        method: "POST",
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      
      if (data.success) {
        setMessages([...newMessages, { role: 'assistant', content: data.reply }]);
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages([...newMessages, { role: 'assistant', content: "I'm sorry, I'm having trouble connecting to my central engine. Please try again in a moment." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      <Sidebar />
      
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <TopBar />
        
        <main className="flex-1 flex flex-col p-6 lg:p-10 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between mb-8 shrink-0">
             <div>
                <div className="flex items-center gap-2 mb-2">
                   <div className="p-1.5 bg-blue-500 rounded-lg shadow-lg shadow-blue-500/20">
                      <Sparkles className="w-4 h-4 text-white" />
                   </div>
                   <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Strategy Hub</span>
                </div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">AI Growth Advisor</h1>
             </div>

             <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-slate-900 rounded-2xl border border-slate-800 shadow-xl shadow-blue-500/5">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest whitespace-nowrap">Growth Domain Secured</span>
             </div>
          </div>

          {/* Chat Container */}
          <div className="flex-1 flex flex-col bg-white rounded-[3rem] border border-gray-100 shadow-2xl shadow-slate-200/40 relative overflow-hidden max-w-5xl mx-auto w-full">
             {/* Messages Area */}
             <div 
               ref={scrollRef}
               className="flex-1 overflow-y-auto p-10 space-y-8 scroll-smooth"
             >
                {messages.map((message, i) => (
                   <motion.div 
                     key={i}
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                   >
                      <div className={`flex items-start gap-4 max-w-[80%] ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                         <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-lg ${
                            message.role === 'assistant' 
                            ? 'bg-slate-900 text-blue-400' 
                            : 'bg-primary text-white shadow-primary/20'
                         }`}>
                           {message.role === 'assistant' ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                         </div>
                         <div className={`p-6 rounded-[2rem] text-sm font-bold leading-relaxed shadow-sm ${
                            message.role === 'assistant'
                            ? 'bg-slate-50 text-slate-700 border border-slate-100 rounded-tl-none'
                            : 'bg-primary text-white rounded-tr-none'
                         }`}>
                           {message.content}
                         </div>
                      </div>
                   </motion.div>
                ))}
                {isLoading && (
                   <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                      <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-2xl bg-slate-900 text-blue-400 flex items-center justify-center shadow-lg">
                            <Bot className="w-5 h-5" />
                         </div>
                         <div className="px-6 py-4 bg-slate-50 rounded-full border border-slate-100 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" />
                            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                         </div>
                      </div>
                   </motion.div>
                )}
             </div>

             {/* Input Area */}
             <div className="p-8 bg-slate-50/50 border-t border-gray-50">
                {messages.length < 3 && !isLoading && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {SUGGESTIONS.map((s, i) => (
                       <button 
                         key={i}
                         onClick={() => handleSendMessage(s)}
                         className="px-4 py-2 bg-white border border-gray-100 rounded-full text-[11px] font-black text-slate-600 hover:border-primary hover:text-primary transition-all shadow-sm"
                       >
                         {s}
                       </button>
                    ))}
                  </div>
                )}

                <div className="relative group">
                   <input 
                     type="text"
                     value={input}
                     onChange={(e) => setInput(e.target.value)}
                     onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                     placeholder="Ask about business growth, sales tactics, or funnel optimization..."
                     className="w-full pl-8 pr-32 py-5 bg-white border-2 border-gray-100 rounded-[2rem] text-sm font-bold focus:border-primary focus:outline-none transition-all shadow-xl shadow-slate-200/10 group-focus-within:shadow-primary/5"
                   />
                   <div className="absolute right-3 top-2.5 flex items-center gap-2">
                      <button 
                        onClick={() => handleSendMessage()}
                        disabled={isLoading || !input.trim()}
                        className="p-3 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20 hover:scale-105 transition-all active:scale-95 disabled:opacity-50 disabled:scale-100"
                      >
                         {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                      </button>
                   </div>
                </div>
                <div className="mt-4 flex items-center justify-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest opacity-60">
                   <Info className="w-3 h-3" />
                   Strictly business growth domain
                </div>
             </div>
          </div>
        </main>
      </div>
    </div>
  );
}
