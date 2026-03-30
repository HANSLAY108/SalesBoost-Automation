"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { 
  Mail, Lock, Loader2, ArrowRight, User, 
  Building2, Users2, ChevronLeft, Briefcase, 
  ShieldCheck, Eye, EyeOff 
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    businessName: "",
    businessType: "SaaS",
    customerCount: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => {
    if (step === 1) {
      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match");
        return;
      }
      setError(null);
    }
    setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
      options: {
        data: {
          full_name: formData.fullName,
          business_name: formData.businessName,
          business_type: formData.businessType,
          customer_count: formData.customerCount,
        },
      },
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white p-12 rounded-[2.5rem] shadow-2xl shadow-blue-500/5 text-center space-y-8"
        >
          <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-xl shadow-green-500/10">
            <Mail className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Check your email</h2>
          <p className="text-slate-500 font-medium text-lg leading-relaxed">
            We've sent a magic link to <span className="text-slate-900 font-bold">{formData.email}</span>. Click it to verify your account.
          </p>
          <button 
            onClick={() => router.push("/login")}
            className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/20"
          >
            Back to Sign In
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#eff6ff] flex flex-col p-6 lg:p-12 overflow-hidden relative">
      {/* Decorative Top Nav */}
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center mb-12 relative z-10">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">SalesBoost</span>
        </Link>
        <div className="flex items-center gap-4">
           <div className="w-24 h-1.5 bg-gray-200 rounded-full overflow-hidden">
              <motion.div 
                animate={{ width: `${(step / 2) * 100}%` }}
                className="h-full bg-primary" 
              />
           </div>
           <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Step {step} of 2</span>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center relative z-10">
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-lg w-full bg-white p-10 lg:p-14 rounded-[3rem] shadow-2xl shadow-blue-500/10 border border-white"
            >
              <div className="text-center mb-10">
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider mb-4 inline-block">Step 1: Account Setup</span>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Create Your Profile</h2>
                <p className="text-slate-500 font-medium text-sm">Join 10,000+ sales pros boosting their revenue with SalesBoost.</p>
              </div>

              <div className="space-y-6">
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    name="fullName"
                    type="text"
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border border-gray-100 rounded-2xl text-sm font-bold focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none"
                  />
                </div>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    name="email"
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border border-gray-100 rounded-2xl text-sm font-bold focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none"
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-12 pr-12 py-4 bg-slate-50/50 border border-gray-100 rounded-2xl text-sm font-bold focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    name="confirmPassword"
                    type="password"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50/50 border border-gray-100 rounded-2xl text-sm font-bold focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none"
                  />
                </div>

                {error && <p className="text-red-500 text-xs font-bold ml-1">{error}</p>}

                <div className="flex justify-between items-center pt-4">
                   <div className="flex items-center gap-2">
                       <ShieldCheck className="w-4 h-4 text-slate-400" />
                       <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Bank-level security</span>
                   </div>
                   <button 
                    onClick={nextStep}
                    disabled={!formData.fullName || !formData.email || !formData.password}
                    className="flex items-center gap-2 bg-[#f8fafc] hover:bg-slate-100 text-slate-900 border border-gray-100 px-8 py-4 rounded-xl font-bold text-[14px] transition-all disabled:opacity-50"
                   >
                     Next Step <ArrowRight className="w-4 h-4" />
                   </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-lg w-full bg-white p-10 lg:p-14 rounded-[3rem] shadow-2xl shadow-blue-500/10 border border-white"
            >
              <div className="text-center mb-10">
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider mb-4 inline-block">Step 2: Business Details</span>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Business Info</h2>
                <p className="text-slate-500 font-medium text-sm">Help us tailor your experience for your team.</p>
              </div>

              <form onSubmit={handleSignup} className="space-y-6">
                <div className="bg-slate-50/50 p-8 rounded-[2rem] border border-gray-50 space-y-6">
                  <div className="flex items-center gap-3 mb-2">
                     <Building2 className="w-5 h-5 text-primary" />
                     <h4 className="font-black text-slate-900 text-sm tracking-tight">Company Profile</h4>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="relative">
                      <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        name="businessName"
                        type="text"
                        placeholder="Business Name"
                        value={formData.businessName}
                        onChange={handleChange}
                        className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl text-sm font-bold focus:border-primary transition-all outline-none"
                        required
                      />
                    </div>
                    <div className="relative">
                      <ChevronLeft className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 rotate-270" />
                      <select
                        name="businessType"
                        value={formData.businessType}
                        onChange={handleChange}
                        className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl text-sm font-bold focus:border-primary transition-all outline-none appearance-none"
                      >
                        <option value="SaaS">SaaS (Software)</option>
                        <option value="E-commerce">E-commerce</option>
                        <option value="Agencies">Agencies</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div className="relative">
                      <Users2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        name="customerCount"
                        type="number"
                        placeholder="Number of Customers (e.g. 500)"
                        value={formData.customerCount}
                        onChange={handleChange}
                        className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl text-sm font-bold focus:border-primary transition-all outline-none"
                        required
                      />
                    </div>
                  </div>
                </div>

                {error && <p className="text-red-500 text-xs font-bold text-center">{error}</p>}

                <div className="flex gap-4">
                  <button 
                    type="button"
                    onClick={prevStep}
                    className="flex-1 px-8 py-4 rounded-xl font-bold text-[14px] text-slate-500 hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                  >
                    Back
                  </button>
                  <button 
                    type="submit"
                    disabled={loading}
                    className="flex-[2] bg-primary text-white py-4 rounded-xl font-bold text-[14px] flex items-center justify-center gap-2 shadow-xl shadow-primary/20 transition-all active:scale-95 disabled:opacity-70"
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Continue <ArrowRight className="w-5 h-5" /></>}
                  </button>
                </div>
                
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center">Your progress is saved automatically</p>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Branding */}
      <div className="max-w-7xl mx-auto w-full pt-12 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10 border-t border-blue-200/50">
        <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest">© 2026 SalesBoost. All rights reserved.</p>
        <div className="flex gap-8 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
           <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
           <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
           <Link href="#" className="hover:text-primary transition-colors">Support</Link>
        </div>
      </div>
    </div>
  );
}
