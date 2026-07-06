function generateMockResponse(systemPrompt: string, userMessage: string): string {
  // Determine if it is the analyze prompt, competitor prompt, or recap prompt
  if (
    systemPrompt.includes("Analyze the given sales meeting transcript chunk") ||
    systemPrompt.includes("DealSense, an expert sales intelligence AI")
  ) {
    // Analyze API mock
    let competitorDetected = false;
    let competitorName = null;
    let weaknesses: string[] = [];
    if (/gong/i.test(userMessage)) {
      competitorDetected = true;
      competitorName = "Gong";
      weaknesses = ["High implementation cost", "No real-time rep guidance during calls", "Complex reporting dashboards"];
    } else if (/hubspot/i.test(userMessage)) {
      competitorDetected = true;
      competitorName = "HubSpot";
      weaknesses = ["Sales hub feels bolted-on to marketing", "Clunky objection interface", "Limited conversational live AI"];
    }

    // Detect objection
    let objectionDetected = false;
    let objectionQuote = null;
    let objectionType: string | null = null;
    let rebuttals: string[] = [];
    let dealScore = 50;
    let direction = "stable";
    let reason = "Initial conversation started.";

    if (/price|cost|budget|expensive/i.test(userMessage)) {
      objectionDetected = true;
      objectionQuote = userMessage.match(/([^.?!]*(?:price|cost|budget|expensive)[^.?!]*)/i)?.[0]?.trim() || "Honestly, the price is a concern.";
      objectionType = "price";
      rebuttals = [
        "Focus on 30-day ROI: 'Our average customer sees positive ROI within 30 days.'",
        "Offer a flexible pilot or trial period to lower the initial barrier."
      ];
      dealScore = 45;
      direction = "down";
      reason = "Pricing objection raised.";
    } else if (/setup|integrate|how long|implementation|onboarding/i.test(userMessage)) {
      objectionDetected = true;
      objectionQuote = userMessage.match(/([^.?!]*(?:setup|integrate|how long|implementation|onboarding)[^.?!]*)/i)?.[0]?.trim() || "I'm worried about how long it takes to set up.";
      objectionType = "timeline";
      rebuttals = [
        "Reassure standard setup is under 1 hour.",
        "Mention our dedicated onboarding team handles the migration."
      ];
      dealScore = 48;
      direction = "stable";
      reason = "Timeline/onboard concern, but onboarding team mentioned.";
    }

    // If final positive signal is seen
    if (/proposal|sign|fits our budget|send over/i.test(userMessage)) {
      dealScore = 85;
      direction = "up";
      reason = "Customer showed strong interest in next steps and pricing fits.";
    }

    return JSON.stringify({
      objection: {
        detected: objectionDetected,
        quote: objectionQuote,
        type: objectionType,
        rebuttals: rebuttals
      },
      dealScore: {
        score: dealScore,
        direction: direction,
        reason: reason
      },
      competitor: {
        detected: competitorDetected,
        name: competitorName,
        weaknesses: weaknesses
      }
    });
  }

  if (systemPrompt.includes("competitive intelligence analyst")) {
    // Competitor API mock
    let comp = "Competitor";
    let summary = "A major player in the sales technology workspace.";
    let weaknesses = ["High entry pricing", "Complex learning curve", "Lack of live guidance"];
    let advantage = "Our tool offers 5-minute setup and real-time guidance directly on live calls.";

    if (/gong/i.test(userMessage)) {
      comp = "Gong";
      summary = "Gong is a leading revenue intelligence platform that captures customer interactions to provide post-call analytics and insights.";
      weaknesses = [
        "Extremely expensive, requires annual commitments and high user minimums.",
        "Focuses purely on post-call analysis; does not provide real-time guidance to reps during live meetings.",
        "Heavy onboarding and setup overhead, often requiring weeks of training."
      ];
      advantage = "DealSense acts in real-time, giving reps objection rebuttals and live deal health score updates during the meeting itself, with setup in under 5 minutes.";
    } else if (/hubspot/i.test(userMessage)) {
      comp = "HubSpot";
      summary = "HubSpot is a broad CRM and sales engagement platform with general CRM features.";
      weaknesses = [
        "Conversational intelligence is basic and lacks depth.",
        "Lacks live coaching guidance while the customer is on the phone.",
        "Pricing scales up quickly with add-ons and premium packages."
      ];
      advantage = "DealSense is highly specialized for sales meeting intelligence, offering much deeper real-time analysis and immediate competitive battlecards.";
    }

    return JSON.stringify({
      name: comp,
      summary: summary,
      weaknesses: weaknesses,
      ourAdvantage: advantage
    });
  }

  if (systemPrompt.includes("DealSense recap assistant")) {
    // Recap API mock
    return JSON.stringify({
      mom: {
        date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
        summary: "The customer expressed strong interest in adopting DealSense for their sales team, but highlighted two primary objections regarding the initial cost and onboarding time.",
        keyPoints: [
          "Introduced DealSense's real-time capabilities vs. post-call analytics competitors like Gong.",
          "Discussed setup complexity: Rep assured setup takes under 1 hour.",
          "Addressed budget constraints: Customer noted tight startup budget."
        ],
        objections: [
          "Price / Budget: Budget is tight for startup tier.",
          "Timeline / Setup: Team does not have extensive IT resources for setup."
        ],
        actionItems: [
          "Send over formal contract proposal for 10 users.",
          "Provide onboarding document and quick-start integration guide."
        ],
        nextSteps: "Review contract proposal and schedule onboarding call for later this week."
      },
      email: {
        subject: "Follow-up: DealSense Integration & Proposal",
        body: "Hi Sarah,\n\nThanks for taking the time to discuss DealSense today! It was great learning more about your team's objectives.\n\nI wanted to recap our conversation regarding your two main questions: integration and pricing. As discussed, our onboarding team will handle the setup, which takes under an hour, so your team can go live before the end of the week. Regarding your budget, we are happy to offer our startup tier at $29/user/month to help you get off the ground quickly.\n\nI have attached the formal proposal and setup guide. Let me know if you have any questions, and we look forward to getting your team started!\n\nBest regards,\nSales Team"
      }
    });
  }

  return "{}";
}

