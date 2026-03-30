"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MoveRight, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-40 pb-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
        
        {/* Text Content */}
        <div className="flex-1 text-left">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-200 bg-blue-50 text-primary text-[10px] font-bold uppercase tracking-wider mb-8"
          >
            <span className="w-1 h-1 bg-primary rounded-full" />
            WHAT TO EXPECT FROM SALESBOOST
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold leading-[1.1] mb-8 text-[#020617]"
          >
            Never Lose a <span className="text-primary-gradient">Customer</span> Again
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 text-lg mb-10 max-w-xl leading-relaxed font-medium"
          >
            The search for more leads results in less time for conversions. Reclaim your focus and grow your revenue with automated intelligence.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center gap-6 mb-12"
          >
            <Link 
              href="/signup" 
              className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-xl font-bold shadow-lg shadow-primary/20 transition-all text-center flex items-center justify-center gap-2"
            >
              Get Started Now <MoveRight className="w-4 h-4" />
            </Link>
            <Link 
              href="#how-it-works" 
              className="w-full sm:w-auto flex items-center justify-center gap-2 text-slate-700 font-bold hover:text-primary transition-colors group px-6 py-4"
            >
              See How it Works
            </Link>
          </motion.div>

          {/* Social Proof Badges */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-8 opacity-50 grayscale"
          >
            <div className="flex flex-col items-start gap-1">
               <div className="flex gap-1">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-slate-900 text-slate-900" />)}
               </div>
               <span className="text-[10px] font-bold uppercase tracking-widest mt-1">G2 Reviews</span>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div className="flex flex-col items-start gap-1">
               <div className="flex gap-1 font-bold text-slate-900 text-sm">
                  Capterra
               </div>
               <span className="text-[10px] font-bold uppercase tracking-widest mt-1">Highest Rated</span>
            </div>
          </motion.div>
        </div>

        {/* Mockup Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 relative"
        >
          <div className="relative z-10 p-4 bg-white rounded-[2.5rem] shadow-2xl border border-gray-100">
            <div className="bg-[#f8fafc] rounded-[2rem] aspect-[1.2/1] overflow-hidden flex flex-col p-8">
               <div className="flex justify-between items-center mb-8">
                  <div className="flex flex-col gap-1">
                     <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Conversions</span>
                     <span className="text-2xl font-bold text-slate-900">2,543 <span className="text-sm text-green-500 font-semibold ml-1">+12.5%</span></span>
                  </div>
                  <div className="w-24 h-10 bg-white rounded-lg border border-gray-100 shadow-sm flex items-center justify-center gap-2 text-[10px] font-bold text-slate-400">
                     LAST 30 DAYS
                  </div>
               </div>
               
               {/* Main Chart Mockup */}
               <div className="flex-1 relative mt-4">
                  <svg className="w-full h-full text-primary" viewBox="0 0 400 200" fill="none">
                     <path d="M0 180C50 160 100 120 150 130C200 140 250 80 300 60C350 40 400 20 400 20" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                     <path d="M0 180C50 160 100 120 150 130C200 140 250 80 300 60C350 40 400 20 400 20V200H0V180Z" fill="url(#gradient)" fillOpacity="0.1" />
                     <defs>
                        <linearGradient id="gradient" x1="200" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                           <stop stopColor="currentColor" />
                           <stop offset="1" stopColor="white" stopOpacity="0" />
                        </linearGradient>
                     </defs>
                  </svg>
                  {/* Floating Indicator */}
                  <div className="absolute top-[20%] right-[10%] bg-white p-4 rounded-xl shadow-xl border border-gray-100 animate-bounce duration-[3000ms]">
                     <div className="flex items-center gap-2 mb-1">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <span className="text-[10px] font-bold text-slate-400">ENGAGEMENT</span>
                     </div>
                     <span className="text-sm font-bold text-slate-900">24% Increase</span>
                  </div>
               </div>
            </div>
          </div>
          
          {/* Decorative accents */}
          <div className="absolute -z-10 -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
          <div className="absolute -z-10 -bottom-10 -left-10 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />
        </motion.div>
      </div>
    </section>
  );
}
