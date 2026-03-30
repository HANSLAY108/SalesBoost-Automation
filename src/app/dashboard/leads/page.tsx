"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Sidebar from "@/components/dashboard/Sidebar";
import TopBar from "@/components/dashboard/TopBar";
import LeadTable from "@/components/dashboard/LeadTable";
import AddLeadModal from "@/components/dashboard/AddLeadModal";
import { 
  Plus, Download, Search, Settings2, 
  Users, Zap 
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";

export default function LeadsPage() {
  const { user, loading: authLoading } = useAuth();
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All Leads");

  useEffect(() => {
    if (user) {
      fetchLeads(user.id);
    }
  }, [user, activeTab]);

  const fetchLeads = async (userId: string) => {
    setLoading(true);
    try {
      let query = supabase
        .from('leads')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (activeTab !== "All Leads") {
        query = query.eq('status', activeTab.split(" (")[0]);
      }

      const { data, error } = await query;
      if (error) throw error;
      setLeads(data || []);
    } catch (error) {
      console.error("Error fetching leads:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredLeads = leads.filter(lead => 
    lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lead.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar />
        
        <main className="flex-1 overflow-y-auto p-8 lg:p-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Leads Management</h1>
              <p className="text-slate-500 font-medium tracking-tight">Track, manage, and convert your potential customers effectively.</p>
            </div>
            <div className="flex items-center gap-4">
               <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-100 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm">
                  <Download className="w-4 h-4 text-slate-400" />
                  Report Data
               </button>
               <button 
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/20"
               >
                  <Plus className="w-4 h-4" />
                  Add New Lead
               </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
             <div className="flex-1 w-full max-w-xl flex items-center gap-4">
                <div className="flex-1 relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
                  <input 
                    type="text" 
                    placeholder="Filter by name, company or email..."
                    className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-xl text-sm font-bold placeholder:text-slate-300 focus:border-primary transition-all outline-none"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button className="px-4 py-3 bg-white border border-gray-100 rounded-xl text-slate-700 font-bold text-sm flex items-center gap-2 hover:bg-slate-50 shadow-sm">
                   <Settings2 className="w-4 h-4 text-slate-400" />
                   Sort
                </button>
             </div>

             <div className="flex bg-white p-1 rounded-xl border border-gray-100 shadow-sm overflow-x-auto max-w-full">
                {["All Leads", "Won", "In Progress", "New"].map((tab) => (
                  <button 
                    key={tab} 
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-2 rounded-lg text-[11px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                      activeTab === tab ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-slate-400 hover:text-slate-900"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
             </div>
          </div>

          <LeadTable leads={filteredLeads} loading={loading} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 mb-12">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-slate-200/20 flex items-center gap-6">
                <div className="w-14 h-14 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center shadow-sm"><Users className="w-6 h-6" /></div>
                <div><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Active Leads</p><h4 className="text-2xl font-black text-slate-900 tracking-tight">{leads.length}</h4></div>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-slate-200/20 flex items-center gap-6">
                <div className="w-14 h-14 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center shadow-sm"><Zap className="w-6 h-6" /></div>
                <div><p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Valuation</p><h4 className="text-2xl font-black text-slate-900 tracking-tight">${leads.reduce((acc, l) => acc + (l.value || 0), 0).toLocaleString()}</h4></div>
            </div>
          </div>

          <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">© 2026 SalesBoost Inc. All rights reserved.</p>
             <div className="flex gap-8 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <button className="hover:text-primary transition-colors">Privacy Policy</button>
                <button className="hover:text-primary transition-colors">Terms of Service</button>
                <button className="hover:text-primary transition-colors">Help Center</button>
             </div>
          </div>
        </main>
      </div>

      <AddLeadModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={() => user && fetchLeads(user.id)} 
      />
    </div>
  );
}
