/**
 * NewProjectForm (client)
 *
 * Inline collapsible form to create a project. Pick a name + a colour
 * from the brand palette, click Create. Calls createProjectAction and
 * propagates the resulting project to the parent.
 *
 * Inputs: onCreated(project).
 * Outputs: <div>.
 */
"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createProjectAction } from "@/app/[locale]/dashboard/actions";
import { useT } from "@/lib/i18n/provider";
import { PROJECT_COLORS, type Project } from "@/types/account";

interface Props {
  onCreated: (project: Project) => void;
}

export function NewProjectForm({ onCreated }: Props) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [color, setColor] = useState(PROJECT_COLORS[0].id);
  const [error, setError] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const [pending, setPending] = useState(false);

  function reset() {
    setName("");
    setColor(PROJECT_COLORS[0].id);
    setError(null);
    setOpen(false);
  }

  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    if (!name.trim()) return;
    setError(null);
    setPending(true);
    startTransition(async () => {
      const res = await createProjectAction(name, color);
      setPending(false);
      if (res.error || !res.project) {
        setError(res.error ?? "Couldn't create project.");
        return;
      }
      onCreated(res.project);
      reset();
    });
  }

  return (
    <div className="relative">
      {!open ? (
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => setOpen(true)}
        >
          <Plus className="h-3.5 w-3.5" />
          {t("dashboard.project.new")}
        </Button>
      ) : (
        <AnimatePresence>
          <motion.form
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            onSubmit={submit}
            className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 pl-3"
          >
            <input
              autoFocus
              type="text"
              maxLength={40}
              placeholder={t("dashboard.project.placeholder")}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="min-w-0 flex-1 bg-transparent text-sm text-foreground placeholder:text-foreground/40 outline-none"
            />
            <div className="flex items-center gap-1">
              {PROJECT_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={c.label}
                  onClick={() => setColor(c.id)}
                  className={
                    "h-6 w-6 rounded-full border transition-transform " +
                    (color === c.id
                      ? "border-white/80 scale-110"
                      : "border-transparent hover:scale-105")
                  }
                  style={{ background: c.hex }}
                />
              ))}
            </div>
            <Button
              type="submit"
              size="sm"
              variant="acid"
              disabled={pending || !name.trim()}
            >
              {pending ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                t("dashboard.project.create")
              )}
            </Button>
            <button
              type="button"
              onClick={reset}
              aria-label={t("action.cancel")}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-foreground/55 hover:bg-white/5 hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
            {error && (
              <span className="ml-auto text-[11px] text-rose-300">{error}</span>
            )}
          </motion.form>
        </AnimatePresence>
      )}
    </div>
  );
}
