"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Users,
  CalendarDays,
  Eye,
  Globe2,
  TrendingUp,
  FileText,
  ArrowUpRight,
  BarChart3,
  type LucideIcon,
} from "lucide-react";

import { api } from "@/lib/api";
import type { AnalyticsStats } from "@/lib/types";
import { SectionHeader, Panel, EmptyState } from "./ui";
import VisitorHeatmap from "./VisitorHeatmap";

const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-US").format(value);

function MetricCard({
  label,
  value,
  icon: Icon,
  description,
}: {
  label: string;
  value: number;
  icon: LucideIcon;
  description: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] p-5 transition duration-300 hover:border-[#B4532A]/50">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-gray-400">
            {label}
          </p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-white font-space-grotesk">
            {formatNumber(value)}
          </p>
        </div>

        <div className="rounded-xl border border-[#B4532A]/20 bg-[#B4532A]/10 p-3">
          <Icon className="h-5 w-5 text-[#B4532A]" />
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 border-t border-white/[0.06] pt-3">
        <span className="text-[11px] text-gray-500">{description}</span>
      </div>
    </div>
  );
}

export default function AnalyticsCenter({
  refreshSignal = 0,
}: {
  refreshSignal?: number;
}) {
  const [data, setData] = useState<AnalyticsStats | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    setLoaded(false);

    api.analytics.stats()
      .then((result) => {
        if (active) setData(result);
      })
      .catch(() => {
        if (active) setData(null);
      })
      .finally(() => {
        if (active) setLoaded(true);
      });

    return () => {
      active = false;
    };
  }, [refreshSignal]);

  const chartData = useMemo(() => {
    return data?.by_day ?? [];
  }, [data]);

  const maxDay = Math.max(
    1,
    ...chartData.map((day) => day.count)
  );

  const topPages = useMemo(() => {
    return [...(data?.top_paths ?? [])]
      .sort((a, b) => b.count - a.count);
  }, [data]);

  const maxPage = Math.max(
    1,
    ...topPages.map((page) => page.count)
  );

  return (
    <div className="space-y-7">
      <SectionHeader
        title="Analytics Center"
        subtitle="Understand your audience, monitor traffic, and measure website performance."
      />

      {/* Dashboard Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-[#B4532A]" />
            <h3 className="text-sm font-semibold text-white">
              Performance Overview
            </h3>
          </div>
          <p className="mt-1 text-xs text-gray-500">
            Website traffic and audience insights
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#141414] px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="text-[11px] font-medium text-gray-400">
            Live Analytics
          </span>
        </div>
      </div>

      {loaded && !data ? (
        <EmptyState label="Analytics unavailable. Please try again later." />
      ) : (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              label="Total Visits"
              value={data?.total_visits ?? 0}
              icon={Eye}
              description="All recorded website visits"
            />

            <MetricCard
              label="Unique Visitors"
              value={data?.unique_visitors ?? 0}
              icon={Users}
              description="Distinct recorded visitors"
            />

            <MetricCard
              label="This Week"
              value={data?.this_week ?? 0}
              icon={CalendarDays}
              description="Visits recorded this week"
            />

            <MetricCard
              label="Today's Visits"
              value={data?.today ?? 0}
              icon={TrendingUp}
              description="Visits recorded today"
            />
          </div>

          {/* Main Analytics Grid */}
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">

            {/* Traffic Chart */}
            <Panel className="xl:col-span-2 analytics-panel-solid">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-[#B4532A]" />
                    <h3 className="text-sm font-semibold text-white">
                      Traffic Overview
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    Daily visitor activity over the last 14 days
                  </p>
                </div>

                <span className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[10px] font-medium text-gray-400">
                  LAST 14 DAYS
                </span>
              </div>

              <div className="mt-8">
                {chartData.length > 0 ? (
                  <>
                    <div className="relative h-48">
                      {/* Chart Grid */}
                      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
                        {[0, 1, 2, 3].map((line) => (
                          <div
                            key={line}
                            className="w-full border-t border-dashed border-white/[0.07]"
                          />
                        ))}
                      </div>

                      {/* Bars */}
                      <div className="absolute inset-0 flex items-end gap-2 sm:gap-3">
                        {chartData.map((day, index) => {
                          const height = Math.max(
                            3,
                            (day.count / maxDay) * 100
                          );

                          return (
                            <div
                              key={day.day}
                              className="group relative flex h-full min-w-0 flex-1 flex-col justify-end"
                            >
                              <div className="relative flex h-full items-end">
                                <div
                                  className={`w-full rounded-t-md transition-all duration-300 ${
                                    index === chartData.length - 1
                                      ? "bg-[#B4532A]"
                                      : "bg-[#B4532A]/50 group-hover:bg-[#B4532A]"
                                  }`}
                                  style={{ height: `${height}%` }}
                                  title={`${day.day}: ${day.count} visits`}
                                />

                                {/* Tooltip */}
                                <div className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg border border-[#E6DCC8] bg-[#FFFFFF] px-3 py-2 shadow-xl group-hover:block">
                                  <p className="text-[10px] text-[#625D58]">
                                    {day.day}
                                  </p>
                                  <p className="text-xs font-bold text-[#171717]">
                                    {formatNumber(day.count)} visits
                                  </p>
                                </div>
                              </div>

                              <span className="mt-3 truncate text-center text-[9px] font-mono text-gray-500">
                                {day.day.slice(5)}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-sm bg-[#B4532A]" />
                        <span className="text-[10px] text-gray-400">
                          Daily visits
                        </span>
                      </div>

                      <p className="text-[11px] font-medium text-gray-400">
                        Peak:{" "}
                        <span className="text-white">
                          {formatNumber(maxDay)}
                        </span>
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="flex h-48 items-center justify-center">
                    <p className="text-xs text-gray-500">
                      No traffic data available yet.
                    </p>
                  </div>
                )}
              </div>
            </Panel>

            {/* Geographic Analytics */}
            <div className="min-w-0">
              <div className="mb-3 flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-[#B4532A]" />
                <h3 className="text-sm font-semibold text-white">
                  Audience Geography
                </h3>
              </div>

              <VisitorHeatmap data={data?.by_country ?? []} />
            </div>
          </div>

          {/* Top Pages */}
          <Panel className="analytics-panel-solid">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-[#B4532A]" />
                  <h3 className="text-sm font-semibold text-white">
                    Top Performing Pages
                  </h3>
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  Most visited pages across your website
                </p>
              </div>

              <span className="text-[10px] font-medium text-gray-500">
                {topPages.length} PAGES
              </span>
            </div>

            {topPages.length > 0 ? (
              <div className="mt-2">
                {/* Table Header */}
                <div className="grid grid-cols-12 gap-3 border-b border-white/[0.06] px-3 py-3 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                  <div className="col-span-1">#</div>
                  <div className="col-span-6 sm:col-span-5">Page URL</div>
                  <div className="col-span-3 hidden sm:block">Traffic Share</div>
                  <div className="col-span-5 text-right sm:col-span-3">
                    Visits
                  </div>
                </div>

                <div className="divide-y divide-white/[0.05]">
                  {topPages.map((page, index) => (
                    <div
                      key={page.path}
                      className="grid grid-cols-12 items-center gap-3 rounded-lg px-3 py-4 transition hover:bg-white/[0.025]"
                    >
                      <div className="col-span-1">
                        <span className={`text-xs font-mono ${
                          index === 0
                            ? "font-bold text-[#B4532A]"
                            : "text-gray-500"
                        }`}>
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <div className="col-span-6 min-w-0 sm:col-span-5">
                        <p className="truncate text-xs font-medium text-white">
                          {page.path}
                        </p>
                      </div>

                      <div className="col-span-3 hidden sm:block">
                        <div className="flex items-center gap-3">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.07]">
                            <div
                              className="h-full rounded-full bg-[#B4532A]"
                              style={{
                                width: `${(page.count / maxPage) * 100}%`,
                              }}
                            />
                          </div>
                          <span className="w-8 text-right text-[10px] text-gray-500">
                            {Math.round((page.count / maxPage) * 100)}%
                          </span>
                        </div>
                      </div>

                      <div className="col-span-5 flex items-center justify-end gap-2 sm:col-span-3">
                        <span className="text-xs font-semibold tabular-nums text-white">
                          {formatNumber(page.count)}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-gray-600" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="py-8">
                <p className="text-center text-xs text-gray-500">
                  No page views recorded yet.
                </p>
              </div>
            )}
          </Panel>

          {/* Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-4">
            <p className="text-[10px] text-gray-600">
              Analytics data is provided by your website tracking system.
            </p>
            <div className="flex items-center gap-2 text-[10px] text-gray-500">
              <Activity className="h-3 w-3 text-[#B4532A]" />
              Data refreshes automatically
            </div>
          </div>
        </>
      )}
    </div>
  );
}