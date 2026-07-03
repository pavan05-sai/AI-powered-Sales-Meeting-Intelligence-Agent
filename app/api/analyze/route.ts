import { NextRequest, NextResponse } from "next/server";
import callClaude from "@/lib/claude";

const SYSTEM_PROMPT = `You are DealSense, an expert sales intelligence AI.
Analyze the given sales meeting transcript chunk and return ONLY a JSON object (no markdown, no explanation) with this exact structure:

{
  "objection": {
    "detected": boolean,
    "quote": "exact words from transcript showing objection or null",
    "type": "price | timeline | trust | competition | need | null",
    "rebuttals": ["rebuttal 1", "rebuttal 2"]
  },
  "dealScore": {
    "score": number between 0-100,
    "direction": "up | down | stable",
    "reason": "one sentence why"
  },
  "competitor": {
    "detected": boolean,
    "name": "competitor name or null",
    "weaknesses": ["weakness 1", "weakness 2"]
  }
}

Rules:
- Only return valid JSON. No text before or after. No markdown code fences.
- Be realistic with deal scores. Start around 50, adjust based on positive/negative signals.
- Objection types: price (cost concern), timeline (too slow/fast), trust (credibility doubt), competition (comparing to others), need (don't see value).
- Rebuttals must be specific, not generic. Address the exact objection mentioned.
- If no objection detected, set detected to false and type/quote to null, rebuttals to [].
- If no competitor detected, set detected to false and name to null, weaknesses to [].`;

export async function POST(request: NextRequest) {
  try {
    const { transcript } = await request.json();

    if (!transcript || transcript.trim().length === 0) {
      return NextResponse.json({ error: "No transcript provided" }, { status: 400 });
    }

    const result = await callClaude(
      SYSTEM_PROMPT,
      `Analyze this sales meeting transcript:\n\n${transcript}`
    );

    // Strip markdown code fences if model wraps response
    const cleaned = result.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    const parsed = JSON.parse(cleaned);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Analyze API error:", error);
    return NextResponse.json(
      { error: "Analysis failed", details: String(error) },
      { status: 500 }
    );
  }
}
