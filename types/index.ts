export interface Objection {
  detected: boolean;
  quote: string | null;
  type: "price" | "timeline" | "trust" | "competition" | "need" | null;
  rebuttals: string[];
}

export interface DealScore {
  score: number;
  direction: "up" | "down" | "stable";
  reason: string;
}

export interface Competitor {
  detected: boolean;
  name: string | null;
  weaknesses: string[];
}

export interface AnalysisResult {
  objection: Objection;
  dealScore: DealScore;
  competitor: Competitor;
}

export interface MeetingRecap {
  mom: {
    date: string;
    summary: string;
    keyPoints: string[];
    objections: string[];
    actionItems: string[];
    nextSteps: string;
  };
  email: {
    subject: string;
    body: string;
  };
}

export interface SessionState {
  transcript: string;
  analysisHistory: AnalysisResult[];
  currentScore: number;
  detectedCompetitors: string[];
  detectedObjections: Objection[];
}
