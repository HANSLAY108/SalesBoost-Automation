"use client";

import { motion } from "framer-motion";

const logos = ["Stripe", "PayPal", "Intercom", "Asana", "Discord", "HubSpot"];

export default function LogoBar() {
  return (
    <div className="py-20 bg-white border-b border-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-12">
          Trusted by the world's most innovative teams
        </p>
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
          {logos.map((logo) => (
            <motion.div 
              key={logo}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xl font-bold tracking-tighter text-slate-900"
            >
              {logo}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
