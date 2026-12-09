import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { lessons, type RichLesson } from "@/lib/coach-data";
import { useLocalizedLessons, useFullLesson } from "@/lib/i18n/content";
import { useTranslation } from "react-i18next";
import i18n from "@/lib/i18n";
import { useCoach } from "@/lib/coach-store";
import { type LessonImageMap, getLocalizedImageSlot } from "@/lib/lesson-images";
import { useLocalizedLessonImages, useActiveLanguage } from "@/lib/i18n/content";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Lightbox } from "@/components/coach/Lightbox";
import { SmartImage } from "@/components/coach/SmartImage";
import { ScreenshotCard } from "@/components/coach/ScreenshotCard";
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, AlertCircle, Target, Trophy, RotateCcw, XCircle, BookOpen, Compass, MapPin, ListChecks, Image as ImageIcon, Wrench, Dumbbell, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { GuestBanner, AuthRequiredAction } from "@/components/coach/AuthPrompt";
import { GuestContentGate } from "@/components/coach/GuestContentGate";
import { isLessonRestrictedForGuest, isMemberLesson } from "@/lib/access-config";
import { cn } from "@/lib/utils";

export type ActiveLightboxImage = { src: string; alt: string } | null;


export const Route = createFileRoute("/lessons/$id")({
  head: ({ params }) => {
    const lesson = lessons.find((l) => l.id === params.id);
    const url = `https://autocadcoach.lovable.app/lessons/${params.id}`;
    const title = lesson ? `${lesson.title} — DraftLab` : i18n.t("meta:lessonFallbackTitle");
    const description = lesson?.description ?? i18n.t("meta:lessonFallbackDesc");
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: lesson
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "LearningResource",
                name: lesson.title,
                headline: lesson.title,
                description: lesson.description,
                url,
                inLanguage: "en",
                educationalLevel: "Beginner",
                learningResourceType: "Lesson",
                teaches: lesson.tag,
                about: "AutoCAD",
                isPartOf: {
                  "@type": "Course",
                  name: "DraftLab",
                  url: "https://autocadcoach.lovable.app/lessons",
                },
                provider: {
                  "@type": "Organization",
                  name: "DraftLab",
                  url: "https://autocadcoach.lovable.app",
                },
              }),
            },
          ]
        : [],
    };
  },
  component: LessonViewer,
});

