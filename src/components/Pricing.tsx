"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "49",
    description: "Ideal for freelancers and early-stage startups.",
    features: ["Up to 500 leads", "Basic AI follow-ups", "Email tracking", "Basic reports", "1 user account"],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "149",
    description: "Our most popular plan for growing sales teams and agencies.",
    features: ["Unlimited leads", "Advanced AI actions", "Team collaboration", "Advanced analytics", "5 user accounts", "Priority support"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "299",
    description: "Custom solutions for large organizations.",
    features: ["Custom AI training", "Unlimited users", "API & Webhooks", "Dedicated manager", "SLA & Security", "Custom branding"],
    highlighted: false,
  },
];

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-28 bg-[#fcfcfd]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold text-[11px] uppercase tracking-[0.2em] mb-4 block"
          >
            PRICING
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight"
          >
            Predictable Pricing for Growing Teams
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 text-lg mb-10 font-medium"
          >
            Start free on Starter. Scale your usage & build according to your needs.
          </motion.p>
          
          {/* Toggle matching screenshot exactly */}
          <div className="flex items-center justify-center gap-6 mb-4">
            <span className={`text-sm font-bold ${!isYearly ? 'text-slate-900' : 'text-gray-400'}`}>Monthly</span>
            <div 
              onClick={() => setIsYearly(!isYearly)}
              className="w-[52px] h-[26px] bg-slate-200 rounded-full p-1 cursor-pointer relative transition-colors"
            >
               <motion.div 
                animate={{ x: isYearly ? 26 : 0, backgroundColor: isYearly ? '#6366f1' : '#fff' }}
                className="w-[18px] h-[18px] rounded-full shadow-sm" 
               />
            </div>
            <span className={`text-sm font-bold ${isYearly ? 'text-slate-900' : 'text-gray-400'}`}>Yearly</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div 
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-10 rounded-[2.5rem] flex flex-col border transition-all duration-500 hover:scale-[1.02] ${
                plan.highlighted 
                ? "bg-primary-gradient text-white border-transparent shadow-2xl shadow-primary/30" 
                : "bg-white text-slate-900 border-gray-100 shadow-xl shadow-slate-200/20"
              }`}
            >
              <h3 className="text-3xl font-bold mb-2 tracking-tight">{plan.name}</h3>
              <p className={`text-sm mb-10 font-medium ${plan.highlighted ? "text-white/80" : "text-slate-500"}`}>
                {plan.description}
              </p>
              
              <div className="flex items-baseline gap-1 mb-10">
                <span className="text-5xl font-extrabold tracking-tighter">${plan.price}</span>
                <span className={`text-[15px] font-bold ${plan.highlighted ? "text-white/60" : "text-slate-400"}`}>/month</span>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-[14px] font-bold">
                    <Check className={`w-5 h-5 flex-shrink-0 ${plan.highlighted ? "text-white" : "text-primary"}`} strokeWidth={4} />
                    <span className={plan.highlighted ? "text-white" : "text-slate-600"}>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link 
                href={`/checkout?plan=${plan.name.toLowerCase()}`}
                className={`w-full py-5 rounded-2xl font-black text-[15px] transition-all shadow-xl text-center ${
                  plan.highlighted 
                  ? "bg-white text-primary hover:scale-[1.02] active:scale-95" 
                  : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                Let's Get Started
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
