"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import AuthLayout from "@/components/AuthLayout";
import Link from "next/link";
import { Mail, Lock, Loader2, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <AuthLayout>
      <div className="space-y-1">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Welcome back</h2>
        <p className="text-slate-500 font-medium text-sm">Please enter your details to sign in to your workspace.</p>
      </div>

      {/* Social Logins */}
      <div className="grid grid-cols-2 gap-4 mt-10">
        <button className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-100 rounded-xl hover:bg-slate-50 transition-all font-bold text-xs text-slate-700 shadow-sm">
          <div className="w-4 h-4 bg-red-400 rounded-sm" /> Google
        </button>
        <button className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-100 rounded-xl hover:bg-slate-50 transition-all font-bold text-xs text-slate-700 shadow-sm">
          <div className="w-4 h-4 bg-blue-400 rounded-sm" /> Microsoft
        </button>
      </div>

      <div className="relative flex items-center gap-4 my-10">
        <div className="flex-1 h-px bg-gray-100" />
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">Or continue with</span>
        <div className="flex-1 h-px bg-gray-100" />
      </div>

      <form onSubmit={handleLogin} className="space-y-6">
        {error && (
          <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl text-xs font-bold animate-shake">
            {error}
          </div>
        )}

        <div className="space-y-2">
          <label className="text-[11px] font-bold text-slate-900 uppercase tracking-widest ml-1">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-xl text-sm font-bold placeholder:text-slate-300 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none shadow-sm"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center ml-1">
             <label className="text-[11px] font-bold text-slate-900 uppercase tracking-widest">Password</label>
             <Link href="#" className="text-[11px] font-bold text-primary hover:underline tracking-tight">Forgot password?</Link>
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-xl text-sm font-bold placeholder:text-slate-300 focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all outline-none shadow-sm"
              required
            />
          </div>
        </div>

        <div className="flex items-center gap-3 py-2">
           <input type="checkbox" id="remember" className="w-4 h-4 rounded-md border-gray-200 text-primary focus:ring-primary focus:ring-offset-0" />
           <label htmlFor="remember" className="text-sm font-bold text-slate-500 tracking-tight">Keep me logged in for 30 days</label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#3b82f6] hover:bg-[#2563eb] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-blue-500/20 transition-all active:scale-95 disabled:opacity-70 disabled:active:scale-100"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              Sign in to SalesBoost <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>

      <p className="text-center mt-10 text-sm font-bold text-slate-500 tracking-tight">
        Don't have an account yet? <Link href="/signup" className="text-primary hover:underline">Create a free account</Link>
      </p>
    </AuthLayout>
  );
}