function LessonViewer() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const { state, set, completeLesson, passLessonQuiz, isUnlocked, hydrated } = useCoach();
  const { t } = useTranslation(["lessons", "common", "dashboard", "gate"]);
  const localizedList = useLocalizedLessons();
  const [lightbox, setLightbox] = useState<ActiveLightboxImage>(null);
  const isAuthed = state.profile.isAuthenticated;
  const uploadedImages = useLocalizedLessonImages(id);
  // Guests may navigate steps, but that navigation is never persisted.
  const [guestStep, setGuestStep] = useState<number>(0);

  // Always start a lesson at the top, regardless of previous scroll position
  // (dashboard, lesson list, prev/next nav, or a different lesson).
  useEffect(() => {
    const main = document.getElementById("main-scrollable-area");
    if (main) main.scrollTo({ top: 0, behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  const restricted = isLessonRestrictedForGuest(id, isAuthed);
  const { lesson, quiz: quizQuestions, pending: memberPending, failed: memberFailed } = useFullLesson(
    id,
    isMemberLesson(id),
    isAuthed,
    // Refetch when progress changes: the server only returns lessons the user has unlocked.
    state.completedLessons.join(","),
  );

  // Never flash protected content before the session is known.
  if (!hydrated) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 space-y-6 animate-pulse">
        <div className="h-6 w-40 rounded-lg bg-card border border-border" />
        <div className="h-10 w-3/4 rounded-lg bg-card border border-border" />
        <div className="h-64 rounded-2xl bg-card border border-border" />
      </div>
    );
  }

  if (memberPending) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 space-y-6 animate-pulse">
        <div className="h-6 w-40 rounded-lg bg-card border border-border" />
        <div className="h-10 w-3/4 rounded-lg bg-card border border-border" />
        <div className="h-64 rounded-2xl bg-card border border-border" />
      </div>
    );
  }

  if (!lesson || memberFailed) {
    return (
      <div className="p-10">
        <p>{t("lessons:notFound")}</p>
        <Link to="/lessons" className="text-primary underline">{t("lessons:backToLessons")}</Link>
      </div>
    );
  }

  if (isAuthed && !isUnlocked(lesson.id)) {
    return (
      <div className="max-w-2xl mx-auto p-10 pb-24 md:pb-10 text-center">
        <h1 className="text-2xl font-bold">{t("lessons:locked")}</h1>
        <p className="text-muted-foreground mt-2">{t("dashboard:completePrevious", { ns: "dashboard" })}</p>
        <Button asChild className="mt-6"><Link to="/lessons">{t("lessons:backToLessons")}</Link></Button>
      </div>
    );
  }

  const idx = localizedList.findIndex((l) => l.id === lesson.id);
  const prev = localizedList[idx - 1];
  const next = localizedList[idx + 1];
  const step = isAuthed ? state.lessonStep[lesson.id] ?? 0 : guestStep;
  const stepPct = Math.round(((step + 1) / lesson.steps.length) * 100);
  const done = isAuthed && state.completedLessons.includes(lesson.id);

  const setStep = (n: number) => {
    const clamped = Math.max(0, Math.min(lesson.steps.length - 1, n));
    if (!isAuthed) {
      setGuestStep(clamped);
      return;
    }
    set((s) => ({ lessonStep: { ...s.lessonStep, [lesson.id]: clamped } }));
  };

  const passed = isAuthed && !!state.lessonQuizPassed[lesson.id];

  const onComplete = () => {
    if (!isAuthed) {
      toast.error(t("gate:completeMessage"));
      return;
    }
    if (!passed) {
      toast.error(t("lessons:finishQuizFirst"));
      return;
    }
    const alreadyDone = state.completedLessons.includes(lesson.id);
    completeLesson(lesson.id);
    if (!alreadyDone) toast.success(t("lessons:xpToastComplete", { xp: lesson.xp, title: lesson.title }));
    if (next) navigate({ to: "/lessons/$id", params: { id: next.id } });
    else navigate({ to: "/dashboard" });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 pb-20 md:pb-10 space-y-4 sm:space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="outline" className="border-primary/30 text-primary">{t("common:day")} {lesson.day}</Badge>
        <Badge variant="outline" className="border-border">{lesson.tag}</Badge>
        <Badge variant="outline" className="border-border">{lesson.xp} {t("common:xp")}</Badge>
        {done && <Badge className="bg-success/20 text-success border-success/30"><CheckCircle2 className="size-3 mr-1" /> {t("common:completed")}</Badge>}
      </div>
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">{lesson.title}</h1>
      <p className="text-muted-foreground">{lesson.description}</p>

      {!isAuthed && !restricted && <GuestBanner />}

      {restricted ? (
        <GuestContentGate type="lesson" isRestricted backHref="/lessons" redirectTo={`/lessons/${lesson.id}`}>
          <div className="space-y-4 pt-2">
            <div className="rounded-2xl bg-card border border-border p-4 sm:p-5 space-y-3">
              <div className="font-semibold">{lesson.tag}</div>
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-3 rounded bg-muted" style={{ width: `${90 - i * 12}%` }} />
              ))}
            </div>
            <div className="rounded-2xl bg-card border border-border h-40" />
          </div>
        </GuestContentGate>
      ) : lesson.rich ? (
        <RichLessonBody
          rich={lesson.rich}
          fallbackImage={lesson.image}
          uploaded={uploadedImages}
          onOpenLightbox={setLightbox}
          lessonId={lesson.id}
        />
      ) : (
        <LegacyLessonBody
          lesson={lesson}
          step={step}
          stepPct={stepPct}
          setStep={setStep}
          onOpenLightbox={setLightbox}
        />
      )}

      {!restricted && quizQuestions.length > 0 && (
        <LessonQuiz
          lessonId={lesson.id}
          questions={quizQuestions}
          passed={passed}
          isAuthed={isAuthed}
          onPass={() => passLessonQuiz(lesson.id)}
        />
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 mt-6">
        <div className="flex flex-wrap gap-2">
          {prev && (
            <Button asChild variant="outline">
              <Link to="/lessons/$id" params={{ id: prev.id }}><ArrowLeft className="size-4 mr-1" /> {prev.title}</Link>
            </Button>
          )}
          {next && (
            <Button asChild variant="outline">
              <Link to="/lessons/$id" params={{ id: next.id }}>{next.title} <ArrowRight className="size-4 ml-1" /></Link>
            </Button>
          )}
        </div>
        {restricted ? null : isAuthed ? (
          <Button
            onClick={onComplete}
            disabled={quizQuestions.length > 0 && !passed}
            className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90"
            title={quizQuestions.length > 0 && !passed ? t("lessons:passQuizToComplete") : undefined}
          >
            <CheckCircle2 className="size-4 mr-1" /> {done ? t("common:markCompleteAgain") : t("lessons:markLessonComplete")}
          </Button>
        ) : (
          <AuthRequiredAction isAuthenticated={false} message={t("gate:completeMessage")} className="w-full sm:w-auto" redirectTo={`/lessons/${lesson.id}`}>
            {null}
          </AuthRequiredAction>
        )}
      </div>

      {lightbox && !restricted && (
        <Lightbox
          src={lightbox.src}
          alt={lightbox.alt}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}

function LegacyLessonBody({
  lesson,
  step,
  stepPct,
  setStep,
  onOpenLightbox,
}: {
  lesson: (typeof lessons)[number];
  step: number;
  stepPct: number;
  setStep: (n: number) => void;
  onOpenLightbox: (img: ActiveLightboxImage) => void;
}) {
  const media = lesson.media;
  const heroSrc = media?.hero ?? lesson.image;
  const { t } = useTranslation(["lessons", "common"]);
  return (
    <>
      <button
        onClick={() => onOpenLightbox({ src: heroSrc, alt: t("lessons:referenceAlt", { title: lesson.title }) })}
        className="block w-full rounded-2xl overflow-hidden border border-border group"
        aria-label={t("lessons:enlargeAria", { title: lesson.title })}
      >
        <SmartImage
          src={heroSrc}
          alt={t("lessons:referenceAlt", { title: lesson.title })}
          priority
          width={1200}
          height={800}
          wrapperClassName="w-full h-64 bg-secondary/40"
          className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform"
        />
      </button>

      <div className="rounded-2xl bg-card border border-border p-4 sm:p-5 mt-6">
        <div className="flex items-center gap-2 text-primary font-semibold"><Target className="size-4" /> {t("lessons:objective")}</div>
        <p className="mt-2 text-sm">{lesson.objective}</p>
      </div>

      {media?.action && (
        <div className="mt-6">
          <ScreenshotCard src={media.action.src} alt={media.action.caption} />
        </div>
      )}

      <div className="rounded-2xl bg-card border border-border p-4 sm:p-5 mt-6">
        <div className="flex items-center justify-between mb-3">
          <div className="font-semibold">{t("lessons:stepXofY", { current: step + 1, total: lesson.steps.length })}</div>
          <div className="text-sm text-muted-foreground">{stepPct}%</div>
        </div>
        <Progress
          value={stepPct}
          className="h-1.5 mb-4"
          trackClassName="bg-success/20"
          indicatorClassName="bg-success"
        />
        <p className="text-base">{lesson.steps[step]}</p>
        <div className="flex flex-col sm:flex-row justify-between gap-2 mt-5">
          <Button variant="outline" onClick={() => setStep(step - 1)} disabled={step === 0} className="w-full sm:w-auto">
            <ArrowLeft className="size-4 mr-1" /> {t("common:previous")}
          </Button>
          <Button onClick={() => setStep(step + 1)} disabled={step === lesson.steps.length - 1} className="w-full sm:w-auto">
            {t("common:next")} <ArrowRight className="size-4 ml-1" />
          </Button>
        </div>
      </div>

      {(media?.before || media?.after) && (
        <div className="rounded-2xl bg-card border border-border p-4 sm:p-5 mt-6">
          <div className="font-semibold mb-3">{t("lessons:beforeVsAfter")}</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {media.before && (
              <ScreenshotCard src={media.before.src} alt={media.before.caption} />
            )}
            {media.after && (
              <ScreenshotCard src={media.after.src} alt={media.after.caption} />
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div className="rounded-2xl bg-card border border-destructive/30 p-4 sm:p-5">
          <div className="flex items-center gap-2 text-destructive font-semibold"><AlertCircle className="size-4" /> {t("lessons:commonMistake")}</div>
          <p className="mt-2 text-sm">{lesson.mistake}</p>
          {media?.error && (
            <div className="mt-3">
              <ScreenshotCard src={media.error.src} alt={media.error.caption} />
            </div>
          )}
        </div>
        <div className="rounded-2xl bg-card border border-primary/30 p-4 sm:p-5">
          <div className="flex items-center gap-2 text-primary font-semibold"><Lightbulb className="size-4" /> {t("lessons:tryThis")}</div>
          <p className="mt-2 text-sm">{lesson.challenge}</p>
        </div>
      </div>
    </>
  );
}

const SECTION_IDS = [
  { id: "objective", icon: Target },
  { id: "what", icon: BookOpen },
  { id: "why", icon: Compass },
  { id: "where", icon: MapPin },
  { id: "vocab", icon: BookOpen },
  { id: "before", icon: ListChecks },
  { id: "steps", icon: ListChecks },
  { id: "visual", icon: ImageIcon },
  { id: "mistakes", icon: AlertCircle },
  { id: "troubleshooting", icon: Wrench },
  { id: "practice", icon: Dumbbell },
  { id: "pro", icon: Sparkles },
] as const;

function RichLessonBody({
  rich,
  fallbackImage,
  uploaded,
  onOpenLightbox,
  lessonId,
}: {
  rich: RichLesson;
  fallbackImage: string;
  uploaded: LessonImageMap;
  onOpenLightbox: (img: ActiveLightboxImage) => void;
  lessonId: string;
}) {
  const { t } = useTranslation(["lessons", "common"]);
  const hideVisual = lessonId === "interface" || lessonId === "osnap" || lessonId === "layers" || lessonId === "dim-text" || lessonId === "hatch" || lessonId === "blocks" || lessonId === "join" || lessonId === "rectangle" || lessonId === "line";
  const sections = hideVisual ? SECTION_IDS.filter((s) => s.id !== "visual") : SECTION_IDS;

  const scrollToSection = (sectionId: string) => {
    const main = document.getElementById("main-scrollable-area");
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (main) {
      const top = target.getBoundingClientRect().top - main.getBoundingClientRect().top + main.scrollTop;
      main.scrollTo({ top: Math.max(0, Math.ceil(top)), behavior: "smooth" });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: Math.max(0, Math.ceil(top)), behavior: "smooth" });
    }
    if (typeof window !== "undefined" && window.history.replaceState) {
      window.history.replaceState(null, "", `#${sectionId}`);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-6 lg:gap-8">
      {/* Anchored TOC */}
      <nav className="hidden lg:block sticky top-6 self-start text-sm">
        <div className="text-xs uppercase tracking-wider text-muted-foreground mb-3">{t("lessons:onThisPage")}</div>
        <ul className="space-y-1.5">
          {sections.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => scrollToSection(s.id)}
                className="flex w-full items-center gap-2 text-left text-muted-foreground hover:text-foreground transition-colors py-1"
              >
                <s.icon className="size-3.5 opacity-60" />
                <span>{t(`lessons:sections.${s.id}`)}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-6 min-w-0">
        <Section id="objective" icon={Target} title={t("lessons:sectionHeadings.learningObjective")} accent="primary">
          <p className="text-base leading-relaxed">{rich.learningObjective}</p>
        </Section>

        <Section id="what" icon={BookOpen} title={rich.commandName ? t("lessons:sectionHeadings.whatXIs", { command: rich.commandName }) : t("lessons:sectionHeadings.whatThisIs")}>
          <p className="text-sm leading-relaxed">{rich.whatItIs}</p>
        </Section>

        <Section id="why" icon={Compass} title={t("lessons:sectionHeadings.whyAndWhen")}>
          <p className="text-sm leading-relaxed">{rich.whyWhen}</p>
        </Section>

        <Section id="where" icon={MapPin} title={t("lessons:sectionHeadings.whereToFind")}>
          <dl className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-y-2 gap-x-4 text-sm">
            <dt className="text-muted-foreground">{t("lessons:labels.ribbon")}</dt>
            <dd>{rich.whereToFind.ribbon}</dd>
            {rich.whereToFind.menu && (<>
              <dt className="text-muted-foreground">{t("lessons:labels.menu")}</dt>
              <dd>{rich.whereToFind.menu}</dd>
            </>)}
            <dt className="text-muted-foreground">{t("lessons:labels.commandLine")}</dt>
            <dd className="font-mono text-primary">{rich.whereToFind.commandLine}</dd>
            {rich.whereToFind.alias && (<>
              <dt className="text-muted-foreground">{t("lessons:labels.aliasShortcut")}</dt>
              <dd className="font-mono text-primary">{rich.whereToFind.alias}</dd>
            </>)}
          </dl>
        </Section>

        <Section id="vocab" icon={BookOpen} title={t("lessons:sectionHeadings.keyVocabulary")}>
          <dl className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-y-3 gap-x-4 text-sm">
            {rich.vocab.map((v) => (
              <div key={v.term} className="contents">
                <dt className="font-semibold text-foreground">{v.term}</dt>
                <dd className="text-muted-foreground">{v.definition}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="before" icon={ListChecks} title={t("lessons:sectionHeadings.beforeYouStart")}>
          <ul className="space-y-2 text-sm">
            {rich.beforeYouStart.map((b, i) => (
              <li key={i} className="flex gap-2">
                <CheckCircle2 className="size-4 text-success mt-0.5 shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="steps" icon={ListChecks} title={t("lessons:sectionHeadings.stepByStep")}>
          <ol className="space-y-5">
            {rich.detailedSteps.map((s, i) => (
              <li key={i} className="rounded-xl border border-border bg-secondary/30 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="grid place-items-center size-7 rounded-full bg-primary text-primary-foreground text-sm font-bold shrink-0">
                    {i + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold">{s.title}</div>
                    <ScreenshotSlot
                      shot={s.screenshot}
                      fallback={fallbackImage}
                      uploadedUrl={uploaded[`step:${i}`]}
                      lessonId={lessonId}
                      slot={`step:${i}`}
                      uploadable
                    />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {!hideVisual && (
        <Section id="visual" icon={ImageIcon} title={t("lessons:sectionHeadings.visualReference")}>
          {rich.visualReference ? (
            <ScreenshotSlot
              shot={rich.visualReference}
              fallback={fallbackImage}
              uploadedUrl={uploaded.visual}
              onOpen={onOpenLightbox}
              large
              lessonId={lessonId}
              slot="visual"
              uploadable
            />
          ) : (
            <p className="text-sm text-muted-foreground">{t("lessons:labels.noReference")}</p>
          )}
          {(uploaded.before || uploaded.after) && (
            <div className="mt-5">
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                {t("lessons:beforeVsAfter")}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <BeforeAfter label={t("lessons:before")} src={uploaded.before} />
                <BeforeAfter label={t("lessons:after")} src={uploaded.after} />
              </div>
            </div>
          )}
        </Section>
        )}

        <Section id="mistakes" icon={AlertCircle} title={t("lessons:sectionHeadings.commonMistakes")} accent="destructive">
          <ul className="space-y-3 text-sm">
            {rich.commonMistakes.map((m, i) => (
              <li key={i} className="rounded-lg border border-destructive/20 bg-destructive/5 p-3">
                <div className="font-medium text-destructive">{m.mistake}</div>
                <div className="mt-1 text-muted-foreground"><span className="text-foreground font-medium">{t("lessons:labels.fix")}</span>{m.fix}</div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="troubleshooting" icon={Wrench} title={t("lessons:sectionHeadings.troubleshooting")}>
          <div className="space-y-3">
            {rich.troubleshooting.map((item, i) => (
              <details key={i} className="group rounded-lg border border-border bg-secondary/30 p-3 open:bg-secondary/50">
                <summary className="cursor-pointer font-medium text-sm flex items-center justify-between gap-2">
                  <span>{item.problem}</span>
                  <span className="text-xs text-muted-foreground group-open:hidden">{t("lessons:labels.show")}</span>
                  <span className="text-xs text-muted-foreground hidden group-open:inline">{t("lessons:labels.hide")}</span>
                </summary>
                <div className="mt-2 text-sm space-y-1">
                  <div><span className="text-muted-foreground">{t("lessons:labels.cause")}</span>{item.cause}</div>
                  <div><span className="text-muted-foreground">{t("lessons:labels.fix")}</span>{item.fix}</div>
                </div>
              </details>
            ))}
          </div>
        </Section>

        <Section id="practice" icon={Dumbbell} title={t("lessons:sectionHeadings.practiceExercise")} accent="primary">
          <div className="font-semibold">{rich.practiceExercise.title}</div>
          <ol className="mt-3 space-y-2 text-sm list-decimal list-inside marker:text-primary">
            {rich.practiceExercise.steps.map((s, i) => <li key={i}>{s}</li>)}
          </ol>
          <div className="mt-4 rounded-lg border border-primary/20 bg-primary/5 p-3 text-sm">
            <span className="font-medium text-primary">{t("lessons:labels.successLooksLike")}</span>
            <span>{rich.practiceExercise.success}</span>
          </div>
        </Section>

        <Section id="pro" icon={Sparkles} title={t("lessons:sectionHeadings.proTipsRelated")}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">{t("lessons:labels.proTips")}</div>
              <ul className="space-y-2 text-sm">
                {rich.proTips.map((tip, i) => (
                  <li key={i} className="flex gap-2">
                    <Lightbulb className="size-4 text-primary mt-0.5 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">{t("lessons:labels.relatedCommands")}</div>
              <ul className="space-y-2 text-sm">
                {rich.relatedCommands.map((c) => (
                  <li key={c.name} className="rounded-lg border border-border bg-secondary/30 px-3 py-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-semibold text-primary">{c.name}</span>
                      {c.alias && <span className="text-xs text-muted-foreground">({c.alias})</span>}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">{c.what}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      </div>
    </div>
  );
}

function Section({
  id,
  icon: Icon,
  title,
  accent = "default",
  children,
}: {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  accent?: "default" | "primary" | "destructive";
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "rounded-2xl border bg-card p-4 sm:p-6",
        accent === "primary" && "border-primary/30",
        accent === "destructive" && "border-destructive/30",
        accent === "default" && "border-border",
      )}
    >
      <h2 className={cn(
        "flex items-center gap-2 text-lg font-semibold mb-4",
        accent === "primary" && "text-primary",
        accent === "destructive" && "text-destructive",
      )}>
        <Icon className="size-5" />
        {title}
      </h2>
      {children}
    </section>
  );
}

function ScreenshotSlot({
  shot,
  fallback,
  uploadedUrl,
  onOpen,
  large = false,
  lessonId,
  slot,
  uploadable = false,
}: {
  shot: { imageUrl?: string };
  fallback: string;
  uploadedUrl?: string;
  onOpen?: (img: ActiveLightboxImage) => void;
  large?: boolean;
  lessonId?: string;
  slot?: string;
  uploadable?: boolean;
}) {
  const lang = useActiveLanguage();
  // Priority: uploaded image for the active language (already resolved, with
  // English fallback) → the static image baked into lesson data.
  const src = uploadedUrl ?? shot.imageUrl;
  const { t } = useTranslation("lessons");
  // Uploads from the lesson page target the active language's slot, so an
  // admin editing in Spanish never overwrites the English image.
  const uploadSlot = slot ? getLocalizedImageSlot(slot, lang) : undefined;
  // `fallback`, `onOpen`, `large` are intentionally unused — ScreenshotCard
  // owns its own lightbox and sizes itself to the available card width.
  void fallback;
  void onOpen;
  void large;
  return (
    <div className="mt-3">
      <ScreenshotCard
        src={src}
        alt={t("screenshotAlt")}
        lessonId={lessonId}
        slot={uploadSlot}
        uploadable={uploadable}
      />
    </div>
  );
}

function BeforeAfter({
  label,
  src,
}: {
  label: string;
  src?: string;
}) {
  return (
    <ScreenshotCard
      src={src}
      alt={label}
    />
  );
}

type Q = import("@/lib/coach-data").LessonQuizQ;

function LessonQuiz({
  lessonId,
  questions,
  passed,
  isAuthed,
  onPass,
}: {
  lessonId: string;
  questions: Q[];
  passed: boolean;
  isAuthed: boolean;
  onPass: () => void;
}) {
  const { t } = useTranslation(["lessons", "common", "gate"]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  const correctCount = questions.reduce(
    (acc, q, i) => acc + (answers[i] === q.answer ? 1 : 0),
    0,
  );
  const totalAnswered = Object.keys(revealed).length;
  const passingScore = Math.ceil(questions.length * 0.7);
  const allAnswered = totalAnswered === questions.length;
  const justPassed = allAnswered && correctCount >= passingScore;

  if (isAuthed && justPassed && !passed) onPass();

  const pick = (i: number, choice: number) => {
    if (revealed[i]) return;
    setAnswers((a) => ({ ...a, [i]: choice }));
    setRevealed((r) => ({ ...r, [i]: true }));
  };

  const retry = () => {
    setAnswers({});
    setRevealed({});
  };

  return (
    <div className="rounded-2xl bg-card border border-border p-4 sm:p-6 mt-6" id={`quiz-${lessonId}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2 font-semibold">
          <Trophy className="size-4 text-primary" /> {t("lessons:lessonQuiz")}
        </div>
        <div className="flex items-center gap-2">
          {passed && (
            <Badge className="bg-success/20 text-success border-success/30">
              <CheckCircle2 className="size-3 mr-1" /> {t("lessons:quizPassed")}
            </Badge>
          )}
          <Badge variant="outline" className="border-border">
            {t("lessons:correctCount", { correct: correctCount, total: questions.length })}
          </Badge>
          {(allAnswered || passed) && (
            <Button variant="outline" size="sm" onClick={retry}>
              <RotateCcw className="size-3.5 mr-1" /> {t("common:retry")}
            </Button>
          )}
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-4">
        {t("lessons:quizPassNeeded", { needed: passingScore, total: questions.length })}
      </p>
      <div className="space-y-4">
        {questions.map((q, i) => {
          const ans = answers[i];
          const isRevealed = !!revealed[i];
          return (
            <div key={i} className="rounded-xl border border-border bg-secondary/30 p-4">
              <div className="font-medium text-sm">{i + 1}. {q.q}</div>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.choices.map((c, ci) => {
                  const picked = ans === ci;
                  const isAnswer = q.answer === ci;
                  return (
                    <button
                      key={ci}
                      onClick={() => pick(i, ci)}
                      disabled={isRevealed}
                      className={cn(
                        "text-left rounded-lg border px-3 py-2 text-sm transition-colors flex items-center justify-between gap-2",
                        !isRevealed && "border-border hover:border-primary/40 hover:bg-secondary",
                        isRevealed && isAnswer && "border-success/40 bg-success/10 text-success",
                        isRevealed && picked && !isAnswer && "border-destructive/40 bg-destructive/10 text-destructive",
                      )}
                    >
                      <span>{c}</span>
                      {isRevealed && isAnswer && <CheckCircle2 className="size-4" />}
                      {isRevealed && picked && !isAnswer && <XCircle className="size-4" />}
                    </button>
                  );
                })}
              </div>
              {isRevealed && (
                <div className={cn(
                  "mt-3 rounded-lg px-3 py-2 text-xs",
                  ans === q.answer
                    ? "bg-success/10 text-success border border-success/20"
                    : "bg-destructive/10 text-destructive border border-destructive/20",
                )}>
                  {ans === q.answer ? t("lessons:correctPrefix") : t("lessons:notQuitePrefix")}{q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {allAnswered && (
        <div className={cn(
          "mt-4 rounded-lg px-3 py-2 text-sm",
          justPassed
            ? "bg-success/10 text-success border border-success/30"
            : "bg-destructive/10 text-destructive border border-destructive/30",
        )}>
          {justPassed
            ? t("lessons:quizPassResult", { correct: correctCount, total: questions.length })
            : t("lessons:quizFailResult", { correct: correctCount, total: questions.length, needed: passingScore })}
        </div>
      )}
      {!isAuthed && (
        <AuthRequiredAction isAuthenticated={false} message={t("gate:quizMessage")} className="mt-4" >
          {null}
        </AuthRequiredAction>
      )}
    </div>
  );
}