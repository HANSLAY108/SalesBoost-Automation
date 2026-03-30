"use client";

import { motion } from "framer-motion";
import { MousePointer2, Zap, History, Users2 } from "lucide-react";

const features = [
  {
    title: "Automated Lead Capture",
    description: "Capture leads from social media, emails, and your website seamlessly. No data entry required.",
    icon: MousePointer2,
    color: "bg-blue-600",
  },
  {
    title: "AI-Driven Action Items",
    description: "Automatically extract action items from meetings and emails. Get smart suggestions on what to do next.",
    icon: Zap,
    color: "bg-cyan-500",
  },
  {
    title: "Seamless CRM Integration",
    description: "Sync automatically with Salesforce, HubSpot, and others. Keep your entire stack connected.",
    icon: History,
    color: "bg-purple-600",
  },
  {
    title: "Smart Analytics",
    description: "Real-time insights on your performance. Track conversions and identify bottlenecks instantly.",
    icon: Users2,
    color: "bg-indigo-600",
  },
];

export default function Features() {
  return (
    <section id="product" className="py-28 bg-[#fcfcfd]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold text-[11px] uppercase tracking-[0.2em] mb-4 block"
          >
            OUR FEATURES
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            Everything You Need to Scale Your Sales Pipeline
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 text-lg max-w-2xl mx-auto font-medium opacity-80"
          >
            Stop relying on manual tracking. Focus on conversations while our system handles the data engineering behind every growing team.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 bg-white border border-gray-100 rounded-[2rem] hover:shadow-premium transition-all duration-500"
            >
              <div className={`w-14 h-14 ${feature.color} text-white rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-lg`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">{feature.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium opacity-80">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
