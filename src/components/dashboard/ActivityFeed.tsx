"use client";

import Link from "next/link";
import { Loader2 } from "lucide-react";

interface Activity {
  id: string | number;
  user: string;
  action: string;
  time: string;
  initials: string;
  color: string;
  status: string;
  statusColor: string;
}

interface ActivityFeedProps {
  activities: Activity[];
  loading?: boolean;
}

export default function ActivityFeed({ activities, loading }: ActivityFeedProps) {
  if (loading) {
    return (
      <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-slate-200/20 h-full flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Loading Activity...</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-slate-200/20 h-full">
      <div className="flex justify-between items-center mb-10">
        <h3 className="text-xl font-black text-slate-900 tracking-tight">Recent Activity</h3>
        <Link href="/dashboard/notifications" className="text-[11px] font-black text-primary uppercase tracking-widest hover:underline">View All</Link>
      </div>

      <div className="space-y-8">
        {activities.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">No recent activity</p>
          </div>
        ) : (
          activities.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className={`w-11 h-11 rounded-full flex items-center justify-center text-xs font-bold border-2 border-white shadow-sm ${activity.color || 'bg-slate-100 text-slate-600'}`}>
                  {activity.initials}
                </div>
                <div>
                  <h4 className="text-[14px] font-black text-slate-900 leading-tight">{activity.user}</h4>
                  <p className="text-[12px] font-medium text-slate-500">{activity.action}</p>
                </div>
              </div>
              
              <div className="text-right flex flex-col items-end gap-2">
                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{activity.time}</span>
                 <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${activity.statusColor || 'bg-slate-50 text-slate-400'}`}>
                    {activity.status}
                 </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
