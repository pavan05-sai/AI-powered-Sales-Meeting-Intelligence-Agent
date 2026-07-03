"use client";

import { useRef, useEffect } from "react";

interface TranscriptFeedProps {
  value: string;
  onChange: (val: string) => void;
  isAnalyzing: boolean;
}

const DEMO_TRANSCRIPT = `Sales Rep: Thanks for joining today. I wanted to walk you through how DealSense can help your team close more deals.

Customer: Sure, I've been looking at a few tools. We actually spoke with HubSpot last week too.

Sales Rep: Great, happy to show you how we compare. What's most important to your team right now?

Customer: Honestly, the price is a concern. We're a startup and budgets are tight.

Sales Rep: I completely understand. Most of our startup customers actually see ROI within the first 30 days. Can I show you the numbers?

Customer: Maybe. But I'm also worried about how long it takes to set up. We don't have a big IT team.

Sales Rep: Setup takes under an hour. Our onboarding team handles everything. You'd be live before end of week.

Customer: That's actually better than I expected. What does the pricing look like for a team of 10?`;

export default function TranscriptFeed({ value, onChange, isAnalyzing }: TranscriptFeedProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.scrollTop = textareaRef.current.scrollHeight;
    }
  }, [value]);

  const handleLoadDemo = () => {
    onChange(DEMO_TRANSCRIPT);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono text-gray-600 tracking-[0.15em] uppercase">Transcript Feed</span>
          {isAnalyzing && (
            <span className="flex items-center gap-1.5">
              <span className="flex gap-0.5">
                <span className="w-1 h-1 rounded-full bg-white animate-bounce [animation-delay:0ms]" />
                <span className="w-1 h-1 rounded-full bg-white animate-bounce [animation-delay:150ms]" />
                <span className="w-1 h-1 rounded-full bg-white animate-bounce [animation-delay:300ms]" />
              </span>
              <span className="text-[10px] font-mono text-gray-500">Analyzing</span>
            </span>
          )}
        </div>
        <button
          onClick={handleLoadDemo}
          className="text-[10px] font-mono text-gray-600 hover:text-gray-300 transition-colors border border-[#222222] hover:border-[#444444] px-2 py-1 rounded-[4px] tracking-wide"
        >
          Load Demo ↗
        </button>
      </div>

      {/* Textarea */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste transcript here or type what's being said..."
        className="flex-1 bg-[#080808] border border-[#1E1E1E] rounded-[8px] p-4 text-white font-mono text-[13px] resize-none outline-none focus:border-[#3A3A3A] transition-colors placeholder:text-[#2A2A2A] leading-7"
        spellCheck={false}
      />

      {/* Footer */}
      <div className="mt-2 flex justify-between items-center">
        <span className="text-[10px] font-mono text-[#2A2A2A]">
          {value.length > 0
            ? `${value.length} chars · ${value.split("\n").filter((l) => l.trim()).length} lines`
            : "Ready for input"}
        </span>
        {value.length > 0 && (
          <button
            onClick={() => onChange("")}
            className="text-[10px] font-mono text-[#2A2A2A] hover:text-gray-500 transition-colors"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
