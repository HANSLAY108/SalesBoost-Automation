"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Star, ShieldCheck, BarChart3 } from "lucide-react";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white overflow-hidden">
      {/* Left Column (Marketing) */}
      <div className="flex-1 bg-[#eff6ff] p-12 lg:p-24 flex flex-col justify-between relative overflow-hidden">
        {/* Decorative Blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/40 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200/40 rounded-full blur-[100px] translate-y-1/2 translate-x-1/2" />

        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2 mb-16">
            <div className="w-8 h-8 bg-[#4f46e5] rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">SalesBoost</span>
          </Link>

          <div className="max-w-md">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-200 bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider mb-8">
              NEW: AI-Powered Automations v2.0
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tight">
              Scale your sales engine with <span className="text-primary">intelligence.</span>
            </h1>
            <p className="text-slate-500 text-lg font-medium opacity-80 mb-12 leading-relaxed">
              The all-in-one platform for high-velocity sales teams. Track leads, automate follow-ups, and close deals faster.
            </p>

            <ul className="space-y-6 mb-16">
              <li className="flex items-center gap-4 text-slate-700 font-bold text-sm tracking-tight">
                <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-primary">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                Enterprise-grade security & compliance
              </li>
              <li className="flex items-center gap-4 text-slate-700 font-bold text-sm tracking-tight">
                <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-primary">
                  <BarChart3 className="w-5 h-5" />
                </div>
                Real-time analytics and predictive forecasting
              </li>
            </ul>

            {/* Testimonial Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-[2rem] shadow-2xl shadow-blue-500/10 border border-white"
            >
              <div className="flex gap-1 mb-4">
                 {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" strokeWidth={3} />)}
              </div>
              <p className="text-slate-600 text-[15px] leading-relaxed font-semibold italic opacity-80 mb-6">
                "SalesBoost has completely transformed how our team tracks leads. We've seen a 40% increase in conversion rates in just the first quarter."
              </p>
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500">SJ</div>
                 <div>
                    <h4 className="font-bold text-slate-900 text-sm">Sarah Jenkins</h4>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Director of Sales, CloudScale</p>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="relative z-10 pt-16 mt-auto">
           <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">Trusted by 500+ companies worldwide</p>
           <div className="flex gap-8 opacity-40 grayscale">
              <div className="w-20 h-4 bg-slate-400 rounded" />
              <div className="w-20 h-4 bg-slate-400 rounded" />
              <div className="w-20 h-4 bg-slate-400 rounded" />
           </div>
        </div>
      </div>

      {/* Right Column (Form) */}
      <div className="flex-1 flex flex-col justify-center items-center py-12 px-6 lg:p-24 bg-white">
        <div className="w-full max-w-md">
          {children}
        </div>
        
        {/* Footer for Right Column */}
        <div className="mt-12 flex gap-8 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
           <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
           <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
           <Link href="#" className="hover:text-primary transition-colors">Help Center</Link>
        </div>
      </div>
    </div>
  );
}
