import React from 'react';

// Clean SVG circular progress ring used in Readiness & Dashboard views
export function CircularGauge({ value = 0, size = 148, strokeWidth = 12, label = 'Readiness' }) {
  const clamped = Math.max(0, Math.min(100, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" role="img" aria-label={`${label}: ${clamped}%`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#F4F0FF"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#6941C6"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="tabular-nums text-3xl font-bold text-[#25233A]">{clamped}%</span>
        <span className="mt-0.5 text-xs font-medium text-[#77758A]">{label}</span>
      </div>
    </div>
  );
}

// Accessible horizontal bar chart for Readiness pillars and Application Analytics
export function HorizontalBarList({ items = [], colorClass = 'bg-[#6941C6]' }) {
  return (
    <div className="space-y-4">
      {items.map((item) => {
        const percent = Math.max(0, Math.min(100, item.percent ?? 0));
        return (
          <div key={item.label}>
            <div className="mb-1.5 flex items-center justify-between gap-2 text-sm">
              <span className="font-medium text-[#25233A]">{item.label}</span>
              <span className="tabular-nums text-xs font-semibold text-[#77758A]">
                {item.valueText ?? `${percent}%`}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F4F0FF]">
              <div
                className={`h-full rounded-full transition-all duration-300 ${item.colorClass || colorClass}`}
                style={{ width: `${percent}%` }}
              />
            </div>
            {item.helper && <p className="mt-1 text-xs text-[#77758A]">{item.helper}</p>}
          </div>
        );
      })}
    </div>
  );
}
