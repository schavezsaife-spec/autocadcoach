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

const idSchema = z.object({ id: z.string().min(1).max(64) });

/** Members-only lesson body. The auth middleware rejects signed-out callers. */
export const getMemberLesson = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => idSchema.parse(d))
  .handler(async ({ data }) => {
    const body = memberLessonBodies[data.id];
    if (!body) return null;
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
  .handler(async ({ data }) => {
    const steps = memberProjectSteps[data.id];
    if (!steps) return null;
    return { steps, stepsEs: memberProjectsEs[data.id]?.steps ?? null };
  });
