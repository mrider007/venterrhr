"use client";

import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useAppSelector } from "@/store/store";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";

export function DepartmentsTab() {
  const { departments, loading } = useAppSelector((state) => state.dashboard);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || (loading && !departments)) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-[350px] bg-gray-light/20 rounded-2xl" />
        <div className="h-[300px] bg-gray-light/20 rounded-2xl" />
      </div>
    );
  }

  const deptList = departments || [];
  const chartData = deptList.map((d) => ({
    name: d.name,
    score: d.averageHappiness ?? 0,
    isSuppressed: d.averageHappiness === null,
    callsCount: d.callsCount,
    duration: d.totalDurationMinutes,
  }));

  const sortedData = [...chartData].sort((a, b) => a.score - b.score);

  return (
    <div className="space-y-6">
      {/* Department Score Chart */}
      <Card className="flex flex-col">
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-extrabold tracking-tight text-foreground">
              Department Happiness Index
            </h3>
            <p className="text-xs text-gray-text">
              Aggregated ratings per department from corporate session feedback
            </p>
          </div>
          <span className="text-xs font-extrabold text-brand-purple">
            {deptList.length} Departments Tracked
          </span>
        </div>

        {deptList.length === 0 ? (
          <div className="h-[200px] flex items-center justify-center text-xs text-gray-text">
            No department data available.
          </div>
        ) : (
          <div className="w-full overflow-x-auto">
            <div className="h-[350px] min-w-[500px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  layout="vertical"
                  margin={{ left: 20, right: 20, top: 10, bottom: 5 }}
                  barSize={18}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-light)" className="opacity-40" horizontal={false} />
                  <XAxis
                    type="number"
                    domain={[0, 10]}
                    tick={{ fill: "var(--gray-text)", fontSize: 11, fontWeight: "600" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    tick={{ fill: "var(--foreground)", fontSize: 11, fontWeight: "700" }}
                    axisLine={false}
                    tickLine={false}
                    width={120}
                  />
                  <Tooltip
                    cursor={{ fill: "var(--purple-pale)", opacity: 0.4, rx: 6 }}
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
                    formatter={(value: any, name: any, item: any) =>
                      item.payload.isSuppressed
                        ? ["Data Suppressed (<5 members)", "Happiness"]
                        : [`${Number(value).toFixed(1)} / 10`, "Happiness Score"]
                    }
                  />
                  <Bar dataKey="score" radius={[0, 4, 4, 0]} name="Score">
                    {chartData.map((entry, index) => {
                      let color = "var(--green)";
                      if (entry.isSuppressed) color = "var(--gray-light)";
                      else if (entry.score < 6.5) color = "var(--red)";
                      else if (entry.score < 7.5) color = "var(--gold)";
                      return <Cell key={`cell-${index}`} fill={color} />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </Card>

      {/* Structured Department Table */}
      <Card className="p-0 overflow-hidden flex flex-col">
        <div className="p-5 border-b border-card-border">
          <h3 className="text-sm font-extrabold tracking-tight text-foreground">
            Detailed Department Analytics
          </h3>
          <p className="text-xs text-gray-text">
            Calls count, duration, and k-anonymity data protection status
          </p>
        </div>

        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-brand-purple-pale/30 border-b border-card-border select-none">
                <th className="px-6 py-4 text-[10px] font-extrabold uppercase tracking-wider text-brand-purple">
                  Department
                </th>
                <th className="px-6 py-4 text-center text-[10px] font-extrabold uppercase tracking-wider text-brand-purple">
                  Happiness Index
                </th>
                <th className="px-6 py-4 text-center text-[10px] font-extrabold uppercase tracking-wider text-brand-purple">
                  Completed Calls
                </th>
                <th className="px-6 py-4 text-center text-[10px] font-extrabold uppercase tracking-wider text-brand-purple">
                  Total Minutes
                </th>
                <th className="px-6 py-4 text-center text-[10px] font-extrabold uppercase tracking-wider text-brand-purple">
                  Privacy Status
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedData.map((item, index) => {
                const isSuppressed = item.isSuppressed;
                const riskLevel = isSuppressed ? "low" : item.score < 6.5 ? "high" : item.score < 7.5 ? "medium" : "low";

                return (
                  <tr
                    key={index}
                    className="border-b border-card-border/50 hover:bg-gray-light/10 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-bold text-foreground">
                      {item.name}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {isSuppressed ? (
                        <span className="text-xs font-bold text-gray-text italic">🔒 Suppressed</span>
                      ) : (
                        <span
                          className="text-sm font-black"
                          style={{
                            color:
                              riskLevel === "high"
                                ? "var(--red)"
                                : riskLevel === "medium"
                                ? "var(--gold)"
                                : "var(--green)",
                          }}
                        >
                          {item.score.toFixed(1)}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                      {item.callsCount}
                    </td>
                    <td className="px-6 py-4 text-center text-sm font-semibold text-gray-text">
                      {item.duration} mins
                    </td>
                    <td className="px-6 py-4 text-center">
                      {isSuppressed ? (
                        <span className="px-2.5 py-1 text-[10px] font-extrabold rounded-md bg-brand-gold/15 text-brand-gold">
                          &lt; 5 members (k-Anonymity)
                        </span>
                      ) : (
                        <Badge level={riskLevel} />
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export default DepartmentsTab;
