"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import RecapPanel from "@/components/RecapPanel";
import { MeetingRecap, Objection } from "@/types";

interface RecapData {
  transcript: string;
  dealScore: number;
  allObjections: Objection[];
  competitors: string[];
}

export default function RecapPage() {
  const router = useRouter();
  const [recap, setRecap] = useState<MeetingRecap | null>(null);
  const [recapData, setRecapData] = useState<RecapData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem("dealsense_recap_data");
    if (!raw) {
      setError("No session data found. Start a meeting first.");
      setIsLoading(false);
      return;
    }

    const data: RecapData = JSON.parse(raw);
    setRecapData(data);

    const generate = async () => {
      try {
        const res = await fetch("/api/recap", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fullTranscript: data.transcript,
            dealScore: data.dealScore,
            objections: data.allObjections,
            competitors: data.competitors,
          }),
        });
        if (!res.ok) throw new Error("Recap generation failed");
        const result: MeetingRecap = await res.json();
        setRecap(result);
      } catch (err) {
        setError("Failed to generate recap. Please try again.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    generate();
  }, []);

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <main className="max-w-3xl mx-auto px-6 pt-24 pb-16">
        {/* Page header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] font-mono text-[#333333] tracking-[0.15em] uppercase">
              Post-Meeting Report
            </span>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Meeting Recap</h1>
          <p className="text-gray-600 text-sm mt-1">
            AI-generated summary, minutes, and follow-up email
          </p>
        </div>

        <div className="border-t border-[#111111] mb-8" />

        {/* Loading state */}
        {isLoading && (
          <div className="space-y-6">
            <div className="border border-[#1A1A1A] rounded-[8px] p-6 bg-[#0A0A0A]">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:0ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:150ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:300ms]" />
                </span>
                <span className="text-[11px] font-mono text-gray-500">Generating recap...</span>
              </div>
              <div className="space-y-3">
                <div className="h-3 bg-[#111111] rounded animate-pulse w-full" />
                <div className="h-3 bg-[#111111] rounded animate-pulse w-4/5" />
                <div className="h-3 bg-[#111111] rounded animate-pulse w-3/4" />
                <div className="h-3 bg-[#111111] rounded animate-pulse w-full" />
                <div className="h-3 bg-[#111111] rounded animate-pulse w-2/3" />
              </div>
            </div>
            <div className="border border-[#1A1A1A] rounded-[8px] p-6 bg-[#0A0A0A]">
              <div className="space-y-3">
                <div className="h-3 bg-[#111111] rounded animate-pulse w-1/2" />
                <div className="h-3 bg-[#111111] rounded animate-pulse w-full" />
                <div className="h-3 bg-[#111111] rounded animate-pulse w-5/6" />
              </div>
            </div>
          </div>
        )}

        {/* Error state */}
        {error && !isLoading && (
          <div className="border border-[#222222] rounded-[8px] p-6 bg-[#0A0A0A] text-center">
            <p className="text-gray-500 text-sm mb-4">{error}</p>
            <button
              onClick={() => router.push("/session")}
              className="px-6 py-2.5 bg-white text-black text-sm font-medium rounded-[6px] hover:bg-gray-200 transition-colors"
            >
              Start a Session
            </button>
          </div>
        )}

        {/* Recap content */}
        {recap && recapData && !isLoading && (
          <RecapPanel
            recap={recap}
            dealScore={recapData.dealScore}
            competitorNames={recapData.competitors}
            objectionCount={recapData.allObjections.length}
          />
        )}
      </main>
    </div>
  );
}