const callClaude = async (
  systemPrompt: string,
  userMessage: string,
  useWebSearch: boolean = false
): Promise<string> => {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  const isMockEnabled =
    process.env.USE_MOCK_DATA === "true" ||
    !apiKey ||
    apiKey === "your_api_key_here";

  if (isMockEnabled) {
    console.warn("DealSense: API key missing/placeholder or USE_MOCK_DATA enabled. Using mock response.");
    return generateMockResponse(systemPrompt, userMessage);
  }

  try {
    const body: Record<string, unknown> = {
      model: "claude-sonnet-4-6",
      max_tokens: 2000,
      system: systemPrompt,
      messages: [{ role: "user", content: userMessage }],
    };

    if (useWebSearch) {
      body.tools = [{ type: "web_search_20250305", name: "web_search" }];
    }

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    };

    if (useWebSearch) {
      headers["anthropic-beta"] = "web-search-2025-03-05";
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errText = await response.text();
      // If it is a credit balance issue or auth issue, gracefully fall back to mock data
      if (errText.includes("credit balance") || response.status === 400 || response.status === 401) {
        console.warn(`DealSense: Claude API error (${response.status}) - insufficient credits/auth. Falling back to mock response. Details: ${errText}`);
        return generateMockResponse(systemPrompt, userMessage);
      }
      throw new Error(`Claude API error ${response.status}: ${errText}`);
    }

    const data = await response.json();

    const fullText = (data.content as Array<{ type: string; text?: string }>)
      .map((item) => (item.type === "text" ? item.text ?? "" : ""))
      .filter(Boolean)
      .join("\n");

    return fullText;
  } catch (error) {
    console.warn("DealSense: Error during Claude API execution. Falling back to mock response.", error);
    return generateMockResponse(systemPrompt, userMessage);
  }
};

export default callClaude;
