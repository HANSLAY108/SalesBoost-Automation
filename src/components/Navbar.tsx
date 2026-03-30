"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/80 backdrop-blur-md py-3 shadow-sm border-b border-gray-100" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
             <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">SalesBoost</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-10">
          <Link href="#product" className="text-[13px] font-bold uppercase tracking-widest text-slate-500 hover:text-primary transition-colors">Product</Link>
          <Link href="#solutions" className="text-[13px] font-bold uppercase tracking-widest text-slate-500 hover:text-primary transition-colors">Solutions</Link>
          <Link href="#pricing" className="text-[13px] font-bold uppercase tracking-widest text-slate-500 hover:text-primary transition-colors">Pricing</Link>
          <Link href="#resources" className="text-[13px] font-bold uppercase tracking-widest text-slate-500 hover:text-primary transition-colors">Resources</Link>
        </div>

        <div className="flex items-center gap-8">
          <Link href="/login" className="text-[13px] font-bold uppercase tracking-widest text-slate-500 hover:text-primary transition-colors">Log in</Link>
          <Link 
            href="/signup" 
            className="text-[13px] font-bold uppercase tracking-widest bg-primary text-white px-6 py-2.5 rounded-full hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
          >
            Get Started
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
