"use client";

import { useEffect, useState } from "react";
import { Search, Bell, ChevronDown, Loader2, Menu } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

interface TopBarProps {
  onMenuClick?: () => void;
}

export default function TopBar({ onMenuClick }: TopBarProps) {
  const { user, loading } = useAuth(false);

  const getInitials = (email: string) => {
    if (!email) return "??";
    return email.substring(0, 2).toUpperCase();
  };

  return (
    <header className="h-16 md:h-20 bg-white border-b border-gray-100 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20">
      {/* Hamburger — mobile only */}
      <button
        onClick={onMenuClick}
        className="md:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors mr-2"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search leads, tasks, or metrics..."
            className="w-full pl-10 md:pl-12 pr-4 py-2 md:py-2.5 bg-slate-50/50 border border-transparent rounded-xl text-sm font-medium focus:bg-white focus:border-gray-200 focus:ring-4 focus:ring-primary/5 transition-all outline-none"
          />
        </div>
      </div>

      {/* User Actions */}
      <div className="flex items-center gap-3 md:gap-6 ml-3">
        <Link
          href="/dashboard/notifications"
          className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </Link>

        <div className="h-6 w-px bg-gray-100" />

        <div className="flex items-center gap-2 md:gap-3 pl-1 cursor-pointer group">
          <div className="text-right hidden sm:block">
            {loading ? (
              <div className="h-4 w-20 bg-slate-100 animate-pulse rounded" />
            ) : (
              <>
                <p className="text-sm font-bold text-slate-900 leading-tight">{user?.email?.split("@")[0] || "User"}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Workspace Admin</p>
              </>
            )}
          </div>
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-slate-100 border-2 border-white shadow-sm flex items-center justify-center text-slate-500 font-bold overflow-hidden relative">
            <div className="bg-primary w-full h-full flex items-center justify-center text-white">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : getInitials(user?.email || "U")}
            </div>
          </div>
          <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors hidden sm:block" />
        </div>
      </div>
    </header>
  );
}
