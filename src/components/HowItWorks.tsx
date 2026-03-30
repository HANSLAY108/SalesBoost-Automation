"use client";

import { motion } from "framer-motion";
import { Link2, Bot, Rocket } from "lucide-react";

const steps = [
  {
    title: "Connect Your Sources",
    description: "Link your emails, social accounts, and CRM. We'll automatically pull in your contacts and histories in one click.",
    icon: Link2,
  },
  {
    title: "AI Learns Your Data",
    description: "Our engine analyzes your past interactions to learn what works and where the bottlenecks are in your sales motion.",
    icon: Bot,
  },
  {
    title: "Launch and Scale",
    description: "Start predicting conversions and closing deals faster with automated follow-ups and smart insights.",
    icon: Rocket,
  },
];

export default function HowItWorks() {
  return (
    <section id="solutions" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24 cursor-default">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            Simple to Start, Impossible to Outgrow
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 text-lg max-w-2xl mx-auto font-medium opacity-80"
          >
            Go from zero to ROI in under 10 minutes with our seamless integrations and zero-setup intelligence engine.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[2.5rem] left-[15%] right-[15%] h-[2px] bg-slate-100 -z-10" />
          
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center relative z-10"
            >
              <div className="w-20 h-20 rounded-full bg-white border border-slate-100 shadow-xl shadow-slate-200/40 flex items-center justify-center mb-8">
                <div className="w-14 h-14 rounded-full bg-blue-50 text-primary flex items-center justify-center relative">
                   <step.icon className="w-6 h-6" />
                   {/* Step Number Badge */}
                   <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-[10px] font-bold shadow-sm border-2 border-white">
                     {index + 1}
                   </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{step.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium px-4 opacity-80">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
