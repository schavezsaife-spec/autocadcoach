import { createFileRoute, Link } from "@tanstack/react-router";
import { LogoMark } from "@/components/coach/Logo";
import { TrademarkNotice } from "@/components/coach/TrademarkNotice";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  MessageCircle,
  MousePointerClick,
  Sparkles,
  Target,
  Trophy,
  Wrench,
} from "lucide-react";

const TITLE = "AutoCAD for Beginners — free course with hands-on practice";
const DESC =
  "Learn AutoCAD from scratch: 17 guided beginner lessons, practice exercises and an AI tutor that answers your questions. Practice in your browser, nothing to install.";
const URL = "https://draftlab.space/autocad-for-beginners";
const SHARE_IMAGE = "https://draftlab.space/og-image.png?v=2";

export const Route = createFileRoute("/autocad-for-beginners")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { property: "og:image", content: SHARE_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: SHARE_IMAGE },
    ],
    links: [
      { rel: "canonical", href: URL },
      { rel: "alternate", hrefLang: "en", href: URL },
      { rel: "alternate", hrefLang: "es", href: "https://draftlab.space/aprender-autocad" },
      { rel: "alternate", hrefLang: "x-default", href: "https://draftlab.space/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Course",
          name: "AutoCAD for Beginners",
          description: DESC,
          inLanguage: "en",
          provider: { "@type": "Organization", name: "DraftLab", url: "https://draftlab.space" },
          isAccessibleForFree: true,
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: "online",
            courseWorkload: "PT20H",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Is the AutoCAD course free?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. DraftLab's first lessons and projects are free and need no card. You only create an account to save your progress.",
              },
            },
            {
              "@type": "Question",
              name: "Do I need to install AutoCAD to practice?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Not to practice: DraftLab's lessons and exercises run in your browser. For work or school you'll want AutoCAD itself; Autodesk offers free education licenses to eligible students.",
              },
            },
            {
              "@type": "Question",
              name: "How long does it take a beginner to learn AutoCAD?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "With half an hour a day, most beginners are comfortable with the core drawing and editing commands in two to three weeks. DraftLab's path has 17 lessons and 6 projects built for that pace.",
              },
            },
            {
              "@type": "Question",
              name: "Can I ask questions while I practice?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. DraftLab's AI Coach answers in English or Spanish and explains why a command failed when something doesn't go as expected.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: AutoCADForBeginnersPage,
});

const ROADMAP = [
  { day: 1, id: "interface", label: "Interface + Navigation", focus: "Get to know the ribbon, command line and zoom" },
  { day: 2, id: "line", label: "LINE", focus: "Draw your first line with exact coordinates" },
  { day: 3, id: "circle", label: "CIRCLE", focus: "Centers, radius and diameter" },
  { day: 4, id: "rectangle", label: "RECTANGLE", focus: "Shapes with precise dimensions" },
  { day: 5, id: "trim", label: "TRIM", focus: "The command beginners get stuck on most" },
  { day: 6, id: "move-copy", label: "MOVE + COPY", focus: "Move and duplicate without moving the wrong thing" },
  { day: 7, id: "osnap", label: "OSNAP precision", focus: "Snap to exact endpoints and centers" },
  { day: 8, id: "layers", label: "Layer basics", focus: "Organize a professional drawing" },
  { day: 9, id: "dim-text", label: "Dimensions + text", focus: "Annotate so others can read your drawing" },
  { day: 10, id: "hatch", label: "HATCH", focus: "Fill sections and materials" },
  { day: 11, id: "blocks", label: "BLOCKS", focus: "Reuse parts without redrawing them" },
  { day: 12, id: "join", label: "JOIN", focus: "Turn loose lines into one shape" },
  { day: 13, id: "extrude", label: "EXTRUDE", focus: "Make the jump from 2D to 3D" },
  { day: 14, id: "polyline-rect", label: "POLYLINE in depth", focus: "Clean, closed polylines" },
  { day: 15, id: "offset-mirror", label: "OFFSET + MIRROR", focus: "Parallel and mirrored copies" },
  { day: 16, id: "fillet-chamfer", label: "FILLET + CHAMFER", focus: "Rounded and beveled corners" },
  { day: 17, id: "array-review", label: "ARRAY + dimension review", focus: "Repeat parts and review what you learned" },
];

