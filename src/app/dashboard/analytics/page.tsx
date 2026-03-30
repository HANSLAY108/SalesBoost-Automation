"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Sidebar from "@/components/dashboard/Sidebar";
import TopBar from "@/components/dashboard/TopBar";
import { useAuth } from "@/hooks/useAuth";
import { 
  DollarSign, Activity, Users, 
  Zap, Calendar, Filter, 
  Download, ArrowUpRight, 
  TrendingUp, TrendingDown,
  Globe, User, Loader2,
  Sparkles, Target, BrainCircuit,
  ChevronRight, ArrowRight
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function AnalyticsPage() {
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<any[]>([]);
  const [funnelData, setFunnelData] = useState<any[]>([]);
  const [totalLeads, setTotalLeads] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiInsights, setAiInsights] = useState<string[]>([]);
  const [goals, setGoals] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      fetchAnalytics();
    }
  }, [user]);

  const fetchAnalytics = async () => {
    if (!user) return;
    setLoading(true);
    try {
      // 1. Fetch leads for basic metrics
      const { data: leads, error } = await supabase
        .from('leads')
        .select('*')
        .eq('user_id', user.id);
      
      if (error) throw error;

      // 2. Fetch goals
      const goalsRes = await fetch(`/api/growth/goals?userId=${user.id}`);
      const goalsData = await goalsRes.json();
      if (goalsData.success) setGoals(goalsData.goals);

      const total = leads.length;
      setTotalLeads(total);

      const wonLeads = leads.filter(l => l.status === 'Won' || l.status === 'converted');
      const totalRevenue = wonLeads.reduce((acc, curr) => acc + (Number(curr.value) || 0), 0);
      const conversionRate = total > 0 ? (wonLeads.length / total) * 100 : 0;
      const activeLeads = leads.filter(l => ['new', 'contacted'].includes(l.status)).length;

      // Calculate Sales Velocity (Avg days from created_at to first interaction)
      const wonWithDates = wonLeads.filter(l => l.created_at);
      let avgVelocity = 0;
      if (wonWithDates.length > 0) {
        const totalDays = wonWithDates.reduce((acc, l) => {
          const created = new Date(l.created_at).getTime();
          const now = new Date().getTime();
          return acc + (now - created) / (1000 * 60 * 60 * 24);
        }, 0);
        avgVelocity = totalDays / wonWithDates.length;
      }

      setStats([
        { label: "Total Revenue", value: `$${totalRevenue.toLocaleString()}`, trend: "+12.5%", isUp: true, icon: DollarSign, color: "bg-blue-500" },
        { label: "Conversion Rate", value: `${conversionRate.toFixed(1)}%`, trend: "+2.4%", isUp: true, icon: Activity, color: "bg-green-500" },
        { label: "Active Leads", value: activeLeads.toString(), trend: "+5.1%", isUp: true, icon: Users, color: "bg-cyan-500" },
        { label: "Sales Velocity", value: avgVelocity > 0 ? `${avgVelocity.toFixed(1)} Days` : "N/A", trend: "-1.2%", isUp: false, icon: Zap, color: "bg-purple-500" },
      ]);

      // Funnel Calculation (Based on actual statuses)
      const newCount = leads.filter(l => l.status === 'new').length;
      const contactedCount = leads.filter(l => l.status === 'contacted').length;
      const wonCount = wonLeads.length;

      setFunnelData([
        { stage: "Top of Funnel", value: 100, label: "Total Awareness", color: "bg-blue-500" },
        { stage: "Qualified", value: total > 0 ? ((contactedCount + wonCount) / total) * 100 : 0, label: "Engagement", color: "bg-blue-400" },
        { stage: "Converted", value: total > 0 ? (wonCount / total) * 100 : 0, label: "Revenue", color: "bg-blue-300" },
      ]);

    } catch (error) {
      console.error("Error fetching analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateInsights = async () => {
    setIsAnalyzing(true);
    try {
      const metrics = {
        totalLeads,
        totalRevenue: stats.find(s => s.label === "Total Revenue")?.value || "0",
        conversionRate: stats.find(s => s.label === "Conversion Rate")?.value || "0",
        funnel: funnelData
      };

      const res = await fetch("/api/growth/insights", {
        method: "POST",
        body: JSON.stringify({ metrics }),
      });
      const data = await res.json();
      if (data.success) {
        setAiInsights(data.insights);
      }
    } catch (error) {
      console.error("Failed to generate insights:", error);
    } finally {
      setIsAnalyzing(false);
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

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar />
        
        <main className="flex-1 overflow-y-auto p-8 lg:p-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <BrainCircuit className="w-5 h-5 text-primary" />
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Growth OS v2.4</span>
              </div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Growth Intelligence</h1>
              <p className="text-slate-500 font-medium italic">Predictive business analysis & performance tracking.</p>
            </div>
            <div className="flex items-center gap-4">
               <button className="flex items-center gap-2 px-6 py-2.5 bg-white border border-gray-100 rounded-xl text-xs font-black text-slate-700 shadow-sm hover:bg-slate-50 transition-all">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  Last 30 Days
               </button>
               <button className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-xs font-black shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
                  <Download className="w-4 h-4" />
                  Export Data
               </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
             {stats.map((stat) => (
                <div key={stat.label} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl shadow-slate-200/20">
                   <div className="flex justify-between items-start mb-6">
                      <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center text-white`}>
                         <stat.icon className="w-5 h-5" />
                      </div>
                      <div className={`flex items-center gap-1 text-[11px] font-black ${stat.isUp ? "text-green-500" : "text-red-500"}`}>
                        {stat.isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {stat.trend}
                      </div>
                   </div>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                   <h3 className="text-2xl font-black text-slate-900 tracking-tight">{stat.value}</h3>
                </div>
             ))}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
             {/* Revenue Chart */}
             <div className="lg:col-span-2 bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-slate-200/20">
                <div className="flex justify-between items-center mb-10">
                   <h3 className="text-xl font-black text-slate-900 tracking-tight">Revenue & Lead Growth</h3>
                   <div className="flex bg-slate-50 p-1 rounded-lg">
                      <button className="px-3 py-1.5 text-[10px] font-black text-slate-900 bg-white rounded-md shadow-sm">Live Status</button>
                   </div>
                </div>
                <div className="h-80 w-full relative pt-10">
                   <div className="absolute inset-0 flex flex-col justify-between text-[10px] font-bold text-slate-300 pointer-events-none">
                      <span>$200K</span>
                      <span>$150K</span>
                      <span>$100K</span>
                      <span>$50K</span>
                      <span className="mb-6">$0</span>
                   </div>
                   <svg className="w-full h-full pb-6 pl-12" viewBox="0 0 800 200" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="grad-rev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d="M0,150 Q100,160 200,130 T400,100 T600,60 T800,20" fill="none" stroke="#3b82f6" strokeWidth="4" />
                      <path d="M0,150 Q100,160 200,130 T400,100 T600,60 T800,20 V200 H0 Z" fill="url(#grad-rev)" />
                   </svg>
                   <div className="flex justify-between mt-0 text-[10px] font-bold text-slate-400 px-12 tracking-widest uppercase">
                    <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                   </div>
                </div>
             </div>

             {/* Conversion Funnel */}
             <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-slate-200/20">
                <h3 className="text-xl font-black text-slate-900 tracking-tight mb-2">Conversion Funnel</h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-10">Drop-off rates across sales stages.</p>
                <div className="space-y-6">
                    {funnelData.map((stage) => (
                       <div key={stage.stage}>
                          <div className="flex justify-between items-center mb-2">
                             <div>
                                <span className="text-[11px] font-black text-slate-700 uppercase tracking-widest block">{stage.stage}</span>
                                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest italic">{stage.label}</span>
                             </div>
                             <span className="text-[11px] font-black text-slate-900">{stage.value.toFixed(0)}%</span>
                          </div>
                         <div className="h-2 bg-slate-50 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${stage.value}%` }}
                              transition={{ duration: 1 }}
                              className={`h-full ${stage.color}`}
                            />
                         </div>
                      </div>
                   ))}
                </div>
                <div className="mt-12 p-6 bg-slate-900 rounded-2xl">
                   <div className="flex items-center gap-3 mb-2">
                       <TrendingUp className="w-4 h-4 text-green-400" />
                       <span className="text-[11px] font-black text-white uppercase tracking-widest">Top Insight</span>
                   </div>
                   <p className="text-[12px] font-medium text-slate-400 leading-relaxed italic">
                      "Proposal stage conversions are up 15% vs Q3 v2."
                   </p>
                </div>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
             {/* Lead Sources - Simple Donut Simulation */}
             <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-xl shadow-slate-200/20">
                <h3 className="text-lg font-black text-slate-900 tracking-tight mb-8">Lead Sources</h3>
                <div className="relative w-48 h-48 mx-auto mb-10">
                   <svg className="w-full h-full transform -rotate-90">
                      <circle cx="96" cy="96" r="80" stroke="#f1f5f9" strokeWidth="20" fill="none" />
                      <circle cx="96" cy="96" r="80" stroke="#3b82f6" strokeWidth="20" strokeDasharray="502" strokeDashoffset="150" fill="none" strokeLinecap="round" />
                      <circle cx="96" cy="96" r="80" stroke="#10b981" strokeWidth="20" strokeDasharray="502" strokeDashoffset="400" fill="none" strokeLinecap="round" />
                   </svg>
                   <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-black text-slate-900">{totalLeads > 999 ? (totalLeads/1000).toFixed(1) + 'K' : totalLeads}</span>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Total Leads</span>
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="flex items-center gap-2">
                       <div className="w-3 h-3 bg-blue-500 rounded-full" />
                       <span className="text-[11px] font-bold text-slate-500 uppercase">Organic</span>
                   </div>
                   <div className="flex items-center gap-2">
                       <div className="w-3 h-3 bg-green-500 rounded-full" />
                       <span className="text-[11px] font-bold text-slate-500 uppercase">Paid Ads</span>
                   </div>
                </div>
             </div>
          </div>

          {/* Growth Intelligence Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
             {/* AI Insights Advisor */}
             <div className="bg-slate-900 p-10 rounded-[3rem] border border-slate-800 shadow-2xl shadow-blue-500/10 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-20">
                   <BrainCircuit className="w-32 h-32 text-blue-500" />
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-8">
                      <div className="flex -space-x-2">
                         <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-blue-500 flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-white" />
                         </div>
                      </div>
                      <span className="text-[11px] font-black text-blue-400 uppercase tracking-widest">Growth Advisor (AI)</span>
                  </div>

                  <h3 className="text-2xl font-black text-white tracking-tight mb-4">Strategic Recommendations</h3>
                  <p className="text-slate-400 text-sm font-medium mb-10 leading-relaxed max-w-md">Our intelligence engine has analyzed your sales velocity and lead quality to provide these high-impact actions.</p>

                  <div className="space-y-4 mb-10">
                     <AnimatePresence mode="wait">
                        {isAnalyzing ? (
                          <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center gap-4 p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50"
                          >
                             <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
                             <p className="text-slate-300 text-sm font-bold animate-pulse tracking-wide">Synthesizing business data...</p>
                          </motion.div>
                        ) : aiInsights.length > 0 ? (
                           aiInsights.map((insight, i) => (
                             <motion.div 
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-start gap-4 p-6 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all group"
                             >
                                <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0 mt-0.5">
                                   <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                </div>
                                <p className="text-slate-200 text-sm font-bold leading-relaxed">{insight}</p>
                                <ArrowRight className="w-4 h-4 text-slate-600 ml-auto opacity-0 group-hover:opacity-100 transition-all shrink-0" />
                             </motion.div>
                           ))
                        ) : (
                          <div className="p-10 border-2 border-dashed border-slate-800 rounded-3xl flex flex-col items-center justify-center text-center">
                             <BrainCircuit className="w-10 h-10 text-slate-700 mb-4" />
                             <p className="text-slate-500 text-[11px] font-black uppercase tracking-widest">Awaiting Analysis</p>
                          </div>
                        )}
                     </AnimatePresence>
                  </div>

                  {!aiInsights.length && !isAnalyzing && (
                    <button 
                      onClick={handleGenerateInsights}
                      className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-600/20 transition-all flex items-center justify-center gap-3"
                    >
                       <Zap className="w-4 h-4" />
                       Analyze Business Performance
                    </button>
                  )}
                </div>
             </div>

             {/* Smart Goals Tracker */}
             <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-xl shadow-slate-200/20">
                <div className="flex justify-between items-start mb-10">
                   <div>
                     <h3 className="text-xl font-black text-slate-900 tracking-tight">Active Growth Goals</h3>
                     <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Monthly targets & progress.</p>
                   </div>
                   <button className="p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-all">
                      <Target className="w-5 h-5 text-slate-400" />
                   </button>
                </div>

                <div className="space-y-8">
                   {goals.length > 0 ? goals.map((goal, i) => (
                      <div key={i}>
                         <div className="flex justify-between items-end mb-4">
                            <div>
                               <p className="text-[11px] font-black text-slate-900 uppercase tracking-widest mb-1">{goal.type.replace('_', ' ')}</p>
                               <h4 className="text-lg font-black text-slate-500">Target: <span className="text-slate-900">{goal.type === 'revenue' ? '$' : ''}{goal.target_value.toLocaleString()}</span></h4>
                            </div>
                            <div className="text-right">
                               <p className="text-[13px] font-black text-slate-900">{(goal.current_value / goal.target_value * 100).toFixed(0)}%</p>
                               <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">of goal</p>
                            </div>
                         </div>
                         <div className="h-4 bg-slate-50 rounded-xl overflow-hidden p-1 shadow-inner">
                            <motion.div 
                               initial={{ width: 0 }}
                               animate={{ width: `${Math.min(100, (goal.current_value / goal.target_value * 100))}%` }}
                               transition={{ duration: 1.5, ease: "easeOut" }}
                               className="h-full bg-blue-500 rounded-lg shadow-lg"
                            />
                         </div>
                      </div>
                   )) : (
                     <div className="py-20 flex flex-col items-center justify-center text-center opacity-50">
                        <Target className="w-12 h-12 text-slate-200 mb-4" />
                        <p className="text-sm font-bold text-slate-400">No active goals found for this month.</p>
                        <button className="mt-4 text-primary font-black text-[10px] uppercase tracking-widest hover:underline">+ Create First Goal</button>
                     </div>
                   )}
                </div>

                {goals.length > 0 && (
                   <div className="mt-12 pt-8 border-t border-slate-50 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                            <TrendingUp className="w-5 h-5 text-green-500" />
                         </div>
                         <div>
                            <p className="text-[12px] font-black text-slate-900">On Track</p>
                            <p className="text-[10px] font-bold text-slate-400">Matching pace for {new Date().toLocaleString('default', { month: 'long' })}</p>
                         </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-300" />
                   </div>
                )}
             </div>
          </div>

          {/* CTA Card */}
          <div className="bg-blue-50 p-10 rounded-[3rem] border border-blue-100 flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
             <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-blue-500 text-white rounded-[1.5rem] flex items-center justify-center shadow-xl shadow-blue-500/20">
                   <Zap className="w-8 h-8" />
                </div>
                <div>
                   <h3 className="text-xl font-black text-slate-900 tracking-tight mb-1">Ready to optimize your workflow?</h3>
                   <p className="text-sm font-medium text-slate-600 leading-relaxed max-w-md">Our AI analysis suggests you could increase conversion by <span className="text-primary font-bold">14%</span> by automating follow-ups.</p>
                </div>
             </div>
             <Link href="/dashboard/automation" className="bg-primary text-white px-10 py-5 rounded-2xl font-black text-sm shadow-xl shadow-primary/20 hover:bg-primary/90 transition-all active:scale-95">
                Setup Automation
             </Link>
          </div>

          {/* Footer Branding */}
          <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">© 2026 SalesBoost Inc. All rights reserved.</p>
             <div className="flex gap-8 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <Link href="#" className="hover:text-primary">Privacy Policy</Link>
                <Link href="#" className="hover:text-primary">Terms of Service</Link>
                <Link href="#" className="hover:text-primary">Help Center</Link>
             </div>
          </div>
        </main>
      </div>
    </div>
  );
}
