import React from 'react';

export default function ScoreBar({ label, value, max = 100, color = "#059669" }) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className="mb-2">
      <div className="flex justify-between text-xs mb-1 text-slate-600 font-medium">
        <span>{label}</span>
        <strong style={{ color }} className="font-bold">{value}/{max}</strong>
      </div>
      <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
