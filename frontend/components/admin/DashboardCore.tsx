
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Eye,
  TrendingUp,
  Mail,
  CalendarClock,
  FolderKanban,
  Layers,
  Users,
  Activity,
  Globe2,
  Cpu,
  Radio,
  Server,
  Database,
  ArrowDown,
  Network,
  Workflow,
} from "lucide-react";

import { api } from "@/lib/api";
import type { AnalyticsStats, ContactStats } from "@/lib/types";
import AnimatedNumber from "./AnimatedNumber";
import VisitorHeatmap from "./VisitorHeatmap";

interface Counts {
  projects: number;
  services?: number;
  meetings: number;
}

const BG = "#F7F3E7";
const ACCENT = "#B4532A";
const TEXT = "#29251F";
const MUTED = "#8C8170";
const BORDER = "#D9CEBA";

function Readout({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-[9px] font-mono uppercase tracking-widest" style={{ color: MUTED }}>
        {label}
      </span>
      <span className="text-sm font-mono font-semibold" style={{ color: ACCENT }}>
        {value}
      </span>
    </div>
  );
}

function HudCard({
  icon: Icon,
  label,
  value,
  sub,
  index,
}: {
  icon: any;
  label: string;
  value: number;
  sub?: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="relative rounded-xl p-5 overflow-hidden group"
      style={{ backgroundColor: BG, border: `1px solid ${BORDER}` }}
    >
      <div
        className="absolute left-0 top-0 h-full w-[2px]"
        style={{ backgroundColor: ACCENT }}
      />

      <div className="flex items-center justify-between mb-5">
        <div className="p-2 rounded-lg" style={{ color: ACCENT, border: `1px solid ${BORDER}` }}>
          <Icon size={19} />
        </div>
        <span className="text-[10px] font-mono" style={{ color: MUTED }}>
          NODE_{String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="text-4xl font-bold font-space-grotesk tabular-nums" style={{ color: TEXT }}>
        <AnimatedNumber value={value} />
      </div>

      <div className="text-[10px] font-mono uppercase tracking-widest mt-2" style={{ color: ACCENT }}>
        {label}
      </div>

      {sub && (
        <div className="text-[11px] font-mono mt-1" style={{ color: MUTED }}>
          {sub}
        </div>
      )}
    </motion.div>
  );
}

function ArchitectureNode({
  icon: Icon,
  number,
  title,
  description,
  status = "ACTIVE",
}: {
  icon: any;
  number: string;
  title: string;
  description: string;
  status?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative rounded-xl p-4 flex items-center gap-3"
      style={{ backgroundColor: BG, border: `1px solid ${BORDER}` }}
    >
      <div
        className="w-11 h-11 shrink-0 rounded-lg flex items-center justify-center"
        style={{ border: `1px solid ${BORDER}`, color: ACCENT }}
      >
        <Icon size={21} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="text-[9px] font-mono tracking-widest" style={{ color: MUTED }}>
          {number} / SYSTEM NODE
        </div>
        <div className="text-sm font-bold font-space-grotesk" style={{ color: TEXT }}>
          {title}
        </div>
        <div className="text-[10px] font-mono" style={{ color: MUTED }}>
          {description}
        </div>
      </div>

      <div className="text-right shrink-0">
        <div
          className="w-2 h-2 rounded-full ml-auto mb-1 animate-pulse"
          style={{ backgroundColor: ACCENT }}
        />
        <span className="text-[8px] font-mono" style={{ color: ACCENT }}>
          {status}
        </span>
      </div>
    </motion.div>
  );
}

function DataConnector() {
  return (
    <div className="flex flex-col items-center justify-center h-10 relative">
      <div className="w-px h-full" style={{ backgroundColor: BORDER }} />
      <motion.div
        className="absolute w-2 h-2 rounded-full"
        style={{ backgroundColor: ACCENT }}
        animate={{ y: [-12, 12], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
      />
      <div
        className="absolute bottom-0"
        style={{ color: ACCENT }}
      >
        <ArrowDown size={13} />
      </div>
    </div>
  );
}

function StatusCell({
  icon: Icon,
  label,
  value,
  hint,
  ok = false,
}: {
  icon: any;
  label: string;
  value: string;
  hint: string;
  ok?: boolean;
}) {
  return (
    <div className="rounded-xl p-4" style={{ backgroundColor: BG, border: `1px solid ${BORDER}` }}>
      <div className="flex items-center gap-2 mb-3">
        <Icon size={15} style={{ color: ACCENT }} />
        <span className="text-[9px] font-mono uppercase tracking-widest" style={{ color: MUTED }}>
          {label}
        </span>
        {ok && (
          <span className="ml-auto w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: ACCENT }} />
        )}
      </div>

      <div className="text-xl font-bold font-space-grotesk tabular-nums" style={{ color: TEXT }}>
        {value}
      </div>

      <div className="text-[10px] font-mono mt-1" style={{ color: MUTED }}>
        {hint}
      </div>
    </div>
  );
}

export default function DashboardCore({
  counts,
  refreshSignal = 0,
}: {
  counts: Counts;
  refreshSignal?: number;
}) {
  const [analytics, setAnalytics] = useState<AnalyticsStats | null>(null);
  const [contact, setContact] = useState<ContactStats | null>(null);

  useEffect(() => {
    api.analytics.stats().then(setAnalytics).catch(() => setAnalytics(null));
    api.contact.stats().then(setContact).catch(() => setContact(null));
  }, [refreshSignal]);

  const byDay = analytics?.by_day ?? [];
  const peak = byDay.reduce((m, d) => Math.max(m, d.count), 0);
  const avg = byDay.length
    ? Math.round(byDay.reduce((s, d) => s + d.count, 0) / byDay.length)
    : 0;

  const total = analytics?.total_visits ?? 0;
  const unique = analytics?.unique_visitors ?? 0;
  const uniqueRatio = total > 0 ? Math.round((unique / total) * 100) : 0;
  const countries = analytics?.by_country?.length ?? 0;

  return (
    <main
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundColor: BG, color: TEXT }}
    >
<div className="relative z-10 space-y-6">
        {/* HEADER */}
        <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5"
          style={{ borderBottom: `1px solid ${BORDER}` }}
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Network size={13} style={{ color: ACCENT }} />
              <span className="text-[9px] font-mono tracking-[0.25em]" style={{ color: ACCENT }}>
                MRP / ENGINEERING CONTROL SYSTEM
              </span>
            </div>

            <h1 className="text-3xl font-bold font-space-grotesk tracking-tight" style={{ color: TEXT }}>
              Dashboard Core
            </h1>

            <p className="text-xs font-mono mt-2" style={{ color: MUTED }}>
              Live telemetry / system monitoring / visitor intelligence
            </p>
          </div>

          <div className="flex items-center gap-5 rounded-xl p-3"
            style={{ border: `1px solid ${BORDER}` }}
          >
            <Readout label="Signal" value="ONLINE" />
            <Readout label="Geo Nodes" value={`${countries} GEO`} />
            <Readout label="Peak / Day" value={String(peak)} />
          </div>
        </header>

        {/* METRICS */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <Activity size={14} style={{ color: ACCENT }} />
            <span className="text-[10px] font-mono tracking-widest" style={{ color: MUTED }}>
              01 / LIVE SYSTEM METRICS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <HudCard icon={Eye} label="Total Visits" value={total} sub={`${unique} unique visitors`} index={0} />
            <HudCard icon={TrendingUp} label="This Week" value={analytics?.this_week ?? 0} sub={`${analytics?.today ?? 0} today`} index={1} />
            <HudCard icon={Mail} label="Unread Leads" value={contact?.unread ?? 0} sub={`${contact?.total ?? 0} total leads`} index={2} />
            <HudCard icon={CalendarClock} label="Meetings" value={counts.meetings} sub="Google Calendar" index={3} />
          </div>
        </section>

        {/* ENGINEERING DIAGRAM */}
        <section className="rounded-2xl p-5 sm:p-6"
          style={{ border: `1px solid ${BORDER}`, backgroundColor: BG }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <Workflow size={16} style={{ color: ACCENT }} />
                <h2 className="text-sm font-bold font-space-grotesk" style={{ color: TEXT }}>
                  Live System Architecture
                </h2>
              </div>
              <p className="text-[9px] font-mono mt-1" style={{ color: MUTED }}>
                DATA FLOW / PROCESSING PIPELINE / OUTPUT NODES
              </p>
            </div>

            <span className="text-[9px] font-mono tracking-widest" style={{ color: ACCENT }}>
              ? SYSTEM OPERATIONAL
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
            <div className="space-y-2">
              <div className="text-[9px] font-mono mb-2 tracking-widest" style={{ color: MUTED }}>
                INPUT LAYER
              </div>
              <ArchitectureNode icon={Globe2} number="01" title="WEB TRAFFIC" description="Incoming visitor requests" />
              <ArchitectureNode icon={Users} number="02" title="USER INTERACTION" description="Visitor and contact events" />
            </div>

            <div className="flex flex-col items-center justify-center h-full min-h-[150px]">
              <div className="hidden lg:flex items-center w-full gap-2">
                <div className="h-px flex-1" style={{ backgroundColor: BORDER }} />
                <motion.div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: ACCENT }}
                  animate={{ scale: [1, 1.6, 1], opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <div className="h-px flex-1" style={{ backgroundColor: BORDER }} />
              </div>

              <div className="rounded-xl p-5 w-full text-center my-3"
                style={{ border: `1px solid ${ACCENT}`, backgroundColor: BG }}
              >
                <Cpu size={27} className="mx-auto mb-2" style={{ color: ACCENT }} />
                <div className="text-xs font-bold font-space-grotesk" style={{ color: TEXT }}>
                  APPLICATION CORE
                </div>
                <div className="text-[9px] font-mono mt-1" style={{ color: MUTED }}>
                  PROCESSING ENGINE
                </div>
                <div className="mt-3 flex justify-center gap-1">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.span
                      key={i}
                      className="w-1 h-3 rounded-full"
                      style={{ backgroundColor: ACCENT }}
                      animate={{ opacity: [0.25, 1, 0.25], scaleY: [0.6, 1, 0.6] }}
                      transition={{ duration: 1, delay: i * 0.15, repeat: Infinity }}
                    />
                  ))}
                </div>
              </div>

              <div className="hidden lg:flex items-center w-full gap-2">
                <div className="h-px flex-1" style={{ backgroundColor: BORDER }} />
                <motion.div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: ACCENT }}
                  animate={{ scale: [1, 1.6, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <div className="h-px flex-1" style={{ backgroundColor: BORDER }} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[9px] font-mono mb-2 tracking-widest" style={{ color: MUTED }}>
                OUTPUT LAYER
              </div>
              <ArchitectureNode icon={Database} number="03" title="ANALYTICS ENGINE" description="Visitor data aggregation" />
              <ArchitectureNode icon={Radio} number="04" title="LEAD MANAGEMENT" description="Contact and meeting signals" />
            </div>
          </div>
        </section>
{/* SYSTEM STATUS */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <Server size={14} style={{ color: ACCENT }} />
            <span className="text-[10px] font-mono tracking-widest" style={{ color: MUTED }}>
              03 / SYSTEM STATUS REGISTER
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3">
            <StatusCell icon={Radio} label="API" value="ONLINE" hint="Backend reachable" ok />
            <StatusCell icon={Cpu} label="Unique Ratio" value={`${uniqueRatio}%`} hint={`${unique} / ${total}`} ok />
            <StatusCell icon={FolderKanban} label="Projects" value={String(counts.projects)} hint="Published" />
            <StatusCell icon={Layers} label="Services" value={String(counts.services ?? 0)} hint="Live cards" />
            <StatusCell icon={Users} label="Pipeline" value={String(contact ? contact.contacted + contact.meeting : 0)} hint={`${contact?.new ?? 0} new � ${contact?.closed ?? 0} closed`} />
          </div>
        </section>

        {/* FOOTER */}
        <footer className="flex flex-wrap items-center justify-between gap-2 pt-4 pb-3"
          style={{ borderTop: `1px solid ${BORDER}` }}
        >
          <span className="text-[9px] font-mono tracking-widest" style={{ color: MUTED }}>
            MRP ENGINEERING INTERFACE / V1.0
          </span>
          <span className="text-[9px] font-mono" style={{ color: ACCENT }}>
            ALL SYSTEMS NOMINAL
          </span>
        </footer>
      </div>
    </main>
  );
}

