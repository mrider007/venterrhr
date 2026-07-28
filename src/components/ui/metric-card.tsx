import * as React from "react";
import { Card } from "./card";

interface MetricCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon: React.ReactNode;
  trend?: "up" | "down";
  trendValue?: string;
}

export function MetricCard({
  label,
  value,
  subtext,
  icon,
  trend,
  trendValue,
}: MetricCardProps) {
  return (
    <Card className="flex flex-col justify-between h-full hover:-translate-y-0.5 transition-transform">
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-text/80">
            {label}
          </span>
          <span className="text-xl filter drop-shadow-sm select-none">{icon}</span>
        </div>
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span className="text-3xl font-extrabold tracking-tight text-foreground">
            {value}
          </span>
          {trend && (
            <span
              className={`text-[11px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-0.5 ${
                trend === "up"
                  ? "bg-brand-green/10 text-brand-green"
                  : "bg-brand-red/10 text-brand-red"
              }`}
            >
              {trend === "up" ? "↑" : "↓"} {trendValue}
            </span>
          )}
        </div>
      </div>
      {subtext && (
        <span className="text-xs mt-3 text-gray-text leading-tight block">
          {subtext}
        </span>
      )}
    </Card>
  );
}
export default MetricCard;
