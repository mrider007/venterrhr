import * as React from "react";

interface ScoreGaugeProps {
  score: number;
  label?: string;
  size?: "large" | "small";
}

export function ScoreGauge({ score, label, size = "large" }: ScoreGaugeProps) {
  const radius = size === "large" ? 80 : 40;
  const stroke = size === "large" ? 12 : 8;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 10) * circumference;
  
  // Dynamic color based on score thresholds
  let color = "var(--green)";
  if (score < 6.5) {
    color = "var(--red)";
  } else if (score < 7.5) {
    color = "var(--gold)";
  }

  return (
    <div className="flex flex-col items-center justify-center relative select-none">
      <svg
        width={radius * 2 + stroke * 2}
        height={radius * 2 + stroke * 2}
        className="transform -rotate-90"
      >
        {/* Track circle */}
        <circle
          cx={radius + stroke}
          cy={radius + stroke}
          r={radius}
          fill="none"
          stroke="var(--gray-light)"
          strokeWidth={stroke}
          className="opacity-40 dark:opacity-20"
        />
        {/* Progress circle */}
        <circle
          cx={radius + stroke}
          cy={radius + stroke}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      {/* Inner score label */}
      <div className="absolute flex flex-col items-center justify-center">
        <span
          className={`font-black tracking-tighter ${
            size === "large" ? "text-4xl" : "text-xl"
          }`}
          style={{ color }}
        >
          {score.toFixed(1)}
        </span>
        <span className="text-[10px] uppercase font-bold text-gray-text opacity-70">
          /10
        </span>
      </div>
      {label && (
        <span className="text-xs font-bold text-gray-text mt-3">{label}</span>
      )}
    </div>
  );
}
export default ScoreGauge;
