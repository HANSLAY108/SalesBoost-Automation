"use client";

import { motion } from "framer-motion";
import { MoveRight, TrendingUp, Check } from "lucide-react";
import Link from "next/link";

export default function SplitFeature() {
  return (
    <section className="py-28 bg-[#f8fafc] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-20">
        
        {/* Left: Text */}
        <div className="flex-1">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold text-[11px] uppercase tracking-[0.2em] mb-4 block"
          >
            GROWTH ENGINE
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight tracking-tight"
          >
            Real-time Intelligence for Real Growth
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 text-lg mb-10 max-w-lg font-medium opacity-80"
          >
            See the overall impact of SalesBoost AI within your organization when integrated with automated insights that identify exactly where to engage your prospects.
          </motion.p>
          
          <div className="space-y-6 mb-10">
            {["Understand user intent across all channels", "Trigger automated follow-ups instantly", "Predict conversions with AI insights"].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                <span className="text-slate-700 font-bold text-sm">{feature}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
             <div className="p-6 bg-white border border-gray-100 rounded-2xl shadow-lg shadow-slate-200/40 flex items-start gap-5 max-w-sm">
                <div className="p-3 bg-blue-50 text-blue-500 rounded-xl">
                   <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                   <h4 className="font-bold text-slate-900 text-sm mb-1">29% Conversion Lift</h4>
                   <p className="text-xs text-slate-500 font-medium">Average performance boost for teams actively using SalesBoost.</p>
                </div>
             </div>
          </motion.div>
        </div>

        {/* Right: Mockup Chart */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex-1 w-full"
        >
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-blue-500/5 border border-slate-100 relative">
             <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-2">
                   <div className="w-2.5 h-2.5 bg-blue-500 rounded-full" />
                   <h3 className="text-xs font-bold text-slate-900">Conversion Performance</h3>
                </div>
                <div className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-md text-[10px] font-bold text-slate-400">
                   LAST 7 DAYS
                </div>
             </div>
             
             {/* Chart abstraction */}
             <div className="relative h-64 w-full flex items-end">
                {/* Grid lines */}
                <div className="absolute inset-0 flex flex-col justify-between z-0">
                   {[1,2,3,4,5].map(i => (
                     <div key={i} className="w-full h-px bg-slate-50" />
                   ))}
                </div>
                
                {/* Lines */}
                <div className="absolute inset-0 z-10">
                   {/* Main Blue Line */}
                   <svg className="w-full h-full text-blue-500" preserveAspectRatio="none" viewBox="0 0 100 100" fill="none">
                      <path d="M0 60 Q 20 70, 40 40 T 80 20 L 100 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                      <path d="M0 60 Q 20 70, 40 40 T 80 20 L 100 10 V 100 H 0 Z" fill="currentColor" fillOpacity="0.05" />
                   </svg>
                   {/* Purple Secondary Line */}
                   <svg className="w-full h-full text-purple-400 absolute inset-0 opacity-60" preserveAspectRatio="none" viewBox="0 0 100 100" fill="none">
                      <path d="M0 80 Q 20 90, 40 60 T 80 40 L 100 30" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
                   </svg>
                </div>

                {/* X Axis labels */}
                <div className="absolute -bottom-8 left-0 right-0 flex justify-between text-[10px] font-bold text-slate-400 px-2">
                   <span>Mon</span>
                   <span>Tue</span>
                   <span>Wed</span>
                   <span>Thu</span>
                   <span>Fri</span>
                   <span>Sat</span>
                   <span>Sun</span>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
