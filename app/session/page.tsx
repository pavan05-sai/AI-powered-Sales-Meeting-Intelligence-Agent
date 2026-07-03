"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import TranscriptFeed from "@/components/TranscriptFeed";
import ObjectionCard from "@/components/ObjectionCard";
import DealScore from "@/components/DealScore";
import CompetitorCard from "@/components/CompetitorCard";
import { AnalysisResult, Objection } from "@/types";

interface CompetitorData {
  name: string;
  summary: string;
  weaknesses: string[];
  ourAdvantage: string;
}

export default function SessionPage() {
  const router = useRouter();
  const [transcript, setTranscript] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [dealScore, setDealScore] = useState(50);
  const [currentObjection, setCurrentObjection] = useState<Objection | null>(null);
  const [allObjections, setAllObjections] = useState<Objection[]>([]);
  const [competitorName, setCompetitorName] = useState<string | null>(null);
  const [competitorData, setCompetitorData] = useState<CompetitorData | null>(null);
  const [isLoadingCompetitor, setIsLoadingCompetitor] = useState(false);
  const [isEndingMeeting, setIsEndingMeeting] = useState(false);
  const [lastAnalyzed, setLastAnalyzed] = useState("");
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const analyzeTranscript = useCallback(
    async (text: string) => {
      if (!text.trim() || text === lastAnalyzed) return;
      setIsAnalyzing(true);
      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ transcript: text }),
        });
        if (!res.ok) throw new Error("Analysis failed");
        const data: AnalysisResult = await res.json();
        setAnalysisResult(data);
        setDealScore(data.dealScore.score);
        setCurrentObjection(data.objection.detected ? data.objection : null);
        if (data.objection.detected) {
          setAllObjections((prev) => [...prev, data.objection]);
        }

        // Competitor detection
        if (data.competitor.detected && data.competitor.name) {
          const newName = data.competitor.name;
          if (newName !== competitorName) {
            setCompetitorName(newName);
            setCompetitorData(null);
            setIsLoadingCompetitor(true);
            try {
              const cRes = await fetch("/api/competitor", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ competitorName: newName }),
              });
              if (cRes.ok) {
                const cData = await cRes.json();
                setCompetitorData(cData);
              }
            } catch {
              // Competitor fetch failed silently
            } finally {
              setIsLoadingCompetitor(false);
            }
          }
        }

        setLastAnalyzed(text);
      } catch (err) {
        console.error("Analysis error:", err);
      } finally {
        setIsAnalyzing(false);
      }
    },
    [lastAnalyzed, competitorName]
  );

  // Debounced analysis on transcript change
  useEffect(() => {
    if (!transcript.trim()) return;
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      analyzeTranscript(transcript);
    }, 2000);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [transcript, analyzeTranscript]);

  // Persist session to localStorage
  useEffect(() => {
    localStorage.setItem(
      "dealsense_session",
      JSON.stringify({
        transcript,
        dealScore,
        allObjections,
        competitorName,
        competitorData,
      })
    );
  }, [transcript, dealScore, allObjections, competitorName, competitorData]);

  const handleEndMeeting = async () => {
    if (!transcript.trim()) {
      router.push("/recap");
      return;
    }
    setIsEndingMeeting(true);

    // Save session data for recap page
    const sessionData = {
      transcript,
      dealScore,
      allObjections,
      competitors: competitorName ? [competitorName] : [],
    };
    localStorage.setItem("dealsense_recap_data", JSON.stringify(sessionData));
    router.push("/recap");
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Navbar isLive onEndMeeting={handleEndMeeting} />

      {/* Main layout */}
      <div className="flex-1 flex pt-[65px] h-screen">
        {/* Left: Transcript */}
        <div className="flex-1 flex flex-col p-5 border-r border-[#111111] min-w-0">
          <TranscriptFeed
            value={transcript}
            onChange={setTranscript}
            isAnalyzing={isAnalyzing}
          />
        </div>

        {/* Right: Intelligence panel */}
        <div className="w-[340px] shrink-0 flex flex-col gap-3 p-5 overflow-y-auto">
          {/* Analysis count */}
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-[#2A2A2A] tracking-[0.15em] uppercase">
              Intelligence Feed
            </span>
            {lastAnalyzed && (
              <span className="text-[10px] font-mono text-[#2A2A2A]">
                {allObjections.length} objections · Score {dealScore}
              </span>
            )}
          </div>

          {/* Deal Score — always visible */}
          <DealScore
            score={dealScore}
            dealScore={analysisResult?.dealScore ?? null}
          />

          {/* Objection Card */}
          <ObjectionCard objection={currentObjection} />

          {/* Competitor Card */}
          <CompetitorCard
            competitorName={competitorName}
            isLoading={isLoadingCompetitor}
            data={competitorData}
          />

          {/* End meeting CTA */}
          <div className="mt-auto pt-4 border-t border-[#111111]">
            <button
              onClick={handleEndMeeting}
              disabled={isEndingMeeting || !transcript.trim()}
              className="w-full py-3 text-[11px] font-medium bg-white text-black hover:bg-gray-200 transition-colors duration-200 rounded-[6px] tracking-wide disabled:opacity-30 disabled:cursor-not-allowed"
            >
              {isEndingMeeting ? "Generating recap..." : "End Meeting & Generate Recap →"}
            </button>
            {!transcript.trim() && (
              <p className="text-[10px] font-mono text-[#2A2A2A] text-center mt-2">
                Add transcript to enable recap
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
