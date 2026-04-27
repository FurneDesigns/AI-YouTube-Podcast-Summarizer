/**
 * CardActions (client)
 *
 * Kebab-menu popover on a saved-summary card. Actions:
 *   - Move to project (submenu of user projects + Unfile)
 *   - Archive / Unarchive
 *   - Delete (with inline confirm)
 *
 * Inputs: summary, projects, onAssign/onArchive/onDelete handlers.
 * Outputs: <div>.
 */
"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Archive,
  ArchiveRestore,
  ChevronRight,
  FolderInput,
  MoreVertical,
  Trash2,
} from "lucide-react";
import { useT } from "@/lib/i18n/provider";
import type { Project, SavedSummary } from "@/types/account";

interface Props {
  summary: SavedSummary;
  projects: Project[];
  onAssign: (projectId: string | null) => Promise<void>;
  onArchive: (next: boolean) => Promise<void>;
  onDelete: () => Promise<void>;
}

export function CardActions({
  summary,
  projects,
  onAssign,
  onArchive,
  onDelete,
}: Props) {
  const t = useT();
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [submenu, setSubmenu] = useState<"none" | "project" | "delete">("none");

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) {
        setOpen(false);
        setSubmenu("none");
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        setSubmenu("none");
      }
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label={t("dashboard.summary.aria.actions")}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
          setSubmenu("none");
        }}
        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[var(--ink-0)]/70 text-foreground/75 backdrop-blur-md transition-colors hover:border-white/25 hover:text-foreground"
      >
        <MoreVertical className="h-4 w-4" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full z-50 mt-2 w-60 origin-top-right overflow-hidden rounded-2xl border border-white/10 bg-[var(--ink-1)]/95 backdrop-blur-xl shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]"
          >
            {submenu === "none" && (
              <ul>
                <li>
                  <button
                    type="button"
                    onClick={() => setSubmenu("project")}
                    className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm text-foreground/85 transition-colors hover:bg-white/5"
                  >
                    <span className="flex items-center gap-3">
                      <FolderInput className="h-4 w-4 text-foreground/55" />
                      {t("dashboard.summary.move")}
                    </span>
                    <ChevronRight className="h-3.5 w-3.5 text-foreground/40" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={async () => {
                      await onArchive(!summary.archived);
                      setOpen(false);
                    }}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-foreground/85 transition-colors hover:bg-white/5"
                  >
                    {summary.archived ? (
                      <>
                        <ArchiveRestore className="h-4 w-4 text-foreground/55" />
                        {t("dashboard.summary.unarchive")}
                      </>
                    ) : (
                      <>
                        <Archive className="h-4 w-4 text-foreground/55" />
                        {t("dashboard.summary.archive")}
                      </>
                    )}
                  </button>
                </li>
                <li className="border-t border-white/8">
                  <button
                    type="button"
                    onClick={() => setSubmenu("delete")}
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-rose-300 transition-colors hover:bg-rose-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                    {t("dashboard.summary.delete")}
                  </button>
                </li>
              </ul>
            )}

            {submenu === "project" && (
              <div>
                <p className="border-b border-white/8 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-foreground/45">
                  {t("dashboard.summary.move")}
                </p>
                <ul className="max-h-64 overflow-y-auto">
                  <li>
                    <button
                      type="button"
                      onClick={async () => {
                        await onAssign(null);
                        setOpen(false);
                      }}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-foreground/85 transition-colors hover:bg-white/5"
                    >
                      <span className="inline-block h-2.5 w-2.5 rounded-full border border-white/20" />
                      <span className="flex-1">{t("dashboard.filter.unfiled")}</span>
                      {!summary.projectId && (
                        <span className="text-[10px] text-foreground/45">·</span>
                      )}
                    </button>
                  </li>
                  {projects.map((p) => (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={async () => {
                          await onAssign(p.id);
                          setOpen(false);
                        }}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-foreground/85 transition-colors hover:bg-white/5"
                      >
                        <span
                          className="inline-block h-2.5 w-2.5 rounded-full"
                          style={{ background: p.color }}
                        />
                        <span className="flex-1 truncate">{p.name}</span>
                        {summary.projectId === p.id && (
                          <span className="text-[10px] text-[var(--acid)]">·</span>
                        )}
                      </button>
                    </li>
                  ))}
                  {projects.length === 0 && (
                    <li className="px-4 py-3 text-xs text-foreground/55">
                      {t("dashboard.summary.no_projects")}
                    </li>
                  )}
                </ul>
                <button
                  type="button"
                  onClick={() => setSubmenu("none")}
                  className="block w-full border-t border-white/8 px-4 py-2.5 text-left text-xs text-foreground/65 transition-colors hover:bg-white/5"
                >
                  ← {t("action.back")}
                </button>
              </div>
            )}

            {submenu === "delete" && (
              <div className="p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-rose-300">
                  {t("dashboard.summary.delete.title")}
                </p>
                <p className="mt-2 text-xs text-foreground/65">
                  {t("dashboard.summary.delete.body")}
                </p>
                <div className="mt-4 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSubmenu("none")}
                    className="rounded-full px-3 py-1.5 text-xs text-foreground/70 hover:text-foreground"
                  >
                    {t("action.cancel")}
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await onDelete();
                      setOpen(false);
                    }}
                    className="rounded-full bg-rose-500 px-3 py-1.5 text-xs font-medium text-white hover:brightness-110"
                  >
                    {t("action.delete")}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
