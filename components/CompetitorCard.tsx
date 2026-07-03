"use client";

import { useEffect, useState } from "react";

interface CompetitorData {
  name: string;
  summary: string;
  weaknesses: string[];
  ourAdvantage: string;
}

interface CompetitorCardProps {
  competitorName: string | null;
  isLoading: boolean;
  data: CompetitorData | null;
}

export default function CompetitorCard({ competitorName, isLoading, data }: CompetitorCardProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (competitorName) {
      setVisible(false);
      const t = setTimeout(() => setVisible(true), 80);
      return () => clearTimeout(t);
    } else {
      setVisible(false);
    }
  }, [competitorName]);

  if (!competitorName) {
    return (
      <div className="border border-[#1A1A1A] rounded-[8px] p-4 bg-[#0A0A0A]">
        <div className="text-[10px] font-mono text-[#333333] tracking-[0.15em] uppercase mb-3">
          Competitor Intel
        </div>
        <div className="flex items-center gap-2.5 py-2">
          <div className="w-1.5 h-1.5 rounded-full border border-[#2A2A2A]" />
          <span className="text-[#2A2A2A] text-[11px] font-mono">No competitor detected</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`border border-[#2A2A2A] rounded-[8px] p-4 bg-[#0A0A0A] transition-all duration-300 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs">🕵</span>
          <span className="text-[10px] font-mono text-gray-500 tracking-[0.15em] uppercase">
            Competitor Intel
          </span>
        </div>
        <span className="text-[10px] font-mono text-white border border-[#333333] px-2 py-0.5 rounded-[4px] tracking-wide">
          {competitorName}
        </span>
      </div>

      {isLoading ? (
        <div className="space-y-2 py-2">
          <div className="h-2 bg-[#1A1A1A] rounded animate-pulse w-3/4" />
          <div className="h-2 bg-[#1A1A1A] rounded animate-pulse w-1/2" />
          <div className="h-2 bg-[#1A1A1A] rounded animate-pulse w-2/3" />
        </div>
      ) : data ? (
        <>
          {/* Summary */}
          <p className="text-[11px] text-[#444444] leading-relaxed mb-3 font-mono">
            {data.summary}
          </p>

          <div className="border-t border-[#1A1A1A] mb-3" />

          {/* Weaknesses */}
          <div className="mb-3">
            <p className="text-[10px] font-mono text-[#404040] tracking-[0.15em] uppercase mb-2">
              Their Weaknesses
            </p>
            <div className="space-y-1.5">
              {data.weaknesses.map((w, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-red-500/60 font-mono text-[11px] shrink-0 mt-0.5">—</span>
                  <p className="text-gray-300 text-[11px] leading-relaxed">{w}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Our advantage */}
          {data.ourAdvantage && (
            <>
              <div className="border-t border-[#1A1A1A] mb-3" />
              <div>
                <p className="text-[10px] font-mono text-[#404040] tracking-[0.15em] uppercase mb-1.5">
                  Your Pitch Right Now
                </p>
                <p className="text-white text-[12px] leading-relaxed">{data.ourAdvantage}</p>
              </div>
            </>
          )}
        </>
      ) : (
        <p className="text-[#333333] text-[11px] font-mono">Fetching intel...</p>
      )}
    </div>
  );
}
