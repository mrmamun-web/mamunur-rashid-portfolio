"use client";

import { motion } from "framer-motion";
import {
  LayoutDashboard,
  FileCode2,
  Briefcase,
  Newspaper,
  Mail,
  CalendarClock,
  LineChart,
  Settings,
  Activity,
  X,
} from "lucide-react";

export type AdminTab =
  | "dashboard"
  | "cms"
  | "experience"
  | "blog"
  | "crm"
  | "meetings"
  | "analytics"
  | "settings";

export interface NavBadges {
  experience?: number;
  blog?: number;
  crm?: number;
  meetings?: number;
}

const ACCENT = "#B4532A";

const NAV: {
  id: AdminTab;
  label: string;
  icon: any;
  badgeKey?: keyof NavBadges;
}[] = [
  { id: "dashboard", label: "Dashboard Core", icon: LayoutDashboard },
  { id: "cms", label: "Portfolio CMS", icon: FileCode2 },
  { id: "experience", label: "Experience Log", icon: Briefcase, badgeKey: "experience" },
  { id: "blog", label: "Blog Studio", icon: Newspaper, badgeKey: "blog" },
  { id: "crm", label: "Messages & Leads", icon: Mail, badgeKey: "crm" },
  { id: "meetings", label: "Meetings Panel", icon: CalendarClock, badgeKey: "meetings" },
  { id: "analytics", label: "Analytics Center", icon: LineChart },
  { id: "settings", label: "Settings", icon: Settings },
];

function DeveloperLogo() {
  return (
    <div className="flex items-center gap-2 select-none shrink-0">
      <svg
        width="34"
        height="34"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="48" height="48" rx="13" fill="#171717" />
        <path
          d="M19 14L10 24L19 34"
          stroke="white"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M29 14L38 24L29 34"
          stroke="white"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27 12L21 36"
          stroke={ACCENT}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex items-baseline whitespace-nowrap font-bold tracking-tight">
        <span className="text-[20px] leading-none text-white">mrmamun</span>
        <span className="text-[20px] leading-none" style={{ color: ACCENT }}>
          .dev
        </span>
      </span>
    </div>
  );
}

