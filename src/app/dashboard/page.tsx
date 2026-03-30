"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/dashboard/Sidebar";
import TopBar from "@/components/dashboard/TopBar";
import StatsCard from "@/components/dashboard/StatsCard";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import { 
  Users, Zap, DollarSign, Activity, 
  Calendar, Plus, Download, TrendingUp,
  BarChart3, MessageSquare, Clock
} from "lucide-react";
import Link from "next/link";
import AddLeadModal from "@/components/dashboard/AddLeadModal";
import ConnectedAccounts from "@/components/dashboard/ConnectedAccounts";
import SimulateCaptureModal from "@/components/dashboard/SimulateCaptureModal";
import WorkflowTimeline from "@/components/dashboard/WorkflowTimeline";

import { useAuth } from "@/hooks/useAuth";

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCaptureModalOpen, setIsCaptureModalOpen] = useState(false);
  const [stats, setStats] = useState({
    totalLeads: 0,
    conversionRate: 0,
    monthlyRevenue: 0,
    activeWorkflows: 0,
  });
  const [activeWorkflow, setActiveWorkflow] = useState<any>(null);
  const [recentActivities, setRecentActivities] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (user) {
      fetchDashboardData(user.id).then(() => setLoading(false));
    }
  }, [user]);

  const fetchDashboardData = async (userId: string) => {
    try {
      // 1. Total Leads
      const { count: leadCount } = await supabase
        .from('leads')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', userId);

      // 2. Won Leads (for conversion & revenue)
      const { data: wonLeads } = await supabase
        .from('leads')
        .select('value, status')
        .eq('user_id', userId)
        .or('status.eq.Won,status.eq.Closed');

      const wonCount = wonLeads?.length || 0;
      const totalRevenue = wonLeads?.reduce((acc, lead) => acc + (Number(lead.value) || 0), 0) || 0;
      const convRate = leadCount ? Math.round((wonCount / leadCount) * 100) : 0;

      // 2.5 Active Workflows
      const { data: workflows } = await supabase
        .from('ai_workflows')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      const activeWorkflowCount = workflows?.filter(w => w.status === 'active').length || 0;
      if (workflows && workflows.length > 0) {
        setActiveWorkflow(workflows[0]);
      }

      setStats({
        totalLeads: leadCount || 0,
        conversionRate: convRate,
        monthlyRevenue: totalRevenue,
        activeWorkflows: activeWorkflowCount,
      });

      // 3. Recent Activity (Interactions joined with Leads)
      const { data: interactions } = await supabase
        .from('interactions')
        .select(`
          id, 
          type, 
          note, 
          date,
          leads (name)
        `)
        .order('date', { ascending: false })
        .limit(5);

      if (interactions) {
        const mapped = interactions.map((item: any) => ({
          id: item.id,
          user: item.leads?.name || "Unknown Lead",
          action: item.type === 'note' ? 'New Note Added' : `${item.type.charAt(0).toUpperCase() + item.type.slice(1)} Logged`,
          time: formatRelativeTime(new Date(item.date)),
          initials: item.leads?.name?.split(' ').map((n: string) => n[0]).join('') || "?",
          color: "bg-blue-100 text-blue-600",
          status: "Update",
          statusColor: "bg-slate-100 text-slate-500",
        }));
        setRecentActivities(mapped);
      }

    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  const formatRelativeTime = (date: Date) => {
    const diff = new Date().getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} mins ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hours ago`;
    return date.toLocaleDateString();
  };

  if (authLoading || loading) {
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
        
        <main className="flex-1 overflow-y-auto p-8 lg:p-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Dashboard</h1>
              <p className="text-slate-500 font-medium">Welcome back, {user?.user_metadata?.full_name || user?.email?.split('@')[0]}. Here's what's happening today.</p>
            </div>
            <div className="flex items-center gap-4">
               <button 
                onClick={() => setIsCaptureModalOpen(true)}
                className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-xl"
               >
                  <Zap className="w-4 h-4 text-yellow-400" />
                  Simulate Capture
               </button>
               <button 
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/20"
               >
                  <Plus className="w-4 h-4" />
                  Quick Add Lead
               </button>
            </div>
          </div>

          <AddLeadModal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
            onSuccess={() => {
              setIsModalOpen(false);
              fetchDashboardData(user.id);
            }} 
          />

          <SimulateCaptureModal 
            isOpen={isCaptureModalOpen}
            onClose={() => setIsCaptureModalOpen(false)}
            onSuccess={() => {
              setIsCaptureModalOpen(false);
              fetchDashboardData(user.id);
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <StatsCard 
              label="Total Leads" 
              value={stats.totalLeads.toLocaleString()} 
              trend="+0%" 
              isUp={true} 
              icon={Users} 
              color="bg-blue-500" 
            />
            <StatsCard 
              label="Conversion Rate" 
              value={`${stats.conversionRate}%`} 
              trend="+0%" 
              isUp={true} 
              icon={Activity} 
              color="bg-green-500" 
            />
            <StatsCard 
              label="Actual Revenue" 
              value={`$${stats.monthlyRevenue.toLocaleString()}`} 
              trend="+0%" 
              isUp={true} 
              icon={DollarSign} 
              color="bg-cyan-500" 
            />
            <StatsCard 
              label="Workflows" 
              value={stats.activeWorkflows.toString()} 
              trend="+0%" 
              isUp={true} 
              icon={Zap} 
              color="bg-purple-500" 
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2 bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-slate-200/20">
               <div className="flex justify-between items-center mb-10">
                  <div>
                    <h3 className="text-xl font-black text-slate-900 tracking-tight mb-1">Growth Metrics</h3>
                    <p className="text-xs font-medium text-slate-400">Monthly lead acquisition and conversion performance.</p>
                  </div>
                  <div className="flex items-center gap-3">
                     <button className="px-4 py-2 text-[10px] font-bold text-slate-500 border border-gray-100 rounded-lg hover:bg-slate-50 transition-all flex items-center gap-2">
                        <Download className="w-3 h-3" /> Download Report
                     </button>
                  </div>
               </div>

               <div className="h-72 w-full relative pt-10">
                  <div className="absolute inset-0 flex flex-col justify-between text-[10px] font-bold text-slate-300 pointer-events-none">
                     <span>200</span><span>150</span><span>100</span><span>50</span><span className="mb-6">0</span>
                  </div>
                  <svg className="w-full h-full" viewBox="0 0 800 200" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="gradient-leads" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" /><stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d="M0,150 Q100,120 200,140 T400,100 T600,80 T800,40" fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
                    <path d="M0,150 Q100,120 200,140 T400,100 T600,80 T800,40 V200 H0 Z" fill="url(#gradient-leads)" />
                    <path d="M0,180 Q100,170 200,185 T400,160 T600,155 T800,130" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  <div className="flex justify-between mt-6 text-[10px] font-bold text-slate-400 px-2 uppercase tracking-widest">
                    <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                  </div>
               </div>
               
               <div className="flex items-center gap-6 mt-12 pt-8 border-t border-gray-50">
                  <div className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-500 rounded-full" /><span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total Leads</span></div>
                  <div className="flex items-center gap-2"><div className="w-3 h-3 bg-green-500 rounded-full" /><span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Conversions</span></div>
               </div>
            </div>

            <ActivityFeed activities={recentActivities} loading={false} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-blue-50/50 p-10 rounded-[3rem] border border-blue-100/50 space-y-6">
               <div className="w-10 h-10 bg-blue-500 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20"><BarChart3 className="w-5 h-5" /></div>
               <div><h4 className="font-black text-slate-900 mb-2">Lead Growth</h4><p className="text-sm text-slate-500 font-medium leading-relaxed">Your database now contains {stats.totalLeads} active leads across all sectors.</p></div>
               <Link href="/dashboard/analytics" className="block w-full bg-white py-3 rounded-xl text-xs text-center font-bold text-primary shadow-sm hover:shadow-md transition-all">View Analytics</Link>
            </div>

            <div className="bg-green-50/50 p-10 rounded-[3rem] border border-green-100/50 space-y-6">
               <div className="w-10 h-10 bg-green-500 text-white rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20"><Zap className="w-5 h-5" /></div>
               <div><h4 className="font-black text-slate-900 mb-2">Automation</h4><p className="text-sm text-slate-500 font-medium leading-relaxed">Workflows are monitoring your intake and sending smart follow-ups automatically.</p></div>
               <Link href="/dashboard/automation" className="block w-full bg-white py-3 rounded-xl text-xs text-center font-bold text-green-600 shadow-sm hover:shadow-md transition-all">Open Builder</Link>
            </div>

            <div className="bg-purple-50/50 p-10 rounded-[3rem] border border-purple-100/50 space-y-6">
               <div className="w-10 h-10 bg-purple-500 text-white rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20"><MessageSquare className="w-5 h-5" /></div>
               <div><h4 className="font-black text-slate-900 mb-2">Engagement</h4><p className="text-sm text-slate-500 font-medium leading-relaxed">Your average conversion rate is currently {stats.conversionRate}%, keep it up!</p></div>
               <Link href="/dashboard/notifications" className="block w-full bg-white py-3 rounded-xl text-xs text-center font-bold text-purple-600 shadow-sm hover:shadow-md transition-all">Recent Alerts</Link>
            </div>
          </div>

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
