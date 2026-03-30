"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  Zap, 
  BarChart3, 
  Settings, 
  LogOut,
  ChevronRight,
  BellRing,
  Sparkles
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Leads", icon: Users, href: "/dashboard/leads" },
  { name: "AI Advisor", icon: Sparkles, href: "/dashboard/advisor" },
  { name: "Automation", icon: Zap, href: "/dashboard/automation" },
  { name: "Analytics", icon: BarChart3, href: "/dashboard/analytics" },
  { name: "Notifications", icon: BellRing, href: "/dashboard/notifications" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col h-screen sticky top-0">
      <div className="p-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
            <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">SalesBoost</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-all group ${
                isActive 
                ? "bg-blue-50 text-primary shadow-sm" 
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-slate-400 group-hover:text-slate-600"}`} />
                {item.name}
              </div>
              {isActive && <div className="w-1 h-6 bg-primary rounded-full" />}
            </Link>
          );
        })}

        <div className="pt-8 pb-4">
           <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Settings</p>
           <Link
              href="/dashboard/settings"
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                pathname === "/dashboard/settings" 
                ? "bg-blue-50 text-primary" 
                : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              <Settings className="w-5 h-5 text-slate-400" />
              Configuration
            </Link>
        </div>
      </nav>

      <div className="p-4 border-t border-gray-50">
        <button 
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
