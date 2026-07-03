"use client";

import { useEffect, useState } from "react";
import { Objection } from "@/types";

interface ObjectionCardProps {
  objection: Objection | null;
}

const TYPE_LABELS: Record<string, string> = {
  price: "PRICE OBJECTION",
  timeline: "TIMELINE OBJECTION",
  trust: "TRUST OBJECTION",
  competition: "COMPETITIVE THREAT",
  need: "VALUE OBJECTION",
};

const TYPE_ICONS: Record<string, string> = {
  price: "💰",
  timeline: "⏱",
  trust: "🔒",
  competition: "⚔",
  need: "❓",
};

export default function ObjectionCard({ objection }: ObjectionCardProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (objection?.detected) {
      setVisible(false);
      const t = setTimeout(() => setVisible(true), 60);
      return () => clearTimeout(t);
    } else {
      setVisible(false);
    }
  }, [objection]);

  if (!objection?.detected) {
    return (
      <div className="border border-[#1A1A1A] rounded-[8px] p-4 bg-[#0A0A0A]">
        <div className="text-[10px] font-mono text-[#333333] tracking-[0.15em] uppercase mb-3">
          Objection Radar
        </div>
        <div className="flex items-center gap-2.5 py-2">
          <div className="w-1.5 h-1.5 rounded-full border border-[#2A2A2A]" />
          <span className="text-[#2A2A2A] text-[11px] font-mono">No objections detected</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`border-l-[3px] border-l-red-500 border border-[#1A1A1A] rounded-[8px] p-4 bg-[#0A0A0A] transition-all duration-300 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
      }`}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-sm">
          {objection.type ? TYPE_ICONS[objection.type] ?? "⚠" : "⚠"}
        </span>
        <span className="text-[10px] font-mono text-red-400 tracking-[0.15em] uppercase">
          {objection.type ? TYPE_LABELS[objection.type] : "OBJECTION DETECTED"}
        </span>
      </div>

      {/* Quote */}
      {objection.quote && (
        <blockquote className="border-l-2 border-[#2A2A2A] pl-3 mb-4">
          <p className="text-gray-300 text-[12px] font-mono italic leading-relaxed">
            &ldquo;{objection.quote}&rdquo;
          </p>
        </blockquote>
      )}

      {/* Divider */}
      <div className="border-t border-[#1A1A1A] mb-3" />

      {/* Rebuttals */}
      {objection.rebuttals.length > 0 && (
        <div>
          <p className="text-[10px] font-mono text-[#404040] tracking-[0.15em] uppercase mb-2.5">
            Suggested Rebuttals
          </p>
          <div className="space-y-3">
            {objection.rebuttals.map((rebuttal, i) => (
              <div key={i} className="flex gap-2.5">
                <span className="text-[#404040] font-mono text-[11px] mt-0.5 shrink-0 w-4">
                  {i + 1}.
                </span>
                <p className="text-gray-200 text-[12px] leading-relaxed">{rebuttal}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
