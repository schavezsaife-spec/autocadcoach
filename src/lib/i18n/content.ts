// Hooks that return lesson/project/quiz/troubleshooting content in the
// user's active language, falling back field-by-field to English when a
// Spanish translation is missing.

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getMemberLesson, getMemberProject } from "@/lib/member-content.functions";
import { useTranslation } from "react-i18next";
import {
  lessons as lessonsEn,
  projects as projectsEn,
  lessonQuizzes as lessonQuizzesEn,
  troubleshooting as troubleshootingEn,
  type Lesson,
  type Project,
  type LessonQuizQ,
  type TroubleshootItem,
} from "@/lib/coach-data";
import {
  lessonsEs,
  projectsEs,
  richLessonsEs,
  lessonQuizzesEs,
  troubleshootingEs,
  mergeLesson,
  mergeProject,
  mergeQuiz,
} from "@/lib/coach-data.es";
import {
  useLessonImages,
  pickLocalizedImages,
  getBaseImageSlot,
  ES_SUFFIX,
  type LessonImageMap,
} from "@/lib/lesson-images";

function activeLang(lng: string | undefined): "en" | "es" {
  return (lng ?? "en").startsWith("es") ? "es" : "en";
}

export function useActiveLanguage(): "en" | "es" {
  const { i18n } = useTranslation();
  return activeLang(i18n.language);
}

export function useLocalizedLessons(): Lesson[] {
  const lang = useActiveLanguage();
  return useMemo(() => {
    if (lang === "en") return lessonsEn;
    return lessonsEn.map((l) => mergeLesson(l, lessonsEs[l.id], richLessonsEs[l.id]));
  }, [lang]);
}

export function useLocalizedLesson(id: string): Lesson | undefined {
  const list = useLocalizedLessons();
  return list.find((l) => l.id === id);
}

export function useLocalizedProjects(): Project[] {
  const lang = useActiveLanguage();
  return useMemo(() => {
    if (lang === "en") return projectsEn;
    return projectsEn.map((p) => mergeProject(p, projectsEs[p.id]));
  }, [lang]);
}

export function useLocalizedProject(id: string): Project | undefined {
  const list = useLocalizedProjects();
  return list.find((p) => p.id === id);
}

export function useLocalizedLessonQuiz(id: string): LessonQuizQ[] {
  const lang = useActiveLanguage();
  return useMemo(() => {
    const base = lessonQuizzesEn[id] ?? [];
    if (lang === "en") return base;
    return mergeQuiz(base, lessonQuizzesEs[id]);
  }, [lang, id]);
}

export function useLocalizedTroubleshooting(): TroubleshootItem[] {
  const lang = useActiveLanguage();
  return useMemo(() => {
    if (lang === "en") return troubleshootingEn;
    return troubleshootingEn.map((t, i) => {
      const es = troubleshootingEs[i];
      if (!es) return t;
      return {
        title: es.title ?? t.title,
        cause: es.cause ?? t.cause,
        fix: es.fix ?? t.fix,
      };
    });
  }, [lang]);
}

/**
 * Language-aware view of the uploaded lesson image map. Base slot keys
 * (`step:0`, `visual`, `before`, …) resolve to the Spanish upload when the
 * active language is Spanish AND a Spanish image exists; otherwise they
 * transparently fall back to the English image.
 */
export function useLocalizedLessonImages(lessonId: string): LessonImageMap {
  const lang = useActiveLanguage();
  const raw = useLessonImages(lessonId);
  return useMemo(() => {
    if (import.meta.env.DEV && lang === "es") {
      const missing = [...new Set(Object.keys(raw).map(getBaseImageSlot))]
        .filter((base) => !raw[`${base}${ES_SUFFIX}`])
        .sort();
      if (missing.length) {
        console.warn(
          `[i18n/images] lesson "${lessonId}" is missing Spanish images for: ${missing.join(", ")} — falling back to English.`,
        );
      }
    }
    return pickLocalizedImages(raw, lang);
  }, [raw, lang, lessonId]);
}

/**
 * Full lesson for the viewer. Members-only lessons ship to the browser
 * without their body; it is fetched from the server for signed-in users.
 */
export function useFullLesson(id: string, isMember: boolean, signedIn: boolean, progressKey = "") {
  const lang = useActiveLanguage();
  const meta = useLocalizedLesson(id);
  const freeQuiz = useLocalizedLessonQuiz(id);
  const fetchLesson = useServerFn(getMemberLesson);
  const q = useQuery({
    queryKey: ["member-lesson", id, progressKey],
    queryFn: () => fetchLesson({ data: { id } }),
    enabled: isMember && signedIn,
    staleTime: Infinity,
    // A just-earned unlock may not be saved yet; re-ask briefly while locked.
    refetchInterval: (query) => (query.state.data === null ? 3000 : false),
  });
  return useMemo(() => {
    if (!isMember || !meta) return { lesson: meta, quiz: freeQuiz, pending: false, failed: false };
    const d = q.data;
    if (!d) return { lesson: meta, quiz: [] as LessonQuizQ[], pending: q.isLoading, failed: q.isError };
    const base = lessonsEn.find((l) => l.id === id);
    let full: Lesson = { ...(base ?? meta), ...d.body };
    let quiz = d.quiz;
    if (lang === "es") {
      full = mergeLesson(full, { ...lessonsEs[id], ...(d.es ?? {}) }, d.richEs ?? undefined);
      quiz = mergeQuiz(quiz, d.quizEs ?? undefined);
    }
    return { lesson: full, quiz, pending: false, failed: false };
  }, [isMember, meta, freeQuiz, q.data, q.isLoading, q.isError, lang, id]);
}

/** Full project for the viewer; members-only steps come from the server. */
export function useFullProject(id: string, isMember: boolean, signedIn: boolean, progressKey = "") {
  const lang = useActiveLanguage();
  const meta = useLocalizedProject(id);
  const fetchProject = useServerFn(getMemberProject);
  const q = useQuery({
    queryKey: ["member-project", id, progressKey],
    queryFn: () => fetchProject({ data: { id } }),
    enabled: isMember && signedIn,
    staleTime: Infinity,
    // A just-earned unlock may not be saved yet; re-ask briefly while locked.
    refetchInterval: (query) => (query.state.data === null ? 3000 : false),
  });
  return useMemo(() => {
    if (!isMember || !meta) return { project: meta, pending: false, failed: false };
    const d = q.data;
    if (!d) return { project: meta, pending: q.isLoading, failed: q.isError };
    const steps = lang === "es" && d.stepsEs ? d.stepsEs : d.steps;
    return { project: { ...meta, steps }, pending: false, failed: false };
  }, [isMember, meta, q.data, q.isLoading, q.isError, lang]);
}
