import { NextRequest, NextResponse } from "next/server";
import callClaude from "@/lib/claude";

const SYSTEM_PROMPT = `You are DealSense recap assistant.
Given a full sales meeting transcript, generate a professional meeting summary and follow-up email.
Return ONLY valid JSON. No markdown. No text before or after.

{
  "mom": {
    "date": "today's date in readable format like 'July 3, 2026'",
    "summary": "2-3 sentence executive summary of the meeting",
    "keyPoints": ["key discussion point 1", "key discussion point 2", "key discussion point 3"],
    "objections": ["objection raised 1", "objection raised 2"],
    "actionItems": ["specific action item 1", "specific action item 2"],
    "nextSteps": "clear agreed next step from the meeting with timeline"
  },
  "email": {
    "subject": "compelling, specific follow-up email subject line",
    "body": "full professional follow-up email body, 3-4 paragraphs, personalized to the meeting, ready to send as-is"
  }
}`;

export async function POST(request: NextRequest) {
  try {
    const { fullTranscript, dealScore, objections, competitors } = await request.json();

    if (!fullTranscript) {
      return NextResponse.json({ error: "No transcript provided" }, { status: 400 });
    }

    const context = `
Full Meeting Transcript:
${fullTranscript}

Meeting Analytics:
- Final Deal Health Score: ${dealScore ?? 50}/100
- Number of objections raised: ${Array.isArray(objections) ? objections.length : 0}
- Competitors mentioned: ${Array.isArray(competitors) && competitors.length > 0 ? competitors.join(", ") : "None"}

Today's date: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
`;

    const result = await callClaude(SYSTEM_PROMPT, context);

    const cleaned = result.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    const parsed = JSON.parse(cleaned);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("Recap API error:", error);
    return NextResponse.json(
      { error: "Recap generation failed", details: String(error) },
      { status: 500 }
    );
  }
}
