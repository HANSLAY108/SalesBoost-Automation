"use client";

import { MoreVertical, Mail, Phone, Loader2 } from "lucide-react";
import Link from "next/link";

export interface Lead {
  id: string;
  name: string;
  status: string;
  email: string;
  phone: string;
  created_at: string;
  value: number;
}

interface LeadTableProps {
  leads: Lead[];
  loading?: boolean;
}

const getStatusStyles = (status: string) => {
  switch (status.toLowerCase()) {
    case 'new': return 'bg-cyan-50 text-cyan-600';
    case 'in progress': return 'bg-blue-50 text-blue-600';
    case 'won':
    case 'closed': return 'bg-green-50 text-green-600';
    case 'lost':
    case 'on hold': return 'bg-orange-50 text-orange-600';
    default: return 'bg-slate-50 text-slate-500';
  }
};

export default function LeadTable({ leads, loading }: LeadTableProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-slate-200/20 p-20 flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Fetching Leads...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl shadow-slate-200/20 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px] text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-50">
              <th className="px-8 py-6 text-[11px] font-black text-slate-400 uppercase tracking-widest">Lead Name</th>
              <th className="px-8 py-6 text-[11px] font-black text-slate-400 uppercase tracking-widest">Status</th>
              <th className="px-8 py-6 text-[11px] font-black text-slate-400 uppercase tracking-widest">Contact Details</th>
              <th className="px-8 py-6 text-[11px] font-black text-slate-400 uppercase tracking-widest">Created At</th>
              <th className="px-8 py-6 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">Est. Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {leads.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-8 py-20 text-center">
                   <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">No leads found in your database</p>
                </td>
              </tr>
            ) : (
              leads.map((lead) => (
                <tr 
                  key={lead.id} 
                  className="group hover:bg-slate-50/50 transition-all cursor-pointer"
                  onClick={() => window.location.href = `/dashboard/leads/${lead.id}`}
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-11 h-11 rounded-full flex items-center justify-center text-xs font-bold border-2 border-white shadow-sm bg-slate-100 text-slate-600`}>
                        {lead.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="text-[14px] font-black text-slate-900 leading-tight">{lead.name}</h4>
                        <p className="text-[11px] font-bold text-slate-400 tracking-tight">ID: {lead.id.slice(0, 8)}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                     <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${getStatusStyles(lead.status)}`}>
                        {lead.status}
                     </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors">
                        <Mail className="w-3.5 h-3.5" />
                        <span className="text-[12px] font-bold tracking-tight">{lead.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400">
                        <Phone className="w-3.5 h-3.5" />
                        <span className="text-[11px] font-medium">{lead.phone || 'N/A'}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400">
                           <Clock4 className="w-4 h-4" />
                        </div>
                        <span className="text-[13px] font-bold text-slate-600">{new Date(lead.created_at).toLocaleDateString()}</span>
                     </div>
                  </td>
                  <td className="px-8 py-6">
                     <div className="text-right">
                        <p className="text-[15px] font-black text-slate-900 tracking-tight">${lead.value?.toLocaleString() || '0'}</p>
                        <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Contract Value</p>
                     </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      <div className="px-8 py-6 bg-slate-50/30 border-t border-gray-50 flex justify-between items-center">
         <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Showing {leads.length} leads</p>
         <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 border border-gray-100 hover:bg-white disabled:opacity-30" disabled>
               <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-black bg-primary text-white shadow-lg shadow-primary/20">1</button>
            <button className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 border border-gray-100 hover:bg-white" disabled>
               <ChevronRight className="w-4 h-4" />
            </button>
         </div>
      </div>
    </div>
  );
}

function Clock4({ className }: { className?: string }) {
  return <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
}

function ChevronLeft({ className }: { className?: string }) {
    return <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
}

function ChevronRight({ className }: { className?: string }) {
    return <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
}
