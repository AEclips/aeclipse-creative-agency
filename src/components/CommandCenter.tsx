"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Briefcase,
  CheckCircle2,
  Circle,
  Copy,
  FileText,
  Film,
  Layers,
  Plus,
  Send,
  Sparkles,
  Trash2,
  Users,
  Zap,
} from "lucide-react";

type LeadStage = "New Lead" | "Contacted" | "Discovery" | "Proposal Sent" | "Won" | "Lost";
type ContentFormat = "Reel" | "Carousel" | "Caption" | "Case Study";
type ContentPlatform = "Instagram" | "LinkedIn" | "TikTok" | "YouTube Shorts";
type ContentStatus = "Idea" | "Scripting" | "Ready" | "Published";
type ProjectStatus = "Onboarding" | "In Progress" | "Client Review" | "Delivered";
type AgentTaskType =
  | "outreach_dm"
  | "proposal"
  | "reel_script"
  | "carousel"
  | "onboarding_pack"
  | "weekly_update";

interface Lead {
  id: number;
  name: string;
  company: string;
  channel: string;
  stage: LeadStage;
  deal_value: number;
  pain_point: string;
  next_action: string;
}

interface ContentItem {
  id: number;
  title: string;
  format: ContentFormat;
  platform: ContentPlatform;
  status: ContentStatus;
  hook: string;
  script: string;
  scheduled_date: string;
}

interface Milestone {
  id: string;
  title: string;
  done: boolean;
}

interface Project {
  id: number;
  client_name: string;
  project_name: string;
  status: ProjectStatus;
  progress: number;
  due_date: string;
  milestones: Milestone[];
  notes: string;
}

const LEAD_STAGES: LeadStage[] = [
  "New Lead",
  "Contacted",
  "Discovery",
  "Proposal Sent",
  "Won",
  "Lost",
];

const CONTENT_STATUSES: ContentStatus[] = ["Idea", "Scripting", "Ready", "Published"];
const PROJECT_STATUSES: ProjectStatus[] = ["Onboarding", "In Progress", "Client Review", "Delivered"];

const AGENT_TASKS: { id: AgentTaskType; label: string; desc: string }[] = [
  { id: "outreach_dm", label: "Cold Outreach DM", desc: "60-word high-reply DM with Loom CTA" },
  { id: "proposal", label: "Client Proposal", desc: "Scope, timeline, pricing & next step" },
  { id: "reel_script", label: "Reel Script & Hooks", desc: "3 hooks + timed spoken beat sheet" },
  { id: "carousel", label: "Carousel Copy", desc: "Slide-by-slide swipeable breakdown" },
  { id: "onboarding_pack", label: "Onboarding Pack", desc: "Welcome note, asset checklist & cadence" },
  { id: "weekly_update", label: "Weekly Client Update", desc: "Async Friday status report" },
];

