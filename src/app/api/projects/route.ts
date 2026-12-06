import { NextRequest, NextResponse } from "next/server";
import { createProject, deleteProject, listProjects, updateProject } from "@/lib/db";

export async function GET() {
  return NextResponse.json({ projects: listProjects() });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.client_name || !body.project_name) {
      return NextResponse.json(
        { error: "Client name and project name are required." },
        { status: 400 }
      );
    }
    const project = createProject({
      client_name: String(body.client_name),
      project_name: String(body.project_name),
      status: body.status || "Onboarding",
      progress: Number(body.progress) || 0,
      due_date: String(body.due_date || ""),
      milestones: Array.isArray(body.milestones) ? body.milestones : [],
      notes: String(body.notes || ""),
    });
    return NextResponse.json({ project }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const id = Number(body.id);
    if (!id) return NextResponse.json({ error: "Valid id is required." }, { status: 400 });
    const project = updateProject(id, body);
    if (!project) return NextResponse.json({ error: "Project not found." }, { status: 404 });
    return NextResponse.json({ project });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const id = Number(req.nextUrl.searchParams.get("id"));
  if (!id) return NextResponse.json({ error: "Valid id is required." }, { status: 400 });
  const deleted = deleteProject(id);
  if (!deleted) return NextResponse.json({ error: "Project not found." }, { status: 404 });
  return NextResponse.json({ deleted: true });
}
