"use client";

import React, { useEffect, useState } from "react";
import { useAppSelector } from "@/store/store";
import { Card } from "../ui/card";

export function ConcernsTab() {
  const { concerns, loading } = useAppSelector((state) => state.dashboard);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || (loading && !concerns)) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-[300px] bg-gray-light/20 rounded-2xl" />
        <div className="h-[250px] bg-gray-light/20 rounded-2xl" />
      </div>
    );
  }

  const topConcerns = concerns?.topConcerns || [];
  const sentiment = concerns?.sentiment;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Concerns */}
        <Card className="flex flex-col">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h3 className="text-sm font-extrabold tracking-tight text-foreground">
                Top Employee Pain Points & Concerns
              </h3>
              <p className="text-xs text-gray-text">
                AI sentiment analysis from corporate listening sessions and feedback
              </p>
            </div>
          </div>

          {topConcerns.length === 0 ? (
            <div className="h-[180px] flex items-center justify-center text-xs text-gray-text">
              No top concerns registered yet.
            </div>
          ) : (
            <div className="space-y-4">
              {topConcerns.map((item, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-foreground truncate max-w-[240px]">
                      {item.concern}
                    </span>
                    <span className="font-black text-brand-purple">
                      {item.percentage}%
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-gray-light/30 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand-purple rounded-full transition-all duration-700 ease-out"
                      style={{ width: `${Math.min(100, item.percentage)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Sentiment Distribution Card */}
        <Card className="flex flex-col">
          <div className="mb-6">
            <h3 className="text-sm font-extrabold tracking-tight text-foreground">
              Sentiment Distribution
            </h3>
            <p className="text-xs text-gray-text">
              Proportion of positive, neutral, support-seeking, and distressed interactions
            </p>
          </div>

          {sentiment ? (
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-brand-green/10 border border-brand-green/20">
                <span className="text-xs font-bold text-brand-green uppercase">Positive</span>
                <div className="text-2xl font-black text-brand-green mt-1">{sentiment.positive}%</div>
              </div>
              <div className="p-4 rounded-xl bg-gray-light/20 border border-card-border">
                <span className="text-xs font-bold text-gray-text uppercase">Neutral</span>
                <div className="text-2xl font-black text-foreground mt-1">{sentiment.neutral}%</div>
              </div>
              <div className="p-4 rounded-xl bg-brand-gold/10 border border-brand-gold/20">
                <span className="text-xs font-bold text-brand-gold uppercase">Support Seeking</span>
                <div className="text-2xl font-black text-brand-gold mt-1">{sentiment.supportSeeking}%</div>
              </div>
              <div className="p-4 rounded-xl bg-brand-red/10 border border-brand-red/20">
                <span className="text-xs font-bold text-brand-red uppercase">Distressed</span>
                <div className="text-2xl font-black text-brand-red mt-1">{sentiment.distressed}%</div>
              </div>
            </div>
          ) : (
            <div className="h-[180px] flex items-center justify-center text-xs text-gray-text">
              No sentiment data available.
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

export default ConcernsTab;