const EXERCISES = [
  { id: "keychain", label: "Starter keychain", level: "Beginner", time: "20 min", skills: "LINE · CIRCLE · FILLET" },
  { id: "wheel", label: "Wheel outline", level: "Easy", time: "30 min", skills: "CIRCLE · OFFSET · TRIM" },
  { id: "phone-stand", label: "Phone stand", level: "Easy", time: "40 min", skills: "RECTANGLE · FILLET · HATCH" },
  { id: "bracket", label: "Mounting bracket", level: "Medium", time: "45 min", skills: "OFFSET · FILLET · DIMENSION" },
  { id: "room", label: "Room floor plan", level: "Medium", time: "60 min", skills: "LINE · OFFSET · LAYERS" },
  { id: "car-outline", label: "Car outline", level: "Medium", time: "60 min", skills: "POLYLINE · FILLET · MIRROR" },
];

const INCLUDES = [
  {
    icon: BookOpen,
    title: "17 guided lessons",
    body: "Each lesson teaches one command, walks you through it step by step and ends with practice you do yourself.",
  },
  {
    icon: Wrench,
    title: "Practice exercises",
    body: "Six real projects, from a keychain to a room plan, so you use commands together, not just one at a time.",
  },
  {
    icon: MessageCircle,
    title: "AI Coach on call",
    body: "A tutor that answers instantly and tells you why a command didn't do what you expected.",
  },
  {
    icon: Trophy,
    title: "Progress and XP",
    body: "Earn XP and unlock lessons as you go, so you always know what comes next.",
  },
];

const STEPS = [
  {
    icon: MousePointerClick,
    title: "Open a lesson",
    body: "Pick Day 1 and watch the command run, with every step highlighted on screen.",
  },
  {
    icon: Target,
    title: "Try it yourself",
    body: "Repeat the exercise in your browser. If you slip up, the AI Coach explains what happened.",
  },
  {
    icon: Sparkles,
    title: "Move to the next",
    body: "Finish to earn XP and unlock the next lesson, all the way to the projects.",
  },
];

function AutoCADForBeginnersPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <LogoMark size="sm" />
            <span className="font-semibold">DraftLab</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              to="/aprender-autocad"
              hrefLang="es"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Español
            </Link>
            <Link to="/lessons" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              See lessons →
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-14 sm:py-20 px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground mb-6">
              <Sparkles className="size-3.5 text-primary" />
              Free course for complete beginners
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              AutoCAD for beginners: learn by doing
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Short one-command lessons, exercises to repeat them and an <strong>AI Coach</strong> that answers
              your questions. Everything runs in your browser, nothing to install.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/auth"
                className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-5 py-2.5 font-medium hover:opacity-90 transition-opacity"
              >
                Start free
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/lessons"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 font-medium hover:bg-card transition-colors"
              >
                Browse the lessons
              </Link>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              No card needed. The first lessons and projects are free.
            </p>
          </div>
        </section>

        <section className="px-4 sm:px-6 pb-12">
          <div className="max-w-4xl mx-auto grid gap-4 sm:grid-cols-4">
            {[
              { icon: BookOpen, label: "Lessons", value: "17 days" },
              { icon: Wrench, label: "Projects", value: "6 exercises" },
              { icon: MessageCircle, label: "AI tutor", value: "English + Spanish" },
              { icon: Clock, label: "Pace", value: "30 min/day" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-border bg-card p-5 flex items-center gap-3">
                <div className="size-10 rounded-lg bg-primary/10 text-primary grid place-items-center">
                  <s.icon className="size-5" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                  <div className="font-semibold">{s.value}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="px-4 sm:px-6 pb-16">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold">What the course includes</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl">
              It's not a video playlist. Every lesson has you do the exercise yourself, and the projects make
              you combine commands like on a real job.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {INCLUDES.map((f) => (
                <div key={f.title} className="rounded-xl border border-border bg-card p-6">
                  <div className="size-10 rounded-lg bg-primary/10 text-primary grid place-items-center mb-4">
                    <f.icon className="size-5" />
                  </div>
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 pb-16">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold">Your learning path, day by day</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl">
              Start with Day 1. Lessons unlock in order, so you always know what's next.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {ROADMAP.map((l) => (
                <Link
                  key={l.id}
                  to="/lessons/$id"
                  params={{ id: l.id }}
                  className="group flex items-start gap-3 rounded-xl border border-border bg-card p-4 hover:border-primary/40 transition-colors"
                >
                  <span className="mt-0.5 shrink-0 rounded-md bg-primary/10 text-primary px-2 py-1 text-xs font-semibold tabular-nums">
                    Day {l.day}
                  </span>
                  <span>
                    <span className="block font-medium text-sm">{l.label}</span>
                    <span className="block text-xs text-muted-foreground mt-0.5">{l.focus}</span>
                  </span>
                  <ArrowRight className="size-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity ml-auto mt-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 pb-16">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold">AutoCAD practice exercises</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl">
              Each project combines several commands and is saved as your own drawing. These are the first
              ones you can do.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {EXERCISES.map((p) => (
                <Link
                  key={p.id}
                  to="/projects/$id"
                  params={{ id: p.id }}
                  className="rounded-xl border border-border bg-card p-5 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{p.label}</h3>
                    <ArrowRight className="size-4 text-muted-foreground" />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{p.skills}</p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="rounded-full border border-border px-2 py-0.5">{p.level}</span>
                    <span className="rounded-full border border-border px-2 py-0.5 tabular-nums">{p.time}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 pb-16">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold">How it works</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {STEPS.map((s) => (
                <div key={s.title} className="rounded-xl border border-border bg-card p-6">
                  <div className="size-10 rounded-lg bg-primary/10 text-primary grid place-items-center mb-4">
                    <s.icon className="size-5" />
                  </div>
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 pb-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold">Frequently asked questions</h2>
            <div className="mt-6 space-y-6">
              <div>
                <h3 className="font-semibold">Is the AutoCAD course free?</h3>
                <p className="mt-1 text-muted-foreground">
                  Yes. The first lessons and projects are free and need no card. You only create an account
                  to save your progress.
                </p>
              </div>
              <div>
                <h3 className="font-semibold">Do I need to install AutoCAD to practice?</h3>
                <p className="mt-1 text-muted-foreground">
                  Not to practice: the lessons and exercises run in your browser. For work or school you'll
                  want AutoCAD itself; Autodesk offers free education licenses to eligible students.
                </p>
              </div>
              <div>
                <h3 className="font-semibold">How long does it take a beginner?</h3>
                <p className="mt-1 text-muted-foreground">
                  With half an hour a day, most people are comfortable with the core drawing and editing
                  commands in two to three weeks. The full path is 17 lessons and 6 projects.
                </p>
              </div>
              <div>
                <h3 className="font-semibold">Can I ask questions while I practice?</h3>
                <p className="mt-1 text-muted-foreground">
                  Yes. The AI Coach answers in English or Spanish and explains why a command failed when
                  something doesn't go as expected. Prefer Spanish?{" "}
                  <Link to="/aprender-autocad" hrefLang="es" className="text-primary hover:underline">
                    Ver el curso en español
                  </Link>
                </p>
              </div>
              <div>
                <h3 className="font-semibold">Does it help with AutoCAD certification?</h3>
                <p className="mt-1 text-muted-foreground">
                  The lessons cover the commands the certification tests. If you want the credential, there's
                  a separate guide with a study plan:
                </p>
                <p className="mt-1">
                  <Link to="/certification" className="text-primary hover:underline">
                    AutoCAD certification guide →
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border py-14 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold">Start today with Lesson 1</h2>
            <p className="mt-3 text-muted-foreground">
              Create your free account, take the first lesson and practice your first drawing in under ten minutes.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/auth"
                className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-5 py-2.5 font-medium hover:opacity-90 transition-opacity"
              >
                Create free account
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 font-medium hover:bg-card transition-colors"
              >
                See the projects
              </Link>
            </div>
            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <CheckCircle2 className="size-4 text-success" />
              No card · progress saved · English and Spanish
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} DraftLab
        </div>
        <TrademarkNotice className="max-w-4xl mx-auto mt-3 text-center" />
      </footer>
    </div>
  );
}
