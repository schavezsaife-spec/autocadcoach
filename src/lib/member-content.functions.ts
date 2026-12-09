import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import {
  memberLessonBodies,
  memberLessonQuizzes,
  memberProjectSteps,
  memberLessonsEs,
  memberProjectsEs,
  memberRichLessonsEs,
  memberLessonQuizzesEs,
} from "./member-content.server";

import { lessons } from "./coach-data";
import { isProjectUnlocked, projectRewardXp } from "./project-unlocks";

type AuthedSupabase = { from: (t: "user_progress") => any };

/** Loads the caller's saved progress (row-level security limits it to their own row). */
async function loadProgress(supabase: AuthedSupabase, userId: string) {
  const { data } = await supabase
    .from("user_progress")
    .select("completed_lessons, completed_projects")
    .eq("user_id", userId)
    .maybeSingle();
  const toIds = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
  const completedLessons = toIds(data?.completed_lessons);
  const completedProjects = toIds(data?.completed_projects);
  const xp =
    completedLessons.reduce((sum, id) => sum + (lessons.find((l) => l.id === id)?.xp ?? 0), 0) +
    projectRewardXp(completedProjects);
  return { completedLessons, completedProjects, xp };
}

/** Same rule as the lesson page: a lesson opens once the previous one is complete. */
function isLessonOpen(id: string, completedLessons: string[]): boolean {
  const idx = lessons.findIndex((l) => l.id === id);
  if (idx <= 0) return true;
  const prev = lessons[idx - 1];
  return !!prev && completedLessons.includes(prev.id);
}

const idSchema = z.object({ id: z.string().min(1).max(64) });

/** Members-only lesson body. The auth middleware rejects signed-out callers. */
export const getMemberLesson = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => idSchema.parse(d))
  .handler(async ({ data, context }) => {
    const body = memberLessonBodies[data.id];
    if (!body) return null;
    const progress = await loadProgress(context.supabase as unknown as AuthedSupabase, context.userId);
    if (!isLessonOpen(data.id, progress.completedLessons)) return null;
    return {
      body,
      quiz: memberLessonQuizzes[data.id] ?? [],
      es: memberLessonsEs[data.id] ?? null,
      richEs: memberRichLessonsEs[data.id] ?? null,
      quizEs: memberLessonQuizzesEs[data.id] ?? null,
    };
  });

/** Members-only project steps. The auth middleware rejects signed-out callers. */
export const getMemberProject = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => idSchema.parse(d))
  .handler(async ({ data, context }) => {
    const steps = memberProjectSteps[data.id];
    if (!steps) return null;
    const progress = await loadProgress(context.supabase as unknown as AuthedSupabase, context.userId);
    if (!isProjectUnlocked(data.id, progress)) return null;
    return { steps, stepsEs: memberProjectsEs[data.id]?.steps ?? null };
  });
