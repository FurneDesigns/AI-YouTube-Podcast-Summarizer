/**
 * Dashboard server actions
 *
 * Authenticated mutations for saved summaries (delete / archive / move
 * to project) and for the user's projects (create / delete / rename).
 *
 * Inputs: action arguments.
 * Outputs: { ok } | { error }, plus a revalidatePath("/dashboard").
 *
 * Dependencies: lib/auth, lib/db/store.
 */
"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth/current-user";
import {
  createProject,
  deleteProject,
  deleteSummary,
  renameProject,
  setSummaryArchived,
  setSummaryProject,
} from "@/lib/db/store";
import { PROJECT_COLORS, type Project } from "@/types/account";

interface BasicResult {
  ok?: boolean;
  error?: string;
}

const projectColorIds = new Set(PROJECT_COLORS.map((c) => c.id));

/* ---------- Summaries ---------- */

export async function deleteSummaryAction(
  summaryId: string
): Promise<BasicResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "UNAUTHENTICATED" };
  await deleteSummary(summaryId, user.id);
  revalidatePath("/dashboard");
  return { ok: true };
}

export async function setArchivedAction(
  summaryId: string,
  archived: boolean
): Promise<BasicResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "UNAUTHENTICATED" };
  await setSummaryArchived(summaryId, user.id, archived);
  revalidatePath("/dashboard");
  return { ok: true };
}

export async function assignToProjectAction(
  summaryId: string,
  projectId: string | null
): Promise<BasicResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "UNAUTHENTICATED" };
  await setSummaryProject(summaryId, user.id, projectId);
  revalidatePath("/dashboard");
  return { ok: true };
}

/* ---------- Projects ---------- */

const newProjectSchema = z.object({
  name: z.string().trim().min(1).max(40),
  color: z.string().trim().min(1),
});

export async function createProjectAction(
  name: string,
  color: string
): Promise<{ project?: Project; error?: string }> {
  const user = await getCurrentUser();
  if (!user) return { error: "UNAUTHENTICATED" };
  const parsed = newProjectSchema.safeParse({ name, color });
  if (!parsed.success) return { error: "INVALID" };
  const colorEntry = PROJECT_COLORS.find(
    (c) => c.id === parsed.data.color || c.hex === parsed.data.color
  );
  const colorHex = colorEntry?.hex ?? parsed.data.color;
  if (!colorEntry && !projectColorIds.has(parsed.data.color)) {
    // Allow either id or hex — just guard against arbitrary strings.
    if (!/^#[0-9a-fA-F]{6}$/.test(parsed.data.color))
      return { error: "INVALID_COLOR" };
  }
  const project = await createProject({
    userId: user.id,
    name: parsed.data.name,
    color: colorHex,
  });
  revalidatePath("/dashboard");
  return { project };
}

export async function deleteProjectAction(
  projectId: string
): Promise<BasicResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "UNAUTHENTICATED" };
  await deleteProject(projectId, user.id);
  revalidatePath("/dashboard");
  return { ok: true };
}

export async function renameProjectAction(
  projectId: string,
  name: string
): Promise<BasicResult> {
  const user = await getCurrentUser();
  if (!user) return { error: "UNAUTHENTICATED" };
  if (!name.trim()) return { error: "INVALID" };
  await renameProject(projectId, user.id, name);
  revalidatePath("/dashboard");
  return { ok: true };
}