function RobotMascot() {
  return (
    <div
      className="shrink-0 flex items-center justify-center"
      role="img"
      aria-label="Animated developer robot waving hello"
    >
      <svg
        viewBox="0 0 76 70"
        width="52"
        height="48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Antenna */}
        <g>
          <path
            d="M32 19V10"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="32" cy="7" r="3.5" fill="#B4532A" />
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="-12 32 19;12 32 19;-12 32 19"
            dur="2s"
            repeatCount="indefinite"
          />
        </g>

        {/* Robot face */}
        <rect
          x="10"
          y="19"
          width="44"
          height="34"
          rx="11"
          fill="#F7F3E7"
          stroke="#171717"
          strokeWidth="2.5"
        />

        {/* Side details */}
        <path
          d="M10 30H5M54 30H59"
          stroke="#B4532A"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Clearly visible blinking eyes */}
        <g fill="#B4532A">
          <rect x="18" y="29" width="9" height="10" rx="4">
            <animate
              attributeName="height"
              values="10;10;1;10;10"
              keyTimes="0;0.44;0.48;0.52;1"
              dur="3.6s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="y"
              values="29;29;33.5;29;29"
              keyTimes="0;0.44;0.48;0.52;1"
              dur="3.6s"
              repeatCount="indefinite"
            />
          </rect>

          <rect x="37" y="29" width="9" height="10" rx="4">
            <animate
              attributeName="height"
              values="10;10;1;10;10"
              keyTimes="0;0.44;0.48;0.52;1"
              dur="3.6s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="y"
              values="29;29;33.5;29;29"
              keyTimes="0;0.44;0.48;0.52;1"
              dur="3.6s"
              repeatCount="indefinite"
            />
          </rect>
        </g>

        {/* Smile */}
        <path
          d="M27 45Q32 49 37 45"
          stroke="#171717"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Body */}
        <path
          d="M21 53V61H43V53"
          stroke="white"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="61" r="2.5" fill="#B4532A" />

        {/* Properly positioned waving arm and hand */}
        <g>
          <path
            d="M53 42C57 39 60 34 62 29"
            stroke="#B4532A"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Fingers */}
          <path
            d="M62 30L60 23M63 29L65 23M60 31L55 26"
            stroke="#B4532A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <animateTransform
            attributeName="transform"
            type="rotate"
            values="0 53 42;-30 53 42;12 53 42;-30 53 42;12 53 42;0 53 42"
            keyTimes="0;0.2;0.4;0.6;0.8;1"
            dur="2s"
            repeatCount="indefinite"
          />
        </g>
      </svg>
    </div>
  );
}
export default function Sidebar({
  active,
  onSelect,
  collapsed,
  onToggle,
  badges,
  mobileOpen = false,
  onMobileClose,
}: {
  active: AdminTab;
  onSelect: (tab: AdminTab) => void;
  collapsed: boolean;
  onToggle: () => void;
  badges: NavBadges;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}) {
  const select = (tab: AdminTab) => {
    onSelect(tab);
    onMobileClose?.();
  };

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onMobileClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          aria-hidden
        />
      )}

      <aside
        className={`fixed lg:relative inset-y-0 left-0 z-50 lg:z-30 shrink-0 w-72 ${
          collapsed ? "lg:w-24" : "lg:w-72"
        } ${mobileOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 bg-[#080a10]/95 lg:bg-[#080a10]/90 backdrop-blur-2xl border-r border-white/10 flex flex-col justify-between p-5 transition-all duration-300 ease-out`}
      >
        <div className="min-h-0 flex flex-col">
          <div className="flex items-center justify-between mb-8 pb-5 border-b border-white/10">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="shrink-0">
                <DeveloperLogo />
              </div>

              <div className={`${collapsed ? "lg:hidden" : ""}`}>
                <RobotMascot />
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">

              <button
                onClick={onMobileClose}
                className="lg:hidden inline-flex p-2 rounded-xl bg-white/5 border border-white/10 hover:border-[#B4532A]/50 text-gray-300 hover:text-[#B4532A] transition"
                title="Close menu"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <nav className="space-y-1.5 overflow-y-auto pr-1 custom-scrollbar">
            {NAV.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;
              const badge = item.badgeKey ? badges[item.badgeKey] : undefined;

              return (
                <button
                  key={item.id}
                  onClick={() => select(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all group relative ${
                    isActive
                      ? "bg-[#B4532A]/15 text-[#B4532A] border border-[#B4532A]/50 shadow-[0_0_20px_rgba(180,83,42,0.2)] font-bold"
                      : "text-gray-300 hover:bg-white/5 hover:text-white border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3.5 truncate">
                    <Icon
                      className={`w-5 h-5 shrink-0 ${
                        isActive
                          ? "text-[#B4532A]"
                          : "text-gray-400 group-hover:text-white"
                      }`}
                    />
                    <span className={`truncate ${collapsed ? "lg:hidden" : ""}`}>
                      {item.label}
                    </span>
                  </div>

                  {badge !== undefined && badge > 0 && (
                    <span
  className={`px-1 text-xs font-mono font-extrabold ${
    collapsed ? "lg:hidden" : ""
  }`}
  style={{ color: isActive ? "#FFFFFF" : "#000000" }}
>
  {badge}
</span>
                  )}

                  {isActive && (
                    <motion.div
                      layoutId="sidebarActivePill"
                      className="absolute left-0 w-1.5 h-7 bg-[#B4532A] rounded-r-full shadow-[0_0_12px_#B4532A]"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div
          className={`pt-4 mt-4 border-t border-white/10 text-[10px] font-mono text-gray-500 ${
            collapsed ? "lg:hidden" : ""
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#B4532A] animate-pulse" />
            SYSTEM ONLINE
          </div>
        </div>
      </aside>
    </>
  );
}






