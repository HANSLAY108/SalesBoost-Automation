"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-primary-gradient rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-primary/40"
        >
          {/* Animated Background Blobs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-black mb-8 tracking-tighter text-white"
            >
              Start Growing Smarter<br className="hidden md:block" /> Today
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-white text-lg md:text-xl mb-12 max-w-2xl mx-auto font-semibold opacity-90"
            >
              Experience the power of AI-driven sales intelligence. Join the 10% of global teams who have already unlocked their potential.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
            >
              <Link 
                href="/signup" 
                className="w-full sm:w-auto bg-white text-primary px-10 py-5 rounded-full font-bold text-lg shadow-xl hover:bg-gray-50 transition-all active:scale-95"
              >
                Create Free Account
              </Link>
              <Link 
                href="#contact" 
                className="w-full sm:w-auto border-2 border-white/30 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/10 transition-all active:scale-95"
              >
                Schedule Call
              </Link>
            </motion.div>
            
            <p className="mt-12 text-[10px] font-bold uppercase tracking-[0.3em] opacity-60">
               NO CREDIT CARD REQUIRED · CANCEL ANYTIME · 14-DAY FREE TRIAL
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
