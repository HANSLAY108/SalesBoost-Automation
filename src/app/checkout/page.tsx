"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check, CreditCard, Shield, Lock, ArrowLeft, Loader2 } from "lucide-react";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

const plans = {
  starter: {
    name: "Starter",
    price: "49",
    description: "Ideal for freelancers and early-stage startups.",
    features: ["Up to 500 leads", "Basic AI follow-ups", "Email tracking", "Basic reports", "1 user account"],
  },
  pro: {
    name: "Pro",
    price: "149",
    description: "Our most popular plan for growing sales teams and agencies.",
    features: ["Unlimited leads", "Advanced AI actions", "Team collaboration", "Advanced analytics", "5 user accounts", "Priority support"],
  },
  enterprise: {
    name: "Enterprise",
    price: "299",
    description: "Custom solutions for large organizations.",
    features: ["Custom AI training", "Unlimited users", "API & Webhooks", "Dedicated manager", "SLA & Security", "Custom branding"],
  },
};

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const planKey = searchParams.get("plan") as keyof typeof plans;
  const currentPlan = plans[planKey] || plans.pro; // Default to Pro if not found

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    email: "",
    name: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mock payment processing
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass-mockup p-12 text-center"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <Check className="w-10 h-10 text-green-600" strokeWidth={3} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-4">You're All Set!</h2>
          <p className="text-slate-500 mb-8 font-medium">
            Your {currentPlan.name} subscription is now active. We've sent a receipt to your email.
          </p>
          <Link 
            href="/dashboard" 
            className="block w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
          >
            Go to Dashboard
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fcfcfd] py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 font-bold mb-12 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Site
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Form */}
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div>
                <h1 className="text-4xl font-black text-slate-900 mb-4">Complete your subscription</h1>
                <p className="text-slate-500 font-medium tracking-tight">Enter your details to get started with {currentPlan.name}.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Contact Info */}
                <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                  <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm">1</span>
                    Contact Information
                  </h3>
                  <div className="grid gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                      <input 
                        required
                        type="email"
                        name="email"
                        placeholder="you@example.com"
                        className="w-full px-6 py-4 bg-slate-50 border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium"
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                      <input 
                        required
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        className="w-full px-6 py-4 bg-slate-50 border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium"
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Detail */}
                <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <span className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm">2</span>
                      Payment Details
                    </h3>
                    <div className="flex gap-2">
                       <CreditCard className="w-5 h-5 text-slate-400" />
                       <Shield className="w-5 h-5 text-slate-400" />
                    </div>
                  </div>
                  
                  <div className="grid gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Card Number</label>
                      <div className="relative">
                        <input 
                          required
                          type="text"
                          name="cardNumber"
                          placeholder="0000 0000 0000 0000"
                          className="w-full px-6 py-4 bg-slate-50 border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium pr-12"
                          onChange={handleInputChange}
                        />
                        <Lock className="w-4 h-4 text-slate-300 absolute right-6 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1">Expiration</label>
                        <input 
                          required
                          type="text"
                          name="expiry"
                          placeholder="MM/YY"
                          className="w-full px-6 py-4 bg-slate-50 border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium"
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1">CVC</label>
                        <input 
                          required
                          type="text"
                          name="cvc"
                          placeholder="123"
                          className="w-full px-6 py-4 bg-slate-50 border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-medium"
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  disabled={loading}
                  className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black text-xl hover:bg-slate-800 transition-all shadow-2xl flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin text-white" />
                      Processing...
                    </>
                  ) : (
                    <>Pay ${currentPlan.price} and Subscribe</>
                  )}
                </motion.button>
                
                <p className="text-center text-slate-400 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                   <Shield className="w-3 h-3 text-primary" />
                   Secure SSL Encryption
                </p>
              </form>
            </motion.div>
          </div>

          {/* Sidebar / Summary */}
          <div className="lg:col-span-5">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-12"
            >
              <div className="glass-mockup p-10 bg-white border-slate-100 shadow-premium overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl opacity-50" />
                
                <div className="relative">
                  <span className="badge-orange mb-4 inline-block">Order Summary</span>
                  <h2 className="text-3xl font-black text-slate-900 mb-6">{currentPlan.name} Plan</h2>
                  
                  <div className="flex items-baseline gap-1 mb-10 border-b border-slate-100 pb-10">
                    <span className="text-5xl font-extrabold tracking-tighter text-slate-900">${currentPlan.price}</span>
                    <span className="text-lg font-bold text-slate-400">/month</span>
                  </div>

                  <h4 className="text-sm font-black text-slate-900 mb-6 uppercase tracking-[0.15em]">Included in your plan:</h4>
                  <ul className="space-y-4 mb-10">
                    {currentPlan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-4 text-sm font-bold text-slate-600">
                        <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-primary" strokeWidth={4} />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="bg-slate-50 p-6 rounded-2xl space-y-3">
                    <div className="flex justify-between font-bold text-slate-500 text-sm">
                      <span>Subtotal</span>
                      <span>${currentPlan.price}.00</span>
                    </div>
                    <div className="flex justify-between font-bold text-slate-500 text-sm">
                      <span>Tax (0%)</span>
                      <span>$0.00</span>
                    </div>
                    <div className="flex justify-between font-black text-slate-900 pt-3 border-t border-slate-200">
                      <span>Total Due Today</span>
                      <span className="text-xl">${currentPlan.price}.00</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-center gap-12 grayscale opacity-40">
                {/* Credit card brands placeholders or logic */}
                <div className="font-black text-slate-400 italic text-2xl tracking-tighter">VISA</div>
                <div className="font-black text-slate-500 italic text-2xl tracking-tighter">Mastercard</div>
                <div className="font-bold text-slate-600 text-xl flex items-center gap-1">
                   <span className="bg-blue-600 text-white w-6 h-6 rounded flex items-center justify-center font-black italic shadow-sm">P</span>
                   PayPal
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  );
}
