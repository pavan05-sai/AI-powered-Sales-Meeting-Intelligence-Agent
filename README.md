# DealSense — AI-Powered Sales Meeting Intelligence Agent

> Your AI co-pilot for every sales conversation. Close more. Miss nothing.

DealSense is a full-stack AI agent that sits in your sales meetings, detects objections in real-time, scores deals live, pulls competitor intel via web search, and auto-generates follow-up emails and meeting notes after the meeting ends.

---

## Features

- **🚨 Real-time Objection Detection** — Identifies price, trust, timeline, competition, and value objections with specific rebuttal suggestions
- **📊 Live Deal Health Scoring** — 0–100 score updated after every transcript chunk with direction signal (↑ ↓ →)
- **🕵 Competitor Intel** — Web search powered — detects competitor names and surfaces their weaknesses + your pitch angle
- **📝 Auto-generated Recap** — Minutes of Meeting (MOM) + personalized follow-up email in one click
- **⚡ Multi-Agent Architecture** — 3 specialized Claude agents with clear separation of concerns

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| AI Model | Anthropic Claude `claude-sonnet-4-6` |
| Web Search | Claude `web_search_20250305` tool |
| Storage | `localStorage` (no DB needed) |
| Font | Inter (Google Fonts) |

---

## Project Structure

```
dealsense/
├── app/
│   ├── page.tsx                  # Landing page
│   ├── session/page.tsx          # Live meeting session
│   ├── recap/page.tsx            # Post-meeting recap
│   └── api/
│       ├── analyze/route.ts      # Objection + Deal Score Agent
│       ├── competitor/route.ts   # Competitor Intel Agent (web search)
│       └── recap/route.ts        # MOM + Email Agent
├── components/
│   ├── Navbar.tsx
│   ├── TranscriptFeed.tsx
│   ├── ObjectionCard.tsx
│   ├── DealScore.tsx
│   ├── CompetitorCard.tsx
│   └── RecapPanel.tsx
├── lib/
│   └── claude.ts                 # Claude API helper
└── types/
    └── index.ts                  # Shared TypeScript interfaces
```

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/pavan05-sai/AI-powered-Sales-Meeting-Intelligence-Agent.git
cd AI-powered-Sales-Meeting-Intelligence-Agent
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add your Anthropic API key

Create a `.env.local` file in the root:

```env
ANTHROPIC_API_KEY=your_api_key_here
```

Get your key at [console.anthropic.com](https://console.anthropic.com/)

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## How to Demo

1. Go to **http://localhost:3000** → Click **Start a Session →**
2. On the session page, click **Load Demo ↗** to load a pre-built transcript
3. Wait ~2 seconds — DealSense auto-analyzes and shows:
   - **Deal Score** updates live
   - **Objection Card** fires with type label + rebuttals
   - **Competitor Card** fires with web-searched intel
4. Click **End Meeting & Generate Recap →**
5. Recap page generates MOM + follow-up email — copy with one click

---

## Multi-Agent Design

```
User Transcript Input
        │
        ▼
┌─────────────────────┐
│   /api/analyze      │  ← Objection Detection + Deal Scoring + Competitor Flag
│   claude-sonnet-4-6 │
└─────────┬───────────┘
          │ competitor detected?
          ▼
┌─────────────────────┐
│   /api/competitor   │  ← Web Search → Weaknesses + Pitch Angle
│   claude-sonnet-4-6 │
│   + web_search tool │
└─────────────────────┘

End Meeting →
┌─────────────────────┐
│   /api/recap        │  ← MOM + Follow-up Email
│   claude-sonnet-4-6 │
└─────────────────────┘
```

---

## Deployment (Vercel)

1. Push to GitHub
2. Import project on [vercel.com](https://vercel.com)
3. Add `ANTHROPIC_API_KEY` in **Settings → Environment Variables**
4. Deploy — done in ~60 seconds

---

## License

MIT
