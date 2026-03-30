"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#020617] pt-28 pb-12 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-20 mb-28">
          
          <div className="col-span-1 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
                <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
              </div>
              <span className="text-xl font-black tracking-tight text-white">SalesBoost</span>
            </Link>
            <p className="text-slate-400 text-[14px] leading-relaxed max-w-xs font-medium mb-8">
              Reclaim your focus and grow your revenue with automated intelligence. The next era of sales is here.
            </p>
            <div className="flex gap-4">
               {[1,2,3].map(i => (
                 <div key={i} className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer">
                    <div className="w-4 h-4 bg-current rounded-sm" />
                 </div>
               ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-black text-white mb-8 text-[12px] uppercase tracking-widest">Company</h4>
            <ul className="space-y-4 text-[13px] text-slate-400 font-bold uppercase tracking-widest">
              <li><Link href="#" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Products</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-white mb-8 text-[12px] uppercase tracking-widest">Resources</h4>
            <ul className="space-y-4 text-[13px] text-slate-400 font-bold uppercase tracking-widest">
              <li><Link href="#" className="hover:text-white transition-colors">Privacy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Affiliate</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Press Kit</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-white mb-8 text-[12px] uppercase tracking-widest">Support</h4>
            <ul className="space-y-4 text-[13px] text-slate-400 font-medium tracking-widest">
              <li className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer"><Mail className="w-4 h-4 text-primary" /> support@salesboost.com</li>
              <li className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer"><Phone className="w-4 h-4 text-primary" /> +1 (555) 000-0000</li>
              <li className="flex items-center gap-3 tracking-normal normal-case font-medium text-slate-400"><MapPin className="w-4 h-4 text-primary" /> 123 Automation Way, CA</li>
            </ul>
          </div>

        </div>
        
        <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[11px] text-slate-500 font-bold uppercase tracking-[0.2em]">
            © 2026 SalesBoost - ALL RIGHTS RESERVED
          </p>
          <div className="flex gap-8 text-[11px] text-slate-500 font-bold uppercase tracking-[0.2em]">
             <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
             <Link href="#" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