export default function CommandCenter() {
  const [activeTab, setActiveTab] = useState<"studio" | "leads" | "content" | "projects">("studio");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [content, setContent] = useState<ContentItem[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  // Agent Studio state
  const [agentTask, setAgentTask] = useState<AgentTaskType>("outreach_dm");
  const [agentTarget, setAgentTarget] = useState("");
  const [agentContext, setAgentContext] = useState("");
  const [agentOutput, setAgentOutput] = useState("");
  const [agentMode, setAgentMode] = useState<string>("");
  const [agentRunning, setAgentRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  // Lead form
  const [newLead, setNewLead] = useState({
    name: "",
    company: "",
    channel: "Instagram DM",
    deal_value: "25000",
    pain_point: "",
    next_action: "",
  });

  // Content form
  const [newContent, setNewContent] = useState({
    title: "",
    format: "Reel" as ContentFormat,
    platform: "Instagram" as ContentPlatform,
    hook: "",
    scheduled_date: "",
  });

  // Project form
  const [newProject, setNewProject] = useState({
    client_name: "",
    project_name: "",
    due_date: "",
    notes: "",
  });

  async function loadAll() {
    setLoading(true);
    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "1") {
      setLoading(false);
      return;
    }
    try {
      const [lRes, cRes, pRes] = await Promise.all([
        fetch("/api/leads"),
        fetch("/api/content"),
        fetch("/api/projects"),
      ]);
      const lData = await lRes.json();
      const cData = await cRes.json();
      const pData = await pRes.json();
      setLeads(lData.leads || []);
      setContent(cData.items || []);
      setProjects(pData.projects || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  const stats = useMemo(() => {
    const pipeline = leads
      .filter((l) => l.stage !== "Lost")
      .reduce((acc, l) => acc + (Number(l.deal_value) || 0), 0);
    const activeLeads = leads.filter((l) => l.stage !== "Won" && l.stage !== "Lost").length;
    const readyContent = content.filter((c) => c.status === "Ready" || c.status === "Scripting").length;
    const activeProjects = projects.filter((p) => p.status !== "Delivered").length;
    return { pipeline, activeLeads, readyContent, activeProjects };
  }, [leads, content, projects]);

  async function handleRunAgent(e: React.FormEvent) {
    e.preventDefault();
    if (!agentTarget.trim()) return;
    setAgentRunning(true);
    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          task: agentTask,
          target: agentTarget,
          context: agentContext,
        }),
      });
      const data = await res.json();
      setAgentOutput(data.output || "");
      setAgentMode(data.mode || "");
    } finally {
      setAgentRunning(false);
    }
  }

  function launchAgentWith(task: AgentTaskType, target: string, context: string) {
    setAgentTask(task);
    setAgentTarget(target);
    setAgentContext(context);
    setActiveTab("studio");
  }

  function copyOutput() {
    if (!agentOutput) return;
    navigator.clipboard.writeText(agentOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  // Lead handlers
  async function handleCreateLead(e: React.FormEvent) {
    e.preventDefault();
    if (!newLead.name.trim() || !newLead.company.trim()) return;
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newLead,
        deal_value: Number(newLead.deal_value) || 0,
        stage: "New Lead",
      }),
    });
    if (res.ok) {
      const data = await res.json();
      setLeads((prev) => [data.lead, ...prev]);
      setNewLead({
        name: "",
        company: "",
        channel: "Instagram DM",
        deal_value: "1500",
        pain_point: "",
        next_action: "",
      });
    }
  }

  async function handleLeadStage(id: number, stage: LeadStage) {
    const res = await fetch("/api/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, stage }),
    });
    if (res.ok) {
      const data = await res.json();
      setLeads((prev) => prev.map((l) => (l.id === id ? data.lead : l)));
    }
  }

  async function handleDeleteLead(id: number) {
    const res = await fetch(`/api/leads?id=${id}`, { method: "DELETE" });
    if (res.ok) setLeads((prev) => prev.filter((l) => l.id !== id));
  }

  // Content handlers
  async function handleCreateContent(e: React.FormEvent) {
    e.preventDefault();
    if (!newContent.title.trim()) return;
    const res = await fetch("/api/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newContent, status: "Idea" }),
    });
    if (res.ok) {
      const data = await res.json();
      setContent((prev) => [data.item, ...prev]);
      setNewContent({
        title: "",
        format: "Reel",
        platform: "Instagram",
        hook: "",
        scheduled_date: "",
      });
    }
  }

  async function handleContentStatus(id: number, status: ContentStatus) {
    const res = await fetch("/api/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      const data = await res.json();
      setContent((prev) => prev.map((c) => (c.id === id ? data.item : c)));
    }
  }

  async function handleDeleteContent(id: number) {
    const res = await fetch(`/api/content?id=${id}`, { method: "DELETE" });
    if (res.ok) setContent((prev) => prev.filter((c) => c.id !== id));
  }

  // Project handlers
  async function handleCreateProject(e: React.FormEvent) {
    e.preventDefault();
    if (!newProject.client_name.trim() || !newProject.project_name.trim()) return;
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newProject, status: "Onboarding" }),
    });
    if (res.ok) {
      const data = await res.json();
      setProjects((prev) => [data.project, ...prev]);
      setNewProject({ client_name: "", project_name: "", due_date: "", notes: "" });
    }
  }

  async function handleToggleMilestone(project: Project, milestoneId: string) {
    const nextMilestones = project.milestones.map((m) =>
      m.id === milestoneId ? { ...m, done: !m.done } : m
    );
    const res = await fetch("/api/projects", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: project.id, milestones: nextMilestones }),
    });
    if (res.ok) {
      const data = await res.json();
      setProjects((prev) => prev.map((p) => (p.id === project.id ? data.project : p)));
    }
  }

  async function handleProjectStatus(id: number, status: ProjectStatus) {
    const res = await fetch("/api/projects", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      const data = await res.json();
      setProjects((prev) => prev.map((p) => (p.id === id ? data.project : p)));
    }
  }

  async function handleDeleteProject(id: number) {
    const res = await fetch(`/api/projects?id=${id}`, { method: "DELETE" });
    if (res.ok) setProjects((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/brand/aeclipse-logo-dark.png`}
              alt="AEclipse Creative Agency"
              width={40}
              height={40}
              className="h-10 w-10 rounded-lg border border-zinc-700/80 object-cover shadow-lg shadow-red-500/10"
            />
            <div>
              <h1 className="text-base sm:text-lg font-semibold tracking-tight text-zinc-50">
                AEclipse Creative Agency
              </h1>
              <p className="text-xs text-zinc-400">
                Where Business Strategy Meets AI Execution · 3D Shorts &amp; AI Studio
              </p>
            </div>
          </div>

          <nav className="flex items-center gap-1.5 bg-zinc-900/90 p-1 rounded-xl border border-zinc-800">
            {[
              { id: "studio", label: "AI Studio", icon: Sparkles },
              { id: "leads", label: "Outreach & Leads", icon: Users },
              { id: "content", label: "Content Studio", icon: Film },
              { id: "projects", label: "Client Delivery", icon: Briefcase },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer ${
                    active
                      ? "bg-zinc-100 text-zinc-950 shadow-sm"
                      : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* KPI Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <p className="text-xs text-zinc-400">Active Pipeline (BDT)</p>
            <p className="text-2xl font-bold text-amber-400 mt-1">
              ৳{stats.pipeline.toLocaleString()}
            </p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <p className="text-xs text-zinc-400">Open Leads</p>
            <p className="text-2xl font-bold text-zinc-100 mt-1">{stats.activeLeads}</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <p className="text-xs text-zinc-400">Content In Pipeline</p>
            <p className="text-2xl font-bold text-zinc-100 mt-1">{stats.readyContent}</p>
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
            <p className="text-xs text-zinc-400">Active Client Projects</p>
            <p className="text-2xl font-bold text-emerald-400 mt-1">{stats.activeProjects}</p>
          </div>
        </section>

        {/* Tab 1: AI Studio */}
        {activeTab === "studio" && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  Run Agency Workflow
                </h2>
                <span className="text-[11px] text-zinc-400">SQLite + Local/LLM Engine</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {AGENT_TASKS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setAgentTask(t.id)}
                    className={`text-left p-2.5 rounded-xl border transition cursor-pointer ${
                      agentTask === t.id
                        ? "border-amber-400/70 bg-amber-400/10 text-zinc-100"
                        : "border-zinc-800 bg-zinc-950/60 text-zinc-400 hover:border-zinc-700"
                    }`}
                  >
                    <div className="text-xs font-medium text-zinc-100">{t.label}</div>
                    <div className="text-[11px] text-zinc-400 mt-0.5 line-clamp-1">{t.desc}</div>
                  </button>
                ))}
              </div>

              <form onSubmit={handleRunAgent} className="space-y-3 pt-1">
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">
                    Target / Client / Topic
                  </label>
                  <input
                    value={agentTarget}
                    onChange={(e) => setAgentTarget(e.target.value)}
                    placeholder="e.g. Luma Skincare, or 3-Second Hook Formula"
                    className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-amber-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs text-zinc-400 mb-1">
                    Context / Pain Point / Brief
                  </label>
                  <textarea
                    value={agentContext}
                    onChange={(e) => setAgentContext(e.target.value)}
                    rows={3}
                    placeholder="e.g. Great product visuals, weak Reels retention, needs 30-day launch sprint"
                    className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:border-amber-400"
                  />
                </div>
                <button
                  type="submit"
                  disabled={agentRunning}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-semibold text-sm py-2.5 transition cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {agentRunning ? "Generating..." : "Generate Deliverable"}
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-zinc-400" />
                  <h2 className="text-sm font-semibold text-zinc-100">Generated Deliverable</h2>
                  {agentMode && (
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300">
                      {agentMode === "live_llm" ? "Live LLM" : "AEclipse Engine"}
                    </span>
                  )}
                </div>
                <button
                  onClick={copyOutput}
                  disabled={!agentOutput}
                  className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-lg border border-zinc-800 hover:bg-zinc-800 text-zinc-300 disabled:opacity-40 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
              <pre className="flex-1 min-h-[300px] whitespace-pre-wrap rounded-xl bg-zinc-950 border border-zinc-800/80 p-4 text-sm text-zinc-200 font-sans leading-relaxed overflow-auto">
                {agentOutput ||
                  "Select a workflow on the left, enter a client or topic, and click Generate Deliverable.\n\nTip: Add GEMINI_API_KEY or OPENAI_API_KEY in .env.local anytime to switch from the built-in AEclipse template engine to live LLM generation."}
              </pre>
            </div>
          </section>
        )}

        {/* Tab 2: Outreach & Leads */}
        {activeTab === "leads" && (
          <section className="space-y-5">
            <form
              onSubmit={handleCreateLead}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3"
            >
              <input
                value={newLead.name}
                onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                placeholder="Contact Name *"
                className="rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm"
                required
              />
              <input
                value={newLead.company}
                onChange={(e) => setNewLead({ ...newLead, company: e.target.value })}
                placeholder="Brand / Company *"
                className="rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm"
                required
              />
              <input
                value={newLead.channel}
                onChange={(e) => setNewLead({ ...newLead, channel: e.target.value })}
                placeholder="Channel (e.g. IG DM)"
                className="rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm"
              />
              <input
                type="number"
                value={newLead.deal_value}
                onChange={(e) => setNewLead({ ...newLead, deal_value: e.target.value })}
                placeholder="Value (BDT)"
                className="rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm"
              />
              <input
                value={newLead.pain_point}
                onChange={(e) => setNewLead({ ...newLead, pain_point: e.target.value })}
                placeholder="Key Pain Point"
                className="rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="flex items-center justify-center gap-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-sm py-2 px-3 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Lead
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {leads.map((lead) => (
                <div
                  key={lead.id}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-zinc-100">{lead.name}</h3>
                        <p className="text-xs text-zinc-400">
                          {lead.company} · {lead.channel}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-amber-400">
                        ৳{lead.deal_value.toLocaleString()}
                      </span>
                    </div>
                    {lead.pain_point && (
                      <p className="text-xs text-zinc-300 bg-zinc-950/70 rounded-lg p-2.5 border border-zinc-800/70">
                        {lead.pain_point}
                      </p>
                    )}
                    {lead.next_action && (
                      <p className="text-[11px] text-zinc-400">Next: {lead.next_action}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-800/80">
                    <select
                      value={lead.stage}
                      onChange={(e) => handleLeadStage(lead.id, e.target.value as LeadStage)}
                      className="rounded-lg bg-zinc-950 border border-zinc-800 px-2 py-1 text-xs text-zinc-200"
                    >
                      {LEAD_STAGES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() =>
                          launchAgentWith(
                            "outreach_dm",
                            `${lead.name} (${lead.company})`,
                            lead.pain_point
                          )
                        }
                        className="text-[11px] px-2 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-200 cursor-pointer"
                      >
                        DM
                      </button>
                      <button
                        onClick={() =>
                          launchAgentWith(
                            "proposal",
                            `${lead.company} (${lead.name})`,
                            lead.pain_point
                          )
                        }
                        className="text-[11px] px-2 py-1 rounded-md bg-amber-400/15 hover:bg-amber-400/25 text-amber-300 cursor-pointer"
                      >
                        Proposal
                      </button>
                      <button
                        onClick={() => handleDeleteLead(lead.id)}
                        className="p-1 text-zinc-500 hover:text-rose-400 cursor-pointer"
                        title="Delete lead"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tab 3: Content Studio */}
        {activeTab === "content" && (
          <section className="space-y-5">
            <form
              onSubmit={handleCreateContent}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3"
            >
              <input
                value={newContent.title}
                onChange={(e) => setNewContent({ ...newContent, title: e.target.value })}
                placeholder="Content Title *"
                className="lg:col-span-2 rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm"
                required
              />
              <select
                value={newContent.format}
                onChange={(e) =>
                  setNewContent({ ...newContent, format: e.target.value as ContentFormat })
                }
                className="rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm"
              >
                <option value="Reel">Reel</option>
                <option value="Carousel">Carousel</option>
                <option value="Caption">Caption</option>
                <option value="Case Study">Case Study</option>
              </select>
              <select
                value={newContent.platform}
                onChange={(e) =>
                  setNewContent({ ...newContent, platform: e.target.value as ContentPlatform })
                }
                className="rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm"
              >
                <option value="Instagram">Instagram</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="TikTok">TikTok</option>
                <option value="YouTube Shorts">YouTube Shorts</option>
              </select>
              <input
                value={newContent.hook}
                onChange={(e) => setNewContent({ ...newContent, hook: e.target.value })}
                placeholder="Hook / Angle"
                className="rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="flex items-center justify-center gap-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-sm py-2 px-3 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Content
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {content.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-amber-400 font-medium">
                          {item.format} · {item.platform}
                        </span>
                        <h3 className="font-semibold text-zinc-100 mt-0.5">{item.title}</h3>
                      </div>
                      {item.scheduled_date && (
                        <span className="text-[11px] text-zinc-400">{item.scheduled_date}</span>
                      )}
                    </div>
                    {item.hook && (
                      <p className="text-xs text-zinc-300">
                        <span className="text-zinc-500">Hook:</span> {item.hook}
                      </p>
                    )}
                    {item.script && (
                      <pre className="text-xs text-zinc-400 whitespace-pre-wrap bg-zinc-950/70 rounded-lg p-2.5 border border-zinc-800/70 font-sans">
                        {item.script}
                      </pre>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-zinc-800/80">
                    <select
                      value={item.status}
                      onChange={(e) =>
                        handleContentStatus(item.id, e.target.value as ContentStatus)
                      }
                      className="rounded-lg bg-zinc-950 border border-zinc-800 px-2 py-1 text-xs text-zinc-200"
                    >
                      {CONTENT_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          launchAgentWith(
                            item.format === "Carousel" ? "carousel" : "reel_script",
                            item.title,
                            item.hook || `${item.format} for ${item.platform}`
                          )
                        }
                        className="text-[11px] px-2.5 py-1 rounded-md bg-amber-400/15 hover:bg-amber-400/25 text-amber-300 cursor-pointer flex items-center gap-1"
                      >
                        <Layers className="w-3 h-3" /> Script
                      </button>
                      <button
                        onClick={() => handleDeleteContent(item.id)}
                        className="p-1 text-zinc-500 hover:text-rose-400 cursor-pointer"
                        title="Delete content"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tab 4: Client Delivery */}
        {activeTab === "projects" && (
          <section className="space-y-5">
            <form
              onSubmit={handleCreateProject}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
            >
              <input
                value={newProject.client_name}
                onChange={(e) => setNewProject({ ...newProject, client_name: e.target.value })}
                placeholder="Client Name *"
                className="rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm"
                required
              />
              <input
                value={newProject.project_name}
                onChange={(e) => setNewProject({ ...newProject, project_name: e.target.value })}
                placeholder="Project Scope *"
                className="rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm"
                required
              />
              <input
                type="date"
                value={newProject.due_date}
                onChange={(e) => setNewProject({ ...newProject, due_date: e.target.value })}
                className="rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm text-zinc-300"
              />
              <input
                value={newProject.notes}
                onChange={(e) => setNewProject({ ...newProject, notes: e.target.value })}
                placeholder="Delivery Notes"
                className="rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="flex items-center justify-center gap-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-sm py-2 px-3 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Add Project
              </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 space-y-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs text-amber-400 font-medium">{proj.client_name}</p>
                      <h3 className="font-semibold text-zinc-100 text-base">{proj.project_name}</h3>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold text-emerald-400">{proj.progress}%</span>
                      {proj.due_date && (
                        <p className="text-[11px] text-zinc-400">Due {proj.due_date}</p>
                      )}
                    </div>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full bg-emerald-400 transition-all"
                      style={{ width: `${proj.progress}%` }}
                    />
                  </div>

                  <div className="space-y-1.5">
                    {proj.milestones.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handleToggleMilestone(proj, m.id)}
                        className="w-full flex items-center gap-2 text-left text-xs py-1 px-2 rounded-lg hover:bg-zinc-800/50 cursor-pointer"
                      >
                        {m.done ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-zinc-600 shrink-0" />
                        )}
                        <span className={m.done ? "line-through text-zinc-500" : "text-zinc-200"}>
                          {m.title}
                        </span>
                      </button>
                    ))}
                  </div>

                  {proj.notes && <p className="text-xs text-zinc-400">{proj.notes}</p>}

                  <div className="flex items-center justify-between pt-2 border-t border-zinc-800/80">
                    <select
                      value={proj.status}
                      onChange={(e) =>
                        handleProjectStatus(proj.id, e.target.value as ProjectStatus)
                      }
                      className="rounded-lg bg-zinc-950 border border-zinc-800 px-2 py-1 text-xs text-zinc-200"
                    >
                      {PROJECT_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() =>
                          launchAgentWith(
                            "onboarding_pack",
                            `${proj.client_name} — ${proj.project_name}`,
                            proj.notes
                          )
                        }
                        className="text-[11px] px-2 py-1 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-200 cursor-pointer"
                      >
                        Onboarding
                      </button>
                      <button
                        onClick={() =>
                          launchAgentWith(
                            "weekly_update",
                            `${proj.client_name} (${proj.project_name})`,
                            proj.notes || `Progress at ${proj.progress}%`
                          )
                        }
                        className="text-[11px] px-2 py-1 rounded-md bg-emerald-400/15 hover:bg-emerald-400/25 text-emerald-300 cursor-pointer"
                      >
                        Weekly Update
                      </button>
                      <button
                        onClick={() => handleDeleteProject(proj.id)}
                        className="p-1 text-zinc-500 hover:text-rose-400 cursor-pointer"
                        title="Delete project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {loading && (
          <p className="text-xs text-zinc-500 text-center py-4">Loading agency workspace...</p>
        )}
      </main>
    </div>
  );
}
