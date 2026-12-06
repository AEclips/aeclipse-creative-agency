import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

export interface Lead {
  id: number;
  name: string;
  company: string;
  channel: string;
  stage: "New Lead" | "Contacted" | "Discovery" | "Proposal Sent" | "Won" | "Lost";
  deal_value: number;
  pain_point: string;
  next_action: string;
  created_at: string;
}

export interface ContentItem {
  id: number;
  title: string;
  format: "Reel" | "Carousel" | "Caption" | "Case Study";
  platform: "Instagram" | "LinkedIn" | "TikTok" | "YouTube Shorts";
  status: "Idea" | "Scripting" | "Ready" | "Published";
  hook: string;
  script: string;
  scheduled_date: string;
  created_at: string;
}

export interface Milestone {
  id: string;
  title: string;
  done: boolean;
}

export interface Project {
  id: number;
  client_name: string;
  project_name: string;
  status: "Onboarding" | "In Progress" | "Client Review" | "Delivered";
  progress: number;
  due_date: string;
  milestones: Milestone[];
  notes: string;
  created_at: string;
}

let dbInstance: DatabaseSync | null = null;

function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const dbPath = path.join(dataDir, "aeclipse.db");
  const db = new DatabaseSync(dbPath);

  db.exec(`
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      company TEXT NOT NULL,
      channel TEXT NOT NULL,
      stage TEXT NOT NULL,
      deal_value INTEGER NOT NULL DEFAULT 0,
      pain_point TEXT NOT NULL DEFAULT '',
      next_action TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS content_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      format TEXT NOT NULL,
      platform TEXT NOT NULL,
      status TEXT NOT NULL,
      hook TEXT NOT NULL DEFAULT '',
      script TEXT NOT NULL DEFAULT '',
      scheduled_date TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_name TEXT NOT NULL,
      project_name TEXT NOT NULL,
      status TEXT NOT NULL,
      progress INTEGER NOT NULL DEFAULT 0,
      due_date TEXT NOT NULL DEFAULT '',
      milestones TEXT NOT NULL DEFAULT '[]',
      notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );
  `);

  seedIfEmpty(db);
  dbInstance = db;
  return db;
}

