import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "DealSense — Close More. Miss Nothing.",
  description:
    "AI-powered sales co-pilot that detects objections in real-time, scores your deals live, and drafts follow-ups automatically.",
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Navbar />

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-24 pb-16">
        {/* Eyebrow */}
        <div className="animate-fade-in-up mb-8">
          <div className="flex items-center gap-2 border border-[#222222] rounded-full px-4 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <span className="text-[11px] font-mono text-gray-500 tracking-[0.15em] uppercase">
              AI Sales Co-pilot
            </span>
          </div>
        </div>

        {/* Headline */}
        <div className="text-center mb-6 max-w-2xl">
          <h1 className="animate-fade-in-up-delay-1 text-6xl font-bold text-white leading-[1.05] tracking-tight mb-0">
            Close more.
          </h1>
          <h1 className="animate-fade-in-up-delay-2 text-6xl font-bold text-white leading-[1.05] tracking-tight">
            Miss nothing.
          </h1>
        </div>

        {/* Subtext */}
        <p className="animate-fade-in-up-delay-3 text-gray-500 text-lg text-center max-w-md leading-relaxed mb-10">
          Your AI co-pilot for every sales conversation. Detects objections, scores deals live,
          and auto-drafts follow-ups — in real time.
        </p>

        {/* CTA */}
        <div className="animate-fade-in-up-delay-4">
          <Link
            href="/session"
            className="inline-flex items-center gap-2 bg-white text-black font-medium px-8 py-3.5 rounded-[8px] hover:bg-gray-200 transition-all duration-200 text-sm tracking-wide group"
          >
            Start a Session
            <span className="group-hover:translate-x-0.5 transition-transform duration-200">→</span>
          </Link>
        </div>
      </main>

      {/* Feature pills */}
      <div className="animate-fade-in-up-delay-4 border-t border-[#111111] px-6 py-6">
        <div className="max-w-3xl mx-auto grid grid-cols-3 gap-4">
          {[
            {
              label: "DETECTS",
              title: "Objections",
              desc: "Real-time price, trust & competition signals",
            },
            {
              label: "SCORES",
              title: "Deals Live",
              desc: "0–100 deal health with direction signal",
            },
            {
              label: "DRAFTS",
              title: "Follow-ups",
              desc: "MOM + personalized email in one click",
            },
          ].map((feature) => (
            <div
              key={feature.label}
              className="border border-[#1A1A1A] rounded-[8px] p-4 bg-[#080808] hover:border-[#2A2A2A] transition-colors duration-200"
            >
              <p className="text-[10px] font-mono text-gray-600 tracking-[0.15em] mb-1">{feature.label}</p>
              <p className="text-white font-semibold text-sm mb-1">{feature.title}</p>
              <p className="text-gray-600 text-[12px] leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
