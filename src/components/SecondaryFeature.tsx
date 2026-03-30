"use client";

import { motion } from "framer-motion";

export default function SecondaryFeature() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-20">
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1"
        >
          <h2 className="text-4xl font-bold text-slate-900 mb-8 leading-[1.2] tracking-tight">
            Easy collaborative <br /> Financial team
          </h2>
          <p className="text-gray-500 text-[15px] leading-relaxed mb-10 max-w-lg font-medium opacity-70">
            We provide high-quality services to help you build your business with ease. Our goal is to make your work easier and more efficient.
          </p>
          
          <div className="flex items-center gap-3 mb-10">
             <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-100 shadow-sm" />
                ))}
             </div>
             <p className="text-[13px] font-bold text-slate-900 ml-2">12k+ Verified Users</p>
          </div>

          <button className="bg-[#6366f1] text-white px-9 py-3.5 rounded-lg font-bold text-[14px] hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-600/20 active:scale-95">
            Let's Talk
          </button>
        </motion.div>

        {/* Mockup Refinement */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex-1 relative"
        >
          <div className="bg-white rounded-[2rem] p-3 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-blue-50">
             <div className="aspect-[1.4/1] bg-[#f9fafb] rounded-[1.5rem] overflow-hidden flex flex-col border border-gray-100">
                <div className="h-10 border-b border-gray-100 flex items-center px-6 gap-2 bg-white">
                   <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                   <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                   <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 p-8 grid grid-cols-6 gap-6">
                   <div className="col-span-4 h-32 bg-white border border-gray-100 rounded-2xl p-6 flex items-end">
                      <div className="flex items-end gap-2 w-full h-full">
                         {[30, 60, 40, 80, 50, 90, 70].map((h, i) => (
                           <div key={i} className="flex-1 bg-indigo-500 h-full rounded-t-sm" style={{ height: `${h}%` }} />
                         ))}
                      </div>
                   </div>
                   <div className="col-span-2 h-32 bg-indigo-600 rounded-2xl" />
                   <div className="col-span-3 h-20 bg-white border border-gray-100 rounded-2xl" />
                   <div className="col-span-3 h-20 bg-white border border-gray-100 rounded-2xl" />
                </div>
             </div>
          </div>
          {/* Blue Accent behind mockup */}
          <div className="absolute -z-10 -right-20 top-20 w-[400px] h-[300px] bg-[#004aad]/5 rounded-full blur-[100px]" />
        </motion.div>
      </div>
    </section>
  );
}
