import * as React from "react";

interface BadgeProps {
  level: "high" | "medium" | "low" | string;
  label?: string;
}

export function Badge({ level, label }: BadgeProps) {
  const styles = {
    high: {
      bg: "bg-brand-red/10 dark:bg-brand-red/25",
      text: "text-brand-red",
      border: "border-brand-red/20 dark:border-brand-red/40",
      textLabel: "HIGH RISK",
    },
    medium: {
      bg: "bg-brand-gold/10 dark:bg-brand-gold/25",
      text: "text-brand-gold",
      border: "border-brand-gold/20 dark:border-brand-gold/40",
      textLabel: "WATCH",
    },
    low: {
      bg: "bg-brand-green/10 dark:bg-brand-green/25",
      text: "text-brand-green",
      border: "border-brand-green/20 dark:border-brand-green/40",
      textLabel: "HEALTHY",
    },
  };

  const current = styles[level as keyof typeof styles] || {
    bg: "bg-gray-light/10 dark:bg-gray-light/20",
    text: "text-gray-text dark:text-gray-text",
    border: "border-gray-light/20 dark:border-gray-light/35",
    textLabel: label || level.toUpperCase(),
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black tracking-wider border ${current.bg} ${current.text} ${current.border}`}
    >
      {label || current.textLabel}
    </span>
  );
}
export default Badge;
