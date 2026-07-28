"use client";

import React, { useEffect, useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useAppSelector } from "@/store/store";
import { MetricCard } from "../ui/metric-card";
import { Card } from "../ui/card";

export function EngagementTab() {
  const { overview, engagement, loading } = useAppSelector((state) => state.dashboard);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || (loading && !engagement && !overview)) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-28 bg-gray-light/20 rounded-2xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-[350px] bg-gray-light/20 rounded-2xl" />
          <div className="h-[350px] bg-gray-light/20 rounded-2xl" />
        </div>
      </div>
    );
  }

  const activeMembers = overview?.activeMembers ?? 0;
  const sessionsUsed = overview?.sessionsUsed ?? 0;
  const sessionsLimit = overview?.sessionsLimit ?? 200;

  const timelineData = engagement?.timeline || [
    { date: "Week 1", callsCount: Math.round(sessionsUsed * 0.2) },
    { date: "Week 2", callsCount: Math.round(sessionsUsed * 0.25) },
    { date: "Week 3", callsCount: Math.round(sessionsUsed * 0.3) },
    { date: "Week 4", callsCount: Math.round(sessionsUsed * 0.25) },
  ];

  const hashtagData = engagement?.hashtags || [
    { name: "#Unsaid", count: 42 },
    { name: "#SafeToBe", count: 28 },
    { name: "#Unmute", count: 18 },
  ];

  return (
    <div className="space-y-6">
      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Active Corporate Members" value={activeMembers} icon="👥" />
        <MetricCard
          label="Sessions Consumed"
          value={`${sessionsUsed} / ${sessionsLimit}`}
          subtext="Monthly organization pool utilization"
          icon="🎧"
          trend="up"
          trendValue={`${((sessionsUsed / (sessionsLimit || 1)) * 100).toFixed(0)}%`}
        />
        <MetricCard
          label="Remaining Call Capacity"
          value={Math.max(0, sessionsLimit - sessionsUsed)}
          subtext="Available prepaid sessions"
          icon="✅"
        />
        <MetricCard
          label="Active Campaign Hashtags"
          value={hashtagData.length}
          subtext="Tracked wellness campaigns"
          icon="📈"
        />
      </div>

      {/* Graphs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Session Utilization Trend */}
        <Card className="flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="text-sm font-extrabold tracking-tight text-foreground">
              Engagement Timeline
            </h3>
            <p className="text-xs text-gray-text">
              Calls frequency over time
            </p>
          </div>

          <div className="h-[220px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData} margin={{ left: -20, right: 10, top: 10, bottom: 0 }}>
                <defs>
                  <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--green)" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="var(--green)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-light)" className="opacity-40" vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "var(--gray-text)", fontSize: 11, fontWeight: "600" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "var(--gray-text)", fontSize: 11, fontWeight: "600" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ stroke: "var(--purple)", strokeWidth: 1.5, strokeDasharray: "4 4" }}
                  contentStyle={{
                    backgroundColor: "var(--card-bg)",
                    borderColor: "var(--card-border)",
                    borderRadius: "14px",
                    fontSize: "12px",
                    color: "var(--foreground)",
                    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 8px 10px -6px rgba(0, 0, 0, 0.2)",
                    padding: "10px 14px",
                    border: "1px solid var(--card-border)",
                  }}
                  labelStyle={{ color: "var(--foreground)", fontWeight: 800, marginBottom: "4px" }}
                  itemStyle={{ color: "var(--foreground)", fontWeight: 600 }}
                />
                <Area
                  type="monotone"
                  dataKey="callsCount"
                  stroke="var(--green)"
                  fill="url(#greenGrad)"
                  strokeWidth={3}
                  dot={{ r: 4, strokeWidth: 2, fill: "var(--card-bg)" }}
                  activeDot={{ r: 6 }}
                  name="Calls Count"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Engagement by Campaign Hashtag */}
        <Card className="flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="text-sm font-extrabold tracking-tight text-foreground">
              Campaign Hashtag Performance
            </h3>
            <p className="text-xs text-gray-text">
              Participation in company wellbeing initiatives
            </p>
          </div>

          <div className="space-y-4">
            {hashtagData.map((init, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-brand-purple">{init.name}</span>
                  <span className="font-black text-foreground">{init.count} posts / interactions</span>
                </div>
                <div className="w-full h-2 bg-gray-light/30 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-purple rounded-full transition-all duration-700 ease-out"
                    style={{
                      width: `${Math.min(100, (init.count / 50) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

export default EngagementTab;
