"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Sidebar from "@/components/dashboard/Sidebar";
import TopBar from "@/components/dashboard/TopBar";
import { 
  User, Mail, Shield, Bell, 
  Globe, CreditCard, Key, 
  ChevronRight, Save, Loader2,
  Trash2, Plus
} from "lucide-react";
import Link from "next/link";

export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    async function getUser() {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    }
    getUser();
  }, []);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1500);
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
          <div className="flex justify-between items-center mb-12">
            <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-1">Configuration</h1>
              <p className="text-sm font-medium text-slate-500">Manage your workspace settings and account preferences.</p>
            </div>
            <button 
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-2xl text-xs font-black shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all disabled:opacity-50"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>

          <div className="max-w-4xl space-y-8">
            {/* Profile Section */}
            <section className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-slate-200/20 overflow-hidden">
               <div className="p-10 border-b border-gray-50 flex items-center gap-6">
                  <div className="w-20 h-20 rounded-3xl bg-blue-50 flex items-center justify-center text-primary border-4 border-white shadow-sm overflow-hidden">
                     {user?.email?.[0].toUpperCase()}
                  </div>
                  <div>
                     <h3 className="text-xl font-black text-slate-900 tracking-tight mb-1">Personal Profile</h3>
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Account Identifier: {user?.id.substring(0, 8)}...</p>
                  </div>
               </div>
               <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Display Name</label>
                     <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          type="text" 
                          defaultValue="Admin User"
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:border-primary transition-all outline-none"
                        />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                     <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          disabled
                          type="email" 
                          value={user?.email || ""}
                          className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-transparent rounded-2xl text-sm font-bold text-slate-400 cursor-not-allowed opacity-70"
                        />
                     </div>
                  </div>
               </div>
            </section>

            {/* API & Integration */}
            <section className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-slate-200/20 p-10">
               <div className="flex justify-between items-center mb-10">
                  <div>
                    <h3 className="text-xl font-black text-slate-900 tracking-tight mb-1">API & Access</h3>
                    <p className="text-sm font-medium text-slate-400">Manage keys for external integrations.</p>
                  </div>
                  <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-50 border border-gray-100 rounded-xl text-[10px] font-black text-slate-600 hover:bg-slate-100 transition-all">
                     <Plus className="w-3.5 h-3.5" />
                     Generate Secret
                  </button>
               </div>
               <div className="space-y-4">
                  {[
                    { name: "Public Client Key", key: "pk_live_************************4f21", status: "active" },
                    { name: "Secret Dashboard Key", key: "sk_live_************************9a01", status: "active" },
                  ].map((key) => (
                    <div key={key.name} className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-transparent hover:border-blue-100 transition-all">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-slate-400">
                             <Key className="w-4 h-4" />
                          </div>
                          <div>
                             <p className="text-[13px] font-black text-slate-900">{key.name}</p>
                             <p className="text-[11px] font-mono font-bold text-slate-400">{key.key}</p>
                          </div>
                       </div>
                       <button className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                       </button>
                    </div>
                  ))}
               </div>
            </section>

            {/* Billing Section */}
            <section className="bg-blue-600 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-blue-500/20">
               <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
               <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                  <div className="flex items-center gap-6">
                     <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30">
                        <CreditCard className="w-8 h-8" />
                     </div>
                     <div>
                        <h3 className="text-2xl font-black tracking-tight mb-1">Enterprise Plan</h3>
                        <p className="text-sm font-medium text-blue-100">Next billing cycle: Dec 12, 2026</p>
                     </div>
                  </div>
                  <button className="px-8 py-4 bg-white text-blue-600 rounded-2xl text-xs font-black shadow-xl hover:scale-105 transition-all active:scale-95">
                     Manage Subscription
                  </button>
               </div>
            </section>

            {/* Danger Zone */}
            <section className="bg-red-50 rounded-[2.5rem] border border-red-100 p-10">
               <h3 className="text-lg font-black text-red-900 tracking-tight mb-2">Danger Zone</h3>
               <p className="text-sm font-medium text-red-600 mb-8 leading-relaxed max-w-xl">
                  Deleting your account will permanently erase all your data, leads, and automation workflows. This action cannot be undone.
               </p>
               <button className="flex items-center gap-2 px-8 py-4 bg-red-600 text-white rounded-2xl text-xs font-black shadow-lg shadow-red-500/20 hover:bg-red-700 transition-all">
                  <Trash2 className="w-4 h-4" />
                  Deactivate Account
               </button>
            </section>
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
