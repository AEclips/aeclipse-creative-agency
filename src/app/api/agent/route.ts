import { NextRequest, NextResponse } from "next/server";
import { AgentTaskType, runAgencyAgent } from "@/lib/agent-engine";

const VALID_TASKS = new Set<AgentTaskType>([
  "outreach_dm",
  "proposal",
  "reel_script",
  "carousel",
  "onboarding_pack",
  "weekly_update",
]);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const task = body.task as AgentTaskType;
    if (!VALID_TASKS.has(task)) {
      return NextResponse.json({ error: "Unsupported agent task type." }, { status: 400 });
    }
    const result = await runAgencyAgent({
      task,
      target: String(body.target || ""),
      context: String(body.context || ""),
      tone: body.tone ? String(body.tone) : undefined,
    });
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Failed to run agency agent." }, { status: 500 });
  }
}
