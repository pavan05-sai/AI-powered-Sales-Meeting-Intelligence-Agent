"use client";

import { DealScore as DealScoreType } from "@/types";

interface DealScoreProps {
  score: number;
  dealScore: DealScoreType | null;
}

export default function DealScore({ score, dealScore }: DealScoreProps) {
  const direction = dealScore?.direction ?? "stable";
  const reason = dealScore?.reason ?? "Awaiting transcript analysis";

  const getScoreColor = () => {
    if (score >= 70) return "text-green-400";
    if (score >= 40) return "text-white";
    return "text-red-400";
  };

  const getArrow = () => {
    if (direction === "up") return { symbol: "↑", color: "text-green-400" };
    if (direction === "down") return { symbol: "↓", color: "text-red-400" };
    return { symbol: "→", color: "text-gray-500" };
  };

  const arrow = getArrow();

  return (
    <div className="border border-[#1A1A1A] rounded-[8px] p-4 bg-[#0A0A0A]">
      {/* Header */}
      <div className="text-[10px] font-mono text-[#333333] tracking-[0.15em] uppercase mb-4">
        Deal Health Score
      </div>

      {/* Score display */}
      <div className="flex items-baseline gap-3 mb-4">
        <span className={`text-6xl font-bold font-mono transition-all duration-500 ${getScoreColor()}`}>
          {score}
        </span>
        <div className="flex flex-col">
          <span className={`text-2xl font-mono ${arrow.color} transition-all duration-300`}>
            {arrow.symbol}
          </span>
          <span className="text-gray-600 text-xs font-mono">/100</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-[#111111] rounded-full h-1.5 mb-3 overflow-hidden border border-[#1A1A1A]">
        <div
          className="h-1.5 rounded-full transition-all duration-700 ease-out bg-white"
          style={{ width: `${score}%` }}
        />
      </div>

      {/* Score bands */}
      <div className="flex justify-between mb-3">
        <span className="text-[9px] font-mono text-red-400/60">COLD</span>
        <span className="text-[9px] font-mono text-gray-600">WARM</span>
        <span className="text-[9px] font-mono text-green-400/60">HOT</span>
      </div>

      {/* Reason */}
      {reason && (
        <div className="border-t border-[#1A1A1A] pt-3">
          <p className="text-[11px] text-[#444444] leading-relaxed font-mono">{reason}</p>
        </div>
      )}
    </div>
  );
}
