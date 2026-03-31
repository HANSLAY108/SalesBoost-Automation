"use client";

import { LucideIcon, TrendingUp, TrendingDown, MoreVertical } from "lucide-react";

interface StatsCardProps {
  label: string;
  value: string;
  trend: string;
  isUp: boolean;
  icon: LucideIcon;
  color: string;
}

export default function StatsCard({ label, value, trend, isUp, icon: Icon, color }: StatsCardProps) {
  return (
    <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl shadow-slate-200/20 group hover:shadow-2xl hover:shadow-primary/5 transition-all">
      <div className="flex justify-between items-start mb-6">
        <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center text-white shadow-lg`}>
          <Icon className="w-5 h-5" />
        </div>
        <button className="text-slate-300 hover:text-slate-600 transition-colors">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
        <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight mb-4">{value}</h3>
        
        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-1 text-[11px] font-black ${isUp ? "text-green-500" : "text-red-500"}`}>
            {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trend}
          </div>
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">vs last month</span>
        </div>
      </div>
    </div>
  );
}
