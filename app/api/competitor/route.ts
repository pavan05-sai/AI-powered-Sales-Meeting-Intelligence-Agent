import { NextRequest, NextResponse } from "next/server";
import callClaude from "@/lib/claude";

const SYSTEM_PROMPT = `You are a competitive intelligence analyst embedded in a live sales call.
Search for current, accurate information about the given competitor and return ONLY a JSON object with no markdown:

{
  "name": "competitor name",
  "summary": "2 sentence overview of the competitor product/company",
  "weaknesses": ["specific weakness 1", "specific weakness 2", "specific weakness 3"],
  "ourAdvantage": "one key differentiator to bring up right now in this meeting"
}

Return only valid JSON. No markdown. No explanation. Be specific and actionable.`;

export async function POST(request: NextRequest) {
  try {
    const { competitorName } = await request.json();

    if (!competitorName) {
      return NextResponse.json({ error: "No competitor name provided" }, { status: 400 });
    }

    const result = await callClaude(
      SYSTEM_PROMPT,
      `Provide competitive intelligence for: ${competitorName}. Focus on weaknesses compared to a modern sales intelligence tool.`,
      true
    );

    const cleaned = result.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    const parsed = JSON.parse(cleaned);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Competitor API error:", error);
    return NextResponse.json(
      { error: "Competitor intel failed", details: String(error) },
      { status: 500 }
    );
  }
}