function seedIfEmpty(db: DatabaseSync) {
  const leadCount = db.prepare("SELECT COUNT(*) as c FROM leads").get() as { c: number };
  const now = new Date().toISOString();

  if (leadCount.c === 0) {
    const insertLead = db.prepare(
      `INSERT INTO leads (name, company, channel, stage, deal_value, pain_point, next_action, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    );
    insertLead.run(
      "Nusrat Jahan",
      "Aarong Style D2C",
      "Instagram DM",
      "Discovery",
      45000,
      "Static product photos on Facebook & IG; low Reels retention",
      "Send Growth Studio (BDT 45K/mo) 3D story shorts proposal",
      now
    );
    insertLead.run(
      "Rafiq Hasan",
      "Apex Fitness BD",
      "LinkedIn",
      "Proposal Sent",
      25000,
      "Needs Bangla 3D product shorts without costly Dhaka studio shoots",
      "Follow up for 50% bKash/Bank advance",
      now
    );
    insertLead.run(
      "Tanvir Ahmed",
      "Dhaka Brew Co.",
      "Cold Email",
      "New Lead",
      35000,
      "Wants AI workflow consulting for in-house marketing team",
      "Send 45-sec Loom + AI Setup Sprint (BDT 35K) brief",
      now
    );
  }

  const contentCount = db.prepare("SELECT COUNT(*) as c FROM content_items").get() as { c: number };
  if (contentCount.c === 0) {
    const insertContent = db.prepare(
      `INSERT INTO content_items (title, format, platform, status, hook, script, scheduled_date, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    );
    insertContent.run(
      "অফিস আটকে গেল... বস রিয়ার দরজায়! (V56 · 7,161 Views)",
      "Reel",
      "Instagram",
      "Published",
      "অফিস আটকে গেল... বস রিয়ার দরজায়!",
      "Niche: Short Drama / Stoic Mindset | 7,161 views · 80 likes (Day 29).",
      "2026-11-23",
      now
    );
    insertContent.run(
      "রিয়া ছাড়া এই ফাইলটা আর কেউ জানত না... (V55 · 3,772 Views)",
      "Reel",
      "Instagram",
      "Published",
      "রিয়া ছাড়া এই ফাইলটা আর কেউ জানত না...",
      "Niche: Short Drama / Stoic Mindset | 3,772 views · 21 likes (Day 28).",
      "2026-11-22",
      now
    );
    insertContent.run(
      "বস যখন নিজেই মাথা নত করল (V63 · 3,678 Views)",
      "Reel",
      "Facebook",
      "Published",
      "বস যখন নিজেই মাথা নত করল",
      "Niche: Short Drama / Stoic Mindset | 3,678 views · 25 likes (Day 32).",
      "2026-11-26",
      now
    );
    insertContent.run(
      "আগের মতো আর নয় (V64 · 3,544 Views)",
      "Reel",
      "Instagram",
      "Published",
      "আগের মতো আর নয়",
      "Niche: Short Drama / Stoic Mindset | 3,544 views · 26 likes (Day 33).",
      "2026-11-27",
      now
    );
    insertContent.run(
      "ফোনটা কে করেছিল? (V67 · 1,351 Views)",
      "Reel",
      "Instagram",
      "Published",
      "ফোনটা কে করেছিল?",
      "Niche: Short Drama / Stoic Mindset | Day 34 latest upload (1,351 views, 8 likes).",
      "2026-11-28",
      now
    );
    insertContent.run(
      "চিঠিতে কী লেখা ছিল? (V66 · 587 Views)",
      "Reel",
      "Facebook",
      "Published",
      "চিঠিতে কী লেখা ছিল?",
      "Niche: Short Drama / Stoic Mindset | Day 34 upload (587 views, 6 likes).",
      "2026-11-28",
      now
    );
  }

  const projectCount = db.prepare("SELECT COUNT(*) as c FROM projects").get() as { c: number };
  if (projectCount.c === 0) {
    const insertProject = db.prepare(
      `INSERT INTO projects (client_name, project_name, status, progress, due_date, milestones, notes, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    );
    insertProject.run(
      "Kinetix BD",
      "Starter Brand Shorts (8x 3D Bangla Reels)",
      "In Progress",
      60,
      "2026-12-10",
      JSON.stringify([
        { id: "m1", title: "1. Brief & 50% bKash/Bank Advance", done: true },
        { id: "m2", title: "2. Gemini Hook & Bangla Script", done: true },
        { id: "m3", title: "3. Google Flow PRO 3D Render", done: true },
        { id: "m4", title: "4. Premiere/AE Subtitle & Hook Standard v1", done: false },
        { id: "m5", title: "5. Live Verification & 48h Handoff", done: false },
      ]),
      "Tracking retention on Meta Business Suite & YouTube Studio.",
      now
    );
  }
}

// Leads CRUD
export function listLeads(): Lead[] {
  return getDb().prepare("SELECT * FROM leads ORDER BY id DESC").all() as unknown as Lead[];
}

export function createLead(input: Omit<Lead, "id" | "created_at">): Lead {
  const db = getDb();
  const createdAt = new Date().toISOString();
  const res = db
    .prepare(
      `INSERT INTO leads (name, company, channel, stage, deal_value, pain_point, next_action, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.name,
      input.company,
      input.channel,
      input.stage,
      Number(input.deal_value) || 0,
      input.pain_point || "",
      input.next_action || "",
      createdAt
    );
  return db.prepare("SELECT * FROM leads WHERE id = ?").get(res.lastInsertRowid) as unknown as Lead;
}

export function updateLead(id: number, patch: Partial<Omit<Lead, "id" | "created_at">>): Lead | null {
  const db = getDb();
  const existing = db.prepare("SELECT * FROM leads WHERE id = ?").get(id) as unknown as Lead | undefined;
  if (!existing) return null;

  const updated = { ...existing, ...patch };
  db.prepare(
    `UPDATE leads SET name=?, company=?, channel=?, stage=?, deal_value=?, pain_point=?, next_action=? WHERE id=?`
  ).run(
    updated.name,
    updated.company,
    updated.channel,
    updated.stage,
    Number(updated.deal_value) || 0,
    updated.pain_point,
    updated.next_action,
    id
  );
  return db.prepare("SELECT * FROM leads WHERE id = ?").get(id) as unknown as Lead;
}

export function deleteLead(id: number): boolean {
  const res = getDb().prepare("DELETE FROM leads WHERE id = ?").run(id);
  return res.changes > 0;
}

// Content CRUD
export function listContent(): ContentItem[] {
  return getDb().prepare("SELECT * FROM content_items ORDER BY id DESC").all() as unknown as ContentItem[];
}

export function createContent(input: Omit<ContentItem, "id" | "created_at">): ContentItem {
  const db = getDb();
  const createdAt = new Date().toISOString();
  const res = db
    .prepare(
      `INSERT INTO content_items (title, format, platform, status, hook, script, scheduled_date, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.title,
      input.format,
      input.platform,
      input.status,
      input.hook || "",
      input.script || "",
      input.scheduled_date || "",
      createdAt
    );
  return db.prepare("SELECT * FROM content_items WHERE id = ?").get(res.lastInsertRowid) as unknown as ContentItem;
}

export function updateContent(
  id: number,
  patch: Partial<Omit<ContentItem, "id" | "created_at">>
): ContentItem | null {
  const db = getDb();
  const existing = db.prepare("SELECT * FROM content_items WHERE id = ?").get(id) as unknown as
    | ContentItem
    | undefined;
  if (!existing) return null;

  const updated = { ...existing, ...patch };
  db.prepare(
    `UPDATE content_items SET title=?, format=?, platform=?, status=?, hook=?, script=?, scheduled_date=? WHERE id=?`
  ).run(
    updated.title,
    updated.format,
    updated.platform,
    updated.status,
    updated.hook,
    updated.script,
    updated.scheduled_date,
    id
  );
  return db.prepare("SELECT * FROM content_items WHERE id = ?").get(id) as unknown as ContentItem;
}

export function deleteContent(id: number): boolean {
  const res = getDb().prepare("DELETE FROM content_items WHERE id = ?").run(id);
  return res.changes > 0;
}

// Projects CRUD
function parseProject(row: Record<string, unknown>): Project {
  let milestones: Milestone[] = [];
  try {
    milestones = JSON.parse(String(row.milestones || "[]"));
  } catch {
    milestones = [];
  }
  return {
    id: Number(row.id),
    client_name: String(row.client_name),
    project_name: String(row.project_name),
    status: row.status as Project["status"],
    progress: Number(row.progress) || 0,
    due_date: String(row.due_date || ""),
    milestones,
    notes: String(row.notes || ""),
    created_at: String(row.created_at),
  };
}

export function listProjects(): Project[] {
  const rows = getDb().prepare("SELECT * FROM projects ORDER BY id DESC").all() as Record<string, unknown>[];
  return rows.map(parseProject);
}

export function createProject(input: Omit<Project, "id" | "created_at">): Project {
  const db = getDb();
  const createdAt = new Date().toISOString();
  const milestones = input.milestones?.length
    ? input.milestones
    : [
        { id: "m1", title: "1. Brief & 50% bKash/Bank Advance", done: false },
        { id: "m2", title: "2. Gemini Hook & Bangla Script", done: false },
        { id: "m3", title: "3. Google Flow PRO 3D Render", done: false },
        { id: "m4", title: "4. Premiere/AE Subtitle & Hook Standard v1", done: false },
        { id: "m5", title: "5. Live Verification & 48h Handoff", done: false },
      ];
  const doneCount = milestones.filter((m) => m.done).length;
  const progress = milestones.length ? Math.round((doneCount / milestones.length) * 100) : 0;

  const res = db
    .prepare(
      `INSERT INTO projects (client_name, project_name, status, progress, due_date, milestones, notes, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.client_name,
      input.project_name,
      input.status || "Onboarding",
      progress,
      input.due_date || "",
      JSON.stringify(milestones),
      input.notes || "",
      createdAt
    );

  const row = db.prepare("SELECT * FROM projects WHERE id = ?").get(res.lastInsertRowid) as Record<string, unknown>;
  return parseProject(row);
}

export function updateProject(id: number, patch: Partial<Omit<Project, "id" | "created_at">>): Project | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM projects WHERE id = ?").get(id) as Record<string, unknown> | undefined;
  if (!row) return null;

  const existing = parseProject(row);
  const milestones = patch.milestones ?? existing.milestones;
  const doneCount = milestones.filter((m) => m.done).length;
  const progress =
    patch.progress !== undefined
      ? patch.progress
      : milestones.length
      ? Math.round((doneCount / milestones.length) * 100)
      : existing.progress;

  const updated = {
    ...existing,
    ...patch,
    milestones,
    progress,
  };

  db.prepare(
    `UPDATE projects SET client_name=?, project_name=?, status=?, progress=?, due_date=?, milestones=?, notes=? WHERE id=?`
  ).run(
    updated.client_name,
    updated.project_name,
    updated.status,
    updated.progress,
    updated.due_date,
    JSON.stringify(updated.milestones),
    updated.notes,
    id
  );

  const nextRow = db.prepare("SELECT * FROM projects WHERE id = ?").get(id) as Record<string, unknown>;
  return parseProject(nextRow);
}

export function deleteProject(id: number): boolean {
  const res = getDb().prepare("DELETE FROM projects WHERE id = ?").run(id);
  return res.changes > 0;
}
