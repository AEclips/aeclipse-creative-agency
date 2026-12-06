import { NextRequest, NextResponse } from "next/server";
import { createLead, deleteLead, listLeads, updateLead } from "@/lib/db";

export async function GET() {
  return NextResponse.json({ leads: listLeads() });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name || !body.company) {
      return NextResponse.json({ error: "Name and company are required." }, { status: 400 });
    }
    const lead = createLead({
      name: String(body.name),
      company: String(body.company),
      channel: String(body.channel || "Instagram DM"),
      stage: body.stage || "New Lead",
      deal_value: Number(body.deal_value) || 0,
      pain_point: String(body.pain_point || ""),
      next_action: String(body.next_action || ""),
    });
    return NextResponse.json({ lead }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const id = Number(body.id);
    if (!id) return NextResponse.json({ error: "Valid id is required." }, { status: 400 });
    const lead = updateLead(id, body);
    if (!lead) return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    return NextResponse.json({ lead });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const id = Number(req.nextUrl.searchParams.get("id"));
  if (!id) return NextResponse.json({ error: "Valid id is required." }, { status: 400 });
  const deleted = deleteLead(id);
  if (!deleted) return NextResponse.json({ error: "Lead not found." }, { status: 404 });
  return NextResponse.json({ deleted: true });
}
