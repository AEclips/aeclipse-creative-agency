export type AgentTaskType =
  | "outreach_dm"
  | "proposal"
  | "reel_script"
  | "carousel"
  | "onboarding_pack"
  | "weekly_update";

export interface AgentRunInput {
  task: AgentTaskType;
  target: string;
  context: string;
  tone?: string;
}

export interface AgentRunResult {
  mode: "live_llm" | "local_engine";
  output: string;
}

async function tryLiveLLM(prompt: string): Promise<string | null> {
  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );
      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return text;
      }
    } catch {
      // Fallback to local engine
    }
  }

  const openaiKey = process.env.OPENAI_API_KEY;
  if (openaiKey) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "You are the AI Co-Founder of AEclipse Creative Agency, a sharp one-man creative agency. Write crisp, human, ready-to-send deliverables with zero fluff.",
            },
            { role: "user", content: prompt },
          ],
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const text = data.choices?.[0]?.message?.content;
        if (text) return text;
      }
    } catch {
      // Fallback to local engine
    }
  }

  return null;
}

function buildPrompt(input: AgentRunInput): string {
  const tone = input.tone || "Sharp, confident, human";
  return `Task: ${input.task}\nTarget / Client / Topic: ${input.target}\nContext: ${input.context}\nTone: ${tone}\n\nProduce a ready-to-use deliverable for AEclipse Creative Agency.`;
}

function runLocalEngine(input: AgentRunInput): string {
  const target = input.target.trim() || "Client";
  const context = input.context.trim() || "3D product shorts & AI content growth";

  switch (input.task) {
    case "outreach_dm":
      return `Hey ${target} — been following your brand and noticed ${context}.\n\nMost local brands get stuck between expensive BDT 80K+ agencies and generic editors. At AEclipse Creative Agency, we build story-first Bangla & English 3D product shorts delivered in 48 hours (proven across 69+ videos & 61,188+ organic views).\n\nWant me to send a quick 15-second 3D concept sample for your top product?`;

    case "proposal":
      return `# AEclipse Creative Agency — Commercial Proposal\n**Prepared for:** ${target}\n**Tagline:** *Where Business Strategy Meets AI Execution*\n\n## 1. The Opportunity\nRight now, the main bottleneck is: ${context}. AEclipse replaces costly live shoots with story-first 3D product shorts delivered in 24–48 hours—cutting production costs by over 60%.\n\n## 2. Recommended Packages (BDT)\n- **Starter Brand Shorts (BDT 25,000/mo):** 8 story-first 3D Bangla/English product shorts (15–20s seamless loops)\n- **Growth Studio (BDT 45,000/mo):** 16 3D shorts + Meta/YouTube retention analytics optimization\n- **AI Workflow Consulting Sprint (BDT 35,000/project):** In-house AI video & content SOP setup for your team\n\n## 3. 5-Step Production SOP\n1. Brief & brand assets -> 2. Gemini hook script -> 3. Google Flow PRO 3D render -> 4. Premiere/AE Subtitle & Hook Standard v1 -> 5. Live delivery in 48 hrs.\n\n## 4. Payment & Next Step\n- **Terms:** 50% advance via **Bank Transfer or bKash Merchant**, 50% on delivery.\n- Reply **"Approved"** with your package choice to lock your 48-hour kickoff slot.`;

    case "reel_script":
      return `# 20s Pixar-Style 3D Short (Segment A + B): ${target}\n**Angle / Cliffhanger:** ${context}\n\n### Segment A — Master Flow Prompt (0.0s–10.0s | locked-off, eye level)\n- **Visual Hook (0.0s–2.0s):** Silent-readable behaviour hook + huge bold white Bangla hook text (0.0s–2.0s ONLY): "${target}"\n- **Beat 1 (0–3s):** Character (\`frame-right\`) reacts silently to the core tension (${context}).\n- **Beat 2 (3–7s):** Setup (\`frame-left\`), clear eyeline, 1 crisp Bangla dialogue line (max 7 words).\n- **Beat 3 (7–10s):** Escalation — stakes rise, no subtitles, no end card.\n\n### Segment B — Master Flow Prompt (10.0s–20.0s | slow push-in)\n- **Rule:** NO hook headline text in Segment B. NO subtitles. Sharp \`CUT TO BLACK\` at 20.0s.\n- **Beat 4 (10–13s):** Escalation continues with tight framing.\n- **Beat 5 (13–17s):** The Turn — calm, firm Bangla response.\n- **Beat 6 (17–20s Cliffhanger):** Final tense freeze + sharp \`CUT TO BLACK\`.`;

    case "carousel":
      return `# Carousel Copy: ${target}\n**Topic:** ${context}\n\n- **Slide 1 (Cover):** ${target}: How Bangladeshi Brands Cut Video Costs by 60%\n- **Slide 2:** **The Gap** — Traditional agencies charge BDT 80K+/mo; cheap editors lack strategy (${context}).\n- **Slide 3:** **The 3D Story Loop** — 15–20s Bangla narrative shorts built for Reels & YouTube Shorts.\n- **Slide 4:** **48-Hour Delivery** — Powered by Gemini scripting, Google Flow PRO & Premiere/AE polish.\n- **Slide 5:** **Live Proof** — 69+ videos & 61,188+ organic views at near-zero ad spend.\n- **Slide 6 (CTA):** Starter BDT 25K/mo · Growth BDT 45K/mo. DM **"ECLIPSE"** to launch this week.`;

    case "onboarding_pack":
      return `# AEclipse Client Onboarding Pack — ${target}\n\n## Welcome to AEclipse Creative Agency\nExcited to kick off **${target}**! Our 5-step SOP delivers your first 3D product shorts within 48 hours.\n\n## Asset & Kickoff Checklist\n- [ ] 50% advance payment confirmed (Bank Transfer / bKash Merchant)\n- [ ] High-res product photos, brand colors & logo\n- [ ] Key USPs & target audience notes (${context})\n- [ ] Preferred language (Bangla, English, or Banglish)\n\n## Delivery Cadence\n- **Turnaround:** 24–48 hours per short\n- **Tracking:** Logged in AEclipse Content Tracker with weekly Meta/YouTube retention insights.`;

    case "weekly_update":
      return `# Weekly Client Update — ${target}\n\n**Completed This Week**\n- Rendered & polished 3D product shorts around ${context} (Subtitle & Hook Standard v1 applied)\n- Verified playback & retention metrics across Facebook Reels, IG, and YouTube Shorts\n\n**In Progress / Next Up**\n- Next batch queued in Google Flow PRO + Premiere Pro\n\n**Needs From You**\n- Confirm approval on the latest batch so we stay on our 48-hour publishing schedule.`;
  }
}

export async function runAgencyAgent(input: AgentRunInput): Promise<AgentRunResult> {
  const live = await tryLiveLLM(buildPrompt(input));
  if (live) {
    return { mode: "live_llm", output: live };
  }
  return { mode: "local_engine", output: runLocalEngine(input) };
}
