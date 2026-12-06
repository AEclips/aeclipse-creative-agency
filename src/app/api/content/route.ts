import { NextRequest, NextResponse } from "next/server";
import { createContent, deleteContent, listContent, updateContent } from "@/lib/db";

export async function GET() {
  return NextResponse.json({ items: listContent() });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.title) {
      return NextResponse.json({ error: "Title is required." }, { status: 400 });
    }
    const item = createContent({
      title: String(body.title),
      format: body.format || "Reel",
      platform: body.platform || "Instagram",
      status: body.status || "Idea",
      hook: String(body.hook || ""),
      script: String(body.script || ""),
      scheduled_date: String(body.scheduled_date || ""),
    });
    return NextResponse.json({ item }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const id = Number(body.id);
    if (!id) return NextResponse.json({ error: "Valid id is required." }, { status: 400 });
    const item = updateContent(id, body);
    if (!item) return NextResponse.json({ error: "Content item not found." }, { status: 404 });
    return NextResponse.json({ item });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const id = Number(req.nextUrl.searchParams.get("id"));
  if (!id) return NextResponse.json({ error: "Valid id is required." }, { status: 400 });
  const deleted = deleteContent(id);
  if (!deleted) return NextResponse.json({ error: "Content item not found." }, { status: 404 });
  return NextResponse.json({ deleted: true });
}
