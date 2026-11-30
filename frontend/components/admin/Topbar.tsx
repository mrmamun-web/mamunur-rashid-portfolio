"use client";

import { RefreshCw, LogOut, ExternalLink, Menu } from "lucide-react";
import NotificationBell from "./NotificationBell";
import type { AdminTab } from "./Sidebar";

function fmtTime(d: Date): string {
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

export default function Topbar({
  onRefresh,
  onLogout,
  onNavigate,
  onMenuClick,
  notifSignal,
  refreshing,
  live = true,
  lastUpdated = null,
}: {
  onRefresh: () => void;
  onLogout: () => void;
  onNavigate: (tab: AdminTab, entityId?: number) => void;
  onMenuClick?: () => void;
  notifSignal?: number;
  refreshing?: boolean;
  live?: boolean;
  lastUpdated?: Date | null;
}) {
  return (
    <header className="h-16 shrink-0 border-b border-white/10 bg-[#080a10]/80 backdrop-blur-xl flex items-center justify-between px-4 sm:px-6">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        {/* Mobile menu (hamburger) */}
        <button
          onClick={onMenuClick}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:border-[#B4532A]/50 hover:text-[#B4532A] transition shrink-0"
          title="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        {/* Notification center */}
        <NotificationBell onNavigate={onNavigate} refreshSignal={notifSignal} />
        {/* LIVE indicator */}
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest border ${
            live
              ? "bg-[#B4532A]/10 border-[#B4532A]/40 text-[#B4532A]"
              : "bg-white/5 border-white/10 text-gray-500"
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${live ? "bg-[#B4532A] animate-pulse" : "bg-gray-500"}`}
          />
          {live ? "LIVE" : "PAUSED"}
        </span>
        <span className="hidden sm:inline text-[11px] font-mono text-gray-500">
          {lastUpdated ? `updated ${fmtTime(lastUpdated)}` : "syncing…"}
        </span>
      </div>

      <div className="flex items-center gap-2.5">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#B4532A] border border-[#B4532A] text-white text-sm hover:bg-[#963F20] hover:border-[#963F20] transition"
        >
          <ExternalLink className="w-4 h-4" />
          <span className="hidden sm:inline">View Site</span>
        </a>
        <button
          onClick={onRefresh}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#B4532A] border border-[#B4532A] text-white text-sm hover:bg-[#963F20] hover:border-[#963F20] transition"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
          <span className="hidden sm:inline">Refresh</span>
        </button>
        <button
          onClick={onLogout}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-red-600 border border-red-600 text-white text-sm font-bold hover:bg-red-700 hover:border-red-700 transition"
        >
          <LogOut className="w-4 h-4 !text-white" />
          <span className="hidden sm:inline !text-white font-extrabold">Logout</span>
        </button>
      </div>
    </header>
  );
}





