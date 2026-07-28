"use client";

import React, { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useAppSelector } from "@/store/store";
import { MetricCard } from "../ui/metric-card";
import { Card } from "../ui/card";

export function OverviewTab() {
  const { overview, concerns, loading } = useAppSelector((state) => state.dashboard);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || (loading && !overview)) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-28 bg-gray-light/20 rounded-2xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 h-[350px] bg-gray-light/20 rounded-2xl" />
          <div className="h-[350px] bg-gray-light/20 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (overview?.isSuppressed) {
    return (
      <div className="p-8 text-center bg-brand-gold/10 border border-brand-gold/20 rounded-2xl text-brand-gold">
        <span className="text-2xl">🔒</span>
        <h3 className="text-base font-bold mt-2">Data Suppressed (k-Anonymity)</h3>
        <p className="text-xs mt-1">
          Metrics are suppressed because your organization or department has fewer than 5 active members to protect identity.
        </p>
      </div>
    );
  }

  const happinessScore = overview?.averageHappiness ?? 0;
  const happinessChange = overview?.averageHappinessChange ?? 0;
  const sessionsUsed = overview?.sessionsUsed ?? 0;
  const sessionsLimit = overview?.sessionsLimit ?? 0;
  const activeMembers = overview?.activeMembers ?? 0;
  const activeMembersChange = overview?.activeMembersChange ?? 0;

  const sentimentData = concerns?.sentiment
    ? [
        { name: "Positive", value: concerns.sentiment.positive, color: "var(--green)" },
        { name: "Neutral", value: concerns.sentiment.neutral, color: "var(--gray-text)" },
        { name: "Seeking Support", value: concerns.sentiment.supportSeeking, color: "var(--gold)" },
        { name: "Distressed", value: concerns.sentiment.distressed, color: "var(--red)" },
      ]
    : [];

  return (
    <div className="space-y-6">
      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Average Happiness"
          value={happinessScore.toFixed(1)}
          subtext="out of 10 • post-call score"
          icon="😊"
          trend={happinessChange >= 0 ? "up" : "down"}
          trendValue={`${happinessChange >= 0 ? "+" : ""}${happinessChange.toFixed(1)}`}
        />
        <MetricCard
          label="Sessions Used"
          value={sessionsUsed}
          subtext={`of ${sessionsLimit} monthly pool limit`}
          icon="🎧"
          trend="up"
          trendValue={`${((sessionsUsed / (sessionsLimit || 1)) * 100).toFixed(0)}%`}
        />
        <MetricCard
          label="Active Members"
          value={activeMembers}
          subtext="corporate workspace users"
          icon="👥"
          trend={activeMembersChange >= 0 ? "up" : "down"}
          trendValue={`${activeMembersChange >= 0 ? "+" : ""}${activeMembersChange}%`}
        />
        <MetricCard
          label="Pool Capacity"
          value={`${sessionsLimit - sessionsUsed} Left`}
          subtext="available remaining calls"
          icon="📊"
          trend="up"
          trendValue="Pool Active"
        />
      </div>

      {/* Overview Analytics Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Department / Overview Insights */}
        <Card className="lg:col-span-2 flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-sm font-extrabold tracking-tight text-foreground">
                Organizational Wellbeing Overview
              </h3>
              <p className="text-xs text-gray-text">
                Live metrics from completed corporate calls and feedback loops
              </p>
            </div>
          </div>
          
          <div className="space-y-4 py-4">
            <div className="p-4 rounded-xl bg-background border border-card-border flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-gray-text uppercase">Monthly Session Usage</span>
                <div className="text-lg font-black text-foreground mt-1">
                  {sessionsUsed} / {sessionsLimit} Calls
                </div>
              </div>
              <div className="w-24 bg-gray-light/30 h-3 rounded-full overflow-hidden">
                <div
                  className="bg-brand-purple h-full rounded-full"
                  style={{ width: `${Math.min(100, (sessionsUsed / (sessionsLimit || 1)) * 100)}%` }}
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-background border border-card-border flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-gray-text uppercase">Active Member Adoption</span>
                <div className="text-lg font-black text-foreground mt-1">
                  {activeMembers} Employees Engaged
                </div>
              </div>
              <span className="text-xs font-bold text-brand-green bg-brand-green/10 px-2.5 py-1 rounded-lg">
                {activeMembersChange >= 0 ? `+${activeMembersChange}% vs last month` : `${activeMembersChange}% vs last month`}
              </span>
            </div>
          </div>
        </Card>

        {/* Sentiment Breakdown */}
        <Card className="flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-extrabold tracking-tight text-foreground mb-1">
              AI Sentiment Analysis
            </h3>
            <p className="text-xs text-gray-text mb-4">
              Categorized employee sentiment from concerns tab
            </p>
          </div>

          {sentimentData.length > 0 ? (
            <>
              <div className="h-[150px] w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sentimentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={70}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {sentimentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => `${value}%`}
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
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-2 mt-4">
                {sentimentData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="font-semibold text-gray-text">{item.name}</span>
                    </div>
                    <span className="font-extrabold text-foreground">{item.value}%</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="h-[200px] flex items-center justify-center text-xs text-gray-text">
              No sentiment data available yet
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

export default OverviewTab;
