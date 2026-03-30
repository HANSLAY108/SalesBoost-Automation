"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Albert Einstein",
    role: "VP of Sales, TechCorp",
    image: "AE",
    quote: "SalesBoost has completely changed our workflow. We scaled our team without adding headcount using AI.",
  },
  {
    name: "Sarah Chen",
    role: "Director of Revenue",
    image: "SC",
    quote: "The AI recommendations are genuinely accurate. It consistently identifies high-intent leads that we would have missed.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold text-[11px] uppercase tracking-[0.2em] mb-4 block"
          >
            TESTIMONIALS
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight"
          >
            Trusted by Leaders<br/>Shaping the Future
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 text-lg max-w-xl font-medium"
          >
            Join thousands of forwarding teams scaling their revenue with SalesBoost.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
          {reviews.map((review, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-[2rem] border border-gray-100 shadow-xl shadow-slate-200/10 flex flex-col items-start gap-6 hover:shadow-premium transition-all duration-500"
            >
              <div className="flex gap-1">
                 {[...Array(5)].map((_, i) => (
                   <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" strokeWidth={3} />
                 ))}
              </div>
              <p className="text-slate-600 text-[15px] leading-relaxed font-semibold italic opacity-80">
                "{review.quote}"
              </p>
              <div className="flex items-center gap-4 mt-2">
                 <div className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500 border-2 border-white shadow-sm">
                    {review.image}
                 </div>
                 <div>
                    <h4 className="font-bold text-slate-900 text-[14px]">{review.name}</h4>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{review.role}</p>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
