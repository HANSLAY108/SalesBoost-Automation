"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Sidebar from "@/components/dashboard/Sidebar";
import TopBar from "@/components/dashboard/TopBar";
import { 
  Zap, Mail, User, AlertCircle, 
  Settings, LayoutDashboard, 
  CheckCircle2, Clock, 
  ChevronRight, Reply, Filter,
  BellRing, Loader2, Phone, Calendar
} from "lucide-react";
import Link from "next/link";

export default function NotificationsPage() {
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      // 1. Fetch recent leads
      const { data: leads, error: leadsError } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

      // 2. Fetch recent interactions with lead names
      const { data: interactions, error: interactionsError } = await supabase
        .from('interactions')
        .select('*, leads(name)')
        .order('date', { ascending: false })
        .limit(20);

      if (leadsError || interactionsError) throw leadsError || interactionsError;

      // 3. Combine and Sort
      const combined: any[] = [];

      leads?.forEach(lead => {
        combined.push({
          id: `lead-${lead.id}`,
          title: "New Lead Created",
          desc: `New lead '${lead.name}' was added to the system.`,
          time: new Date(lead.created_at),
          type: "Leads",
          icon: User,
          iconColor: "text-cyan-500 bg-cyan-50",
          status: "read"
        });
      });

      interactions?.forEach((int: any) => {
        let icon = Mail;
        let color = "text-orange-500 bg-orange-50";
        if (int.type === 'call') { icon = Phone; color = "text-blue-500 bg-blue-50"; }
        if (int.type === 'meeting') { icon = Calendar; color = "text-green-500 bg-green-50"; }

        combined.push({
          id: `int-${int.id}`,
          title: `${int.type.charAt(0).toUpperCase() + int.type.slice(1)} Logged`,
          desc: `Activity for '${int.leads?.name || 'Unknown Lead'}': ${int.note}`,
          time: new Date(int.date),
          type: "Activity",
          icon: icon,
          iconColor: color,
          status: "read"
        });
      });

      combined.sort((a, b) => b.time - a.time);

      // 4. Group by Day
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);

      const groups = [
        { group: "TODAY", items: combined.filter(i => i.time >= today) },
        { group: "YESTERDAY", items: combined.filter(i => i.time >= yesterday && i.time < today) },
        { group: "EARLIER THIS WEEK", items: combined.filter(i => i.time < yesterday) },
      ];

      setNotifications(groups.filter(g => g.items.length > 0));

    } catch (error) {
      console.error("Error fetching notifications:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins} mins ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours} hours ago`;
    return date.toLocaleDateString();
  };

  if (loading) {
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
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-gray-100 shadow-sm text-primary">
                 <BellRing className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-1">Notifications</h1>
                <p className="text-sm font-medium text-slate-500">Manage your recent activity and system updates.</p>
              </div>
            </div>
            <button 
              onClick={fetchNotifications}
              className="flex items-center gap-2 px-6 py-2.5 bg-white border border-gray-100 rounded-xl text-xs font-black text-slate-700 shadow-sm hover:bg-slate-50 transition-all"
            >
              <CheckCircle2 className="w-4 h-4 text-slate-400" />
              Refresh
            </button>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-8 mb-12 border-b border-gray-100 pb-1 overflow-x-auto">
             {["All Activity", "Leads", "Automation", "System"].map((tab, idx) => (
                <button 
                key={tab} 
                className={`pb-4 text-[11px] font-black uppercase tracking-widest relative transition-all whitespace-nowrap ${
                  idx === 0 ? "text-primary" : "text-slate-400 hover:text-slate-600"
                }`}
                >
                  {tab}
                  {idx === 0 && <div className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-t-full" />}
                </button>
             ))}
          </div>

          {/* Notifications Feed */}
          <div className="max-w-4xl space-y-12">
             {notifications.length === 0 ? (
               <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-gray-200">
                  <BellRing className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                  <h3 className="text-lg font-black text-slate-900 mb-1">All caught up!</h3>
                  <p className="text-sm font-medium text-slate-400">No new notifications at the moment.</p>
               </div>
             ) : (
                notifications.map((group) => (
                  <div key={group.group}>
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8 flex items-center gap-4">
                        {group.group}
                        <div className="flex-1 h-px bg-gray-100" />
                    </h3>

                    <div className="space-y-6">
                        {group.items.map((item: any) => (
                          <div 
                            key={item.id} 
                            className={`group relative bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-lg shadow-slate-200/10 transition-all hover:shadow-2xl hover:shadow-primary/5 ${
                              item.status === 'unread' ? 'ring-2 ring-primary/20 bg-blue-50/10' : ''
                            }`}
                          >
                              <div className="flex items-start gap-6">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border-4 border-white ${item.iconColor} shadow-sm group-hover:scale-110 transition-transform`}>
                                    <item.icon className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                      <div className="flex items-center gap-3">
                                          <h4 className="text-[16px] font-black text-slate-900 tracking-tight leading-none">{item.title}</h4>
                                          {item.status === 'unread' && <div className="w-2 h-2 bg-primary rounded-full" />}
                                      </div>
                                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">{formatTime(item.time)}</span>
                                    </div>
                                    <p className="text-sm font-medium text-slate-500 leading-relaxed mb-6 max-w-2xl">{item.desc}</p>
                                    
                                    <div className="flex items-center gap-6">
                                      <button className="text-[11px] font-black text-primary uppercase tracking-widest flex items-center gap-2 hover:underline">
                                          View Details <ChevronRight className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                </div>
                              </div>
                          </div>
                        ))}
                    </div>
                  </div>
                ))
             )}
          </div>

          {/* Footer Branding */}
          <div className="mt-20 pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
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
