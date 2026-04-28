/**
 * SummariesSection (client)
 *
 * Top-level history view on the dashboard. Owns:
 *   - search query
 *   - project filter ("all" | "unfiled" | <projectId>)
 *   - archived toggle
 *   - which summary is currently expanded
 *   - optimistic state for delete / archive / move-to-project actions
 *
 * Inputs: initial summaries + projects from the server.
 * Outputs: <section>.
 *
 * Dependencies: server actions in @/app/[locale]/dashboard/actions, ui primitives.
 */
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Archive, Filter, Search } from "lucide-react";
import { SummaryView } from "@/components/summarizer/summary-view";
import { CardActions } from "./card-actions";
import { NewProjectForm } from "./new-project-form";
import {
  assignToProjectAction,
  deleteProjectAction,
  deleteSummaryAction,
  setArchivedAction,
} from "@/app/[locale]/dashboard/actions";
import { useLocale, useT } from "@/lib/i18n/provider";
import type { Project, SavedSummary } from "@/types/account";
import type { SummarizeSuccess } from "@/types/summary";
import { cn } from "@/lib/utils";

type ProjectFilter = "all" | "unfiled" | string;

interface Props {
  initialSummaries: SavedSummary[];
  initialProjects: Project[];
}

export function SummariesSection({
  initialSummaries,
  initialProjects,
}: Props) {
  const t = useT();
  const locale = useLocale();
  const [summaries, setSummaries] = useState<SavedSummary[]>(initialSummaries);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [search, setSearch] = useState("");
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>("all");
  const [showArchived, setShowArchived] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  /* Re-sync local state from props when the server pushes new data —
   * fires after the dashboard `router.refresh()` that follows a fresh
   * /api/summarize success, so the new summary appears in "Tus
   * resúmenes" without a manual reload. Render-time setState (with a
   * tracked-prev guard) is the pattern React recommends for "reset
   * when the input changes". */
  const [seenSummaries, setSeenSummaries] = useState(initialSummaries);
  if (seenSummaries !== initialSummaries) {
    setSeenSummaries(initialSummaries);
    setSummaries(initialSummaries);
  }
  const [seenProjects, setSeenProjects] = useState(initialProjects);
  if (seenProjects !== initialProjects) {
    setSeenProjects(initialProjects);
    setProjects(initialProjects);
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return summaries.filter((s) => {
      if (Boolean(s.archived) !== showArchived) return false;
      if (projectFilter === "unfiled" && s.projectId) return false;
      if (
        projectFilter !== "all" &&
        projectFilter !== "unfiled" &&
        s.projectId !== projectFilter
      )
        return false;
      if (q) {
        const hay = [
          s.summary.title,
          s.summary.shortSummary,
          s.meta.title,
          ...s.summary.topics,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [summaries, showArchived, projectFilter, search]);

  /* Counts per filter */
  const counts = useMemo(() => {
    const active = summaries.filter((s) => !s.archived);
    const archived = summaries.filter((s) => s.archived);
    const unfiled = active.filter((s) => !s.projectId).length;
    const byProject: Record<string, number> = {};
    for (const s of active) {
      if (s.projectId) byProject[s.projectId] = (byProject[s.projectId] ?? 0) + 1;
    }
    return {
      active: active.length,
      archived: archived.length,
      unfiled,
      byProject,
    };
  }, [summaries]);

  /* ---------- mutations (optimistic) ---------- */

  async function deleteSummary(id: string) {
    const prev = summaries;
    setSummaries((s) => s.filter((x) => x.id !== id));
    if (expandedId === id) setExpandedId(null);
    const res = await deleteSummaryAction(id);
    if (res.error) setSummaries(prev);
  }

  async function archiveSummary(id: string, next: boolean) {
    const prev = summaries;
    setSummaries((s) =>
      s.map((x) => (x.id === id ? { ...x, archived: next } : x))
    );
    const res = await setArchivedAction(id, next);
    if (res.error) setSummaries(prev);
  }

  async function assignSummary(id: string, projectId: string | null) {
    const prev = summaries;
    setSummaries((s) =>
      s.map((x) => (x.id === id ? { ...x, projectId } : x))
    );
    const res = await assignToProjectAction(id, projectId);
    if (res.error) setSummaries(prev);
  }

  async function removeProject(id: string) {
    const prev = projects;
    setProjects((p) => p.filter((x) => x.id !== id));
    setSummaries((s) =>
      s.map((x) => (x.projectId === id ? { ...x, projectId: null } : x))
    );
    if (projectFilter === id) setProjectFilter("all");
    const res = await deleteProjectAction(id);
    if (res.error) setProjects(prev);
  }

  return (
    <div>
      {/* Filter bar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
        <div className="flex flex-1 items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-2">
          <Search className="h-4 w-4 shrink-0 text-foreground/45" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title, summary, topics…"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-foreground/40 outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowArchived((v) => !v)}
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-full border px-3 text-sm transition-colors",
              showArchived
                ? "border-[var(--acid)]/40 bg-[var(--acid)]/15 text-[var(--acid)]"
                : "border-white/10 bg-white/[0.03] text-foreground/75 hover:border-white/25 hover:text-foreground"
            )}
          >
            <Archive className="h-3.5 w-3.5" />
            Archive
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-70">
              {counts.archived}
            </span>
          </button>
          <NewProjectForm
            onCreated={(p) => {
              setProjects((prev) => [...prev, p]);
              setProjectFilter(p.id);
            }}
          />
        </div>
      </div>

      {/* Project chips */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
          <Filter className="mr-1 inline h-3 w-3" />
          Filter
        </span>
        <Chip
          active={projectFilter === "all"}
          onClick={() => setProjectFilter("all")}
          label="All"
          count={counts.active}
        />
        <Chip
          active={projectFilter === "unfiled"}
          onClick={() => setProjectFilter("unfiled")}
          label="Unfiled"
          count={counts.unfiled}
        />
        {projects.map((p) => (
          <ProjectChip
            key={p.id}
            project={p}
            active={projectFilter === p.id}
            onClick={() => setProjectFilter(p.id)}
            count={counts.byProject[p.id] ?? 0}
            onDelete={() => removeProject(p.id)}
          />
        ))}
      </div>

      {/* Stack — each saved summary as a full-width SummaryView */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-white/10 bg-white/[0.015] p-10 text-center">
          <p className="text-foreground/70">
            {showArchived
              ? "Nothing archived yet."
              : search
                ? "No summaries match your filters."
                : "You haven’t saved any summaries yet."}
          </p>
        </div>
      ) : (
        <ul className="mt-8 space-y-10">
          {filtered.map((s, i) => {
            const project = projects.find((p) => p.id === s.projectId);
            const summarizeSuccess: SummarizeSuccess = {
              ok: true,
              meta: s.meta,
              summary: s.summary,
              transcript: s.transcript,
              segments: s.segments ?? undefined,
              id: s.id,
              language: s.summary.language,
              translations: s.translations ?? {},
            };
            const num = `H · ${String(i + 1).padStart(2, "0")}`;
            return (
              <li
                key={s.id}
                className={s.archived ? "opacity-75" : undefined}
              >
                {/* Numbered editorial header */}
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/55">
                    {num} — {project ? project.name : "Unfiled"}
                  </span>
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/40"
                    suppressHydrationWarning
                  >
                    ·{" "}
                    {new Date(s.createdAt).toLocaleDateString(locale, {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  {project && (
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em]"
                      style={{
                        color: project.color,
                        borderColor: `${project.color}55`,
                      }}
                    >
                      <span
                        className="inline-block h-1.5 w-1.5 rounded-full"
                        style={{ background: project.color }}
                      />
                      {project.name}
                    </span>
                  )}
                  {s.archived && (
                    <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/65">
                      {t("dashboard.summary.archived")}
                    </span>
                  )}
                  <span className="h-px flex-1 bg-white/8" />
                  <CardActions
                    summary={s}
                    projects={projects}
                    onAssign={(pid) => assignSummary(s.id, pid)}
                    onArchive={(next) => archiveSummary(s.id, next)}
                    onDelete={() => deleteSummary(s.id)}
                  />
                </div>

                {/* Project color stripe + full SummaryView */}
                <div
                  className={cn(
                    "relative",
                    project && "rounded-[28px]"
                  )}
                >
                  {project && (
                    <span
                      aria-hidden
                      className="absolute -left-3 top-6 bottom-6 hidden w-1 rounded-full lg:block"
                      style={{ background: project.color }}
                    />
                  )}
                  <SummaryView
                    data={summarizeSuccess}
                    collapsible
                    collapsed={expandedId !== s.id}
                    onToggleCollapsed={() =>
                      setExpandedId(expandedId === s.id ? null : s.id)
                    }
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function Chip({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count?: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-8 items-center gap-2 rounded-full border px-3 text-xs transition-colors",
        active
          ? "border-white/30 bg-white/10 text-foreground"
          : "border-white/10 bg-white/[0.03] text-foreground/65 hover:border-white/25 hover:text-foreground"
      )}
    >
      {label}
      {typeof count === "number" && (
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/45">
          {count}
        </span>
      )}
    </button>
  );
}

function ProjectChip({
  project,
  active,
  onClick,
  count,
  onDelete,
}: {
  project: Project;
  active: boolean;
  onClick: () => void;
  count: number;
  onDelete: () => void;
}) {
  const t = useT();
  const ref = useRef<HTMLSpanElement>(null);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (!confirming) return;
    function onDocClick(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setConfirming(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setConfirming(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [confirming]);

  return (
    <span ref={ref} className="relative inline-flex">
      <span
        className={cn(
          "inline-flex h-8 items-center gap-2 rounded-full border pl-2.5 pr-1 text-xs transition-colors",
          active
            ? "bg-white/10 text-foreground"
            : "bg-white/[0.03] text-foreground/75 hover:text-foreground"
        )}
        style={{
          borderColor: active ? `${project.color}88` : `${project.color}55`,
        }}
      >
        <button
          type="button"
          onClick={onClick}
          className="inline-flex items-center gap-2"
        >
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: project.color }}
          />
          {project.name}
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/45">
            {count}
          </span>
        </button>
        <button
          type="button"
          aria-label={`${t("action.delete")} ${project.name}`}
          onClick={(e) => {
            e.stopPropagation();
            setConfirming((v) => !v);
          }}
          className="ml-1 inline-flex h-5 w-5 items-center justify-center rounded-full text-foreground/45 hover:bg-white/10 hover:text-foreground"
        >
          ×
        </button>
      </span>

      <AnimatePresence>
        {confirming && (
          <motion.div
            role="dialog"
            aria-label={`Delete project ${project.name}`}
            initial={{ opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 top-full z-50 mt-2 w-64 origin-top-left rounded-2xl border border-white/10 bg-[var(--ink-1)]/95 p-4 backdrop-blur-xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-rose-300">
              {t("dashboard.project.delete.title")}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-foreground/70">
              {t("dashboard.project.delete.body")}
            </p>
            <div className="mt-4 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="rounded-full px-3 py-1.5 text-xs text-foreground/70 hover:text-foreground"
              >
                {t("action.cancel")}
              </button>
              <button
                type="button"
                onClick={() => {
                  onDelete();
                  setConfirming(false);
                }}
                className="rounded-full bg-rose-500 px-3 py-1.5 text-xs font-medium text-white hover:brightness-110"
              >
                {t("action.delete")}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
