"use client";

import { useState } from "react";
import { MeetingRecap } from "@/types";

interface RecapPanelProps {
  recap: MeetingRecap;
  dealScore: number;
  competitorNames: string[];
  objectionCount: number;
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="text-[10px] font-mono border border-[#222222] text-gray-500 hover:border-[#444444] hover:text-gray-300 transition-all duration-200 px-3 py-1.5 rounded-[4px] tracking-wide"
    >
      {copied ? "Copied ✓" : label}
    </button>
  );
}

export default function RecapPanel({ recap, dealScore, competitorNames, objectionCount }: RecapPanelProps) {
  const { mom, email } = recap;

  const momText = `MINUTES OF MEETING
Date: ${mom.date}

Summary:
${mom.summary}

Key Points:
${mom.keyPoints.map((p, i) => `${i + 1}. ${p}`).join("\n")}

Objections Raised:
${mom.objections.length > 0 ? mom.objections.map((o) => `• ${o}`).join("\n") : "None"}

Action Items:
${mom.actionItems.map((a) => `• ${a}`).join("\n")}

Next Steps:
${mom.nextSteps}`;

  const emailText = `Subject: ${email.subject}\n\n${email.body}`;

  return (
    <div className="space-y-6">
      {/* Deal Summary Banner */}
      <div className="border border-[#1A1A1A] rounded-[8px] p-4 bg-[#0A0A0A]">
        <div className="text-[10px] font-mono text-[#333333] tracking-[0.15em] uppercase mb-3">
          Deal Summary
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col">
            <span className="text-3xl font-bold font-mono text-white">{dealScore}</span>
            <span className="text-[10px] font-mono text-[#333333]">FINAL SCORE</span>
          </div>
          <div className="w-px h-10 bg-[#1A1A1A]" />
          <div className="flex flex-col">
            <span className="text-2xl font-bold font-mono text-white">{objectionCount}</span>
            <span className="text-[10px] font-mono text-[#333333]">OBJECTIONS</span>
          </div>
          {competitorNames.length > 0 && (
            <>
              <div className="w-px h-10 bg-[#1A1A1A]" />
              <div className="flex flex-col">
                <span className="text-sm font-mono text-white leading-tight">
                  {competitorNames.join(", ")}
                </span>
                <span className="text-[10px] font-mono text-[#333333]">COMPETITORS</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Minutes of Meeting */}
      <div className="border border-[#1A1A1A] rounded-[8px] p-5 bg-[#0A0A0A]">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-[10px] font-mono text-[#333333] tracking-[0.15em] uppercase mb-0.5">
              Minutes of Meeting
            </div>
            <div className="text-[11px] font-mono text-[#444444]">{mom.date}</div>
          </div>
          <CopyButton text={momText} label="Copy MOM" />
        </div>

        <div className="border-t border-[#111111] mb-4" />

        {/* Summary */}
        <div className="mb-4">
          <p className="text-[10px] font-mono text-[#404040] tracking-[0.15em] uppercase mb-2">Summary</p>
          <p className="text-gray-300 text-[13px] leading-relaxed">{mom.summary}</p>
        </div>

        {/* Key Points */}
        <div className="mb-4">
          <p className="text-[10px] font-mono text-[#404040] tracking-[0.15em] uppercase mb-2">Key Points</p>
          <div className="space-y-1.5">
            {mom.keyPoints.map((point, i) => (
              <div key={i} className="flex gap-2.5">
                <span className="text-[#444444] font-mono text-[11px] shrink-0 mt-0.5">{i + 1}.</span>
                <p className="text-gray-300 text-[12px] leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Items */}
        <div className="mb-4">
          <p className="text-[10px] font-mono text-[#404040] tracking-[0.15em] uppercase mb-2">Action Items</p>
          <div className="space-y-1.5">
            {mom.actionItems.map((item, i) => (
              <div key={i} className="flex gap-2.5">
                <span className="text-white font-mono text-[11px] shrink-0 mt-0.5">□</span>
                <p className="text-gray-300 text-[12px] leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Next Steps */}
        <div className="border-t border-[#111111] pt-3">
          <p className="text-[10px] font-mono text-[#404040] tracking-[0.15em] uppercase mb-1.5">Next Steps</p>
          <p className="text-white text-[12px] leading-relaxed">{mom.nextSteps}</p>
        </div>
      </div>

      {/* Follow-up Email */}
      <div className="border border-[#1A1A1A] rounded-[8px] p-5 bg-[#0A0A0A]">
        <div className="flex items-center justify-between mb-4">
          <div className="text-[10px] font-mono text-[#333333] tracking-[0.15em] uppercase">
            Follow-up Email
          </div>
          <CopyButton text={emailText} label="Copy Email" />
        </div>

        <div className="border-t border-[#111111] mb-4" />

        {/* Subject */}
        <div className="mb-4">
          <p className="text-[10px] font-mono text-[#404040] tracking-[0.15em] uppercase mb-1.5">Subject</p>
          <p className="text-white text-[13px] font-medium">{email.subject}</p>
        </div>

        {/* Body */}
        <div>
          <p className="text-[10px] font-mono text-[#404040] tracking-[0.15em] uppercase mb-2">Body</p>
          <div className="bg-[#060606] border border-[#111111] rounded-[6px] p-4">
            <pre className="text-gray-300 text-[12px] leading-7 whitespace-pre-wrap font-sans">
              {email.body}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
