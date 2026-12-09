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

const TITLE = "Aprender AutoCAD desde cero — curso gratis con práctica interactiva";
const DESC =
  "Curso de AutoCAD en español para principiantes: 17 lecciones guiadas, ejercicios para practicar y un tutor de IA que responde tus dudas. Practica en el navegador, sin instalar nada.";
const URL = "https://draftlab.space/aprender-autocad";
const SHARE_IMAGE = "https://draftlab.space/og-image.png?v=2";

export const Route = createFileRoute("/aprender-autocad")({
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
      { rel: "alternate", hrefLang: "es", href: URL },
      { rel: "alternate", hrefLang: "en", href: "https://draftlab.space/autocad-for-beginners" },
      { rel: "alternate", hrefLang: "x-default", href: "https://draftlab.space/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Course",
          name: "Curso de AutoCAD para principiantes",
          description: DESC,
          inLanguage: "es",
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
              name: "¿El curso de AutoCAD es gratis?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Sí. Las primeras lecciones y los primeros proyectos de DraftLab son gratis y no piden tarjeta. Solo necesitas crear una cuenta para guardar tu progreso.",
              },
            },
            {
              "@type": "Question",
              name: "¿Necesito instalar AutoCAD para practicar?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "No para practicar: las lecciones y los ejercicios de DraftLab funcionan en el navegador. Para trabajar o estudiar conviene tener AutoCAD; Autodesk ofrece licencias educativas gratuitas para estudiantes que califican.",
              },
            },
            {
              "@type": "Question",
              name: "¿Cuánto tarda un principiante en aprender AutoCAD?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Con media hora al día, la mayoría de principiantes maneja los comandos básicos de dibujo y edición en dos o tres semanas. El camino de DraftLab tiene 17 lecciones y 6 proyectos, pensados para completarse en ese ritmo.",
              },
            },
            {
              "@type": "Question",
              name: "¿Puedo preguntar mis dudas en español mientras practico?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Sí. El AI Coach de DraftLab responde en español y en inglés, y te explica por qué falló un comando cuando algo no sale como esperabas.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: AprenderAutoCADPage,
});

const ROADMAP = [
  { day: 1, id: "interface", label: "Interfaz + Navegación", focus: "Conoce la cinta, la línea de comandos y el zoom" },
  { day: 2, id: "line", label: "LINE (Línea)", focus: "Dibuja tu primera línea con coordenadas exactas" },
  { day: 3, id: "circle", label: "CIRCLE (Círculo)", focus: "Centros, radio y diámetro" },
  { day: 4, id: "rectangle", label: "RECTANGLE (Rectángulo)", focus: "Formas con medidas precisas" },
  { day: 5, id: "trim", label: "TRIM (Recortar)", focus: "El comando que más se traba al principio" },
  { day: 6, id: "move-copy", label: "MOVE + COPY", focus: "Mover y duplicar sin mover nada por error" },
  { day: 7, id: "osnap", label: "Precisión con OSNAP", focus: "Atrapar endpoints y centros exactos" },
  { day: 8, id: "layers", label: "Fundamentos de capas", focus: "Organiza un dibujo profesional" },
  { day: 9, id: "dim-text", label: "Cotas y texto", focus: "Anotar para que otro entienda tu plano" },
  { day: 10, id: "hatch", label: "HATCH (Sombreado)", focus: "Rellenar secciones y materiales" },
  { day: 11, id: "blocks", label: "BLOCKS (Bloques)", focus: "Reutilizar piezas sin redibujarlas" },
  { day: 12, id: "join", label: "JOIN (Unir)", focus: "Convertir líneas sueltas en una sola forma" },
  { day: 13, id: "extrude", label: "EXTRUDE (Extruir)", focus: "Dar el salto de 2D a 3D" },
  { day: 14, id: "polyline-rect", label: "POLYLINE a fondo", focus: "Polilíneas cerradas y limpias" },
  { day: 15, id: "offset-mirror", label: "OFFSET + MIRROR", focus: "Copias paralelas y simétricas" },
  { day: 16, id: "fillet-chamfer", label: "FILLET + CHAMFER", focus: "Esquinas redondeadas y chaflanes" },
  { day: 17, id: "array-review", label: "ARRAY + repaso de cotas", focus: "Repetir piezas y revisar lo aprendido" },
];

const EXERCISES = [
  { id: "keychain", label: "Llavero inicial", level: "Principiante", time: "20 min", skills: "LINE · CIRCLE · FILLET" },
  { id: "wheel", label: "Contorno de rueda", level: "Fácil", time: "30 min", skills: "CIRCLE · OFFSET · TRIM" },
  { id: "phone-stand", label: "Soporte para teléfono", level: "Fácil", time: "40 min", skills: "RECTANGLE · FILLET · HATCH" },
  { id: "bracket", label: "Placa de soporte", level: "Medio", time: "45 min", skills: "OFFSET · FILLET · DIMENSION" },
  { id: "room", label: "Plano de habitación", level: "Medio", time: "60 min", skills: "LINE · OFFSET · LAYERS" },
  { id: "car-outline", label: "Contorno de auto", level: "Medio", time: "60 min", skills: "POLYLINE · FILLET · MIRROR" },
];

const INCLUDES = [
  {
    icon: BookOpen,
    title: "17 lecciones guiadas",
    body: "Cada lección enseña un solo comando, te lo explica paso a paso y termina con una práctica que haces tú.",
  },
  {
    icon: Wrench,
    title: "Ejercicios para practicar",
    body: "Seis proyectos reales, del llavero al plano de habitación, para usar los comandos juntos y no solo sueltos.",
  },
  {
    icon: MessageCircle,
    title: "AI Coach en español",
    body: "Un tutor que responde tus dudas al instante y te dice por qué un comando no hizo lo que esperabas.",
  },
  {
    icon: Trophy,
    title: "Progreso y puntos",
    body: "Ganas XP y desbloqueas lecciones a medida que avanzas, para saber siempre qué sigue después.",
  },
];

const STEPS = [
  {
    icon: MousePointerClick,
    title: "Abre una lección",
    body: "Elige el día 1 y mira cómo se ejecuta el comando, con cada paso señalado en pantalla.",
  },
  {
    icon: Target,
    title: "Practícalo tú",
    body: "Repite el ejercicio en el navegador. Si te equivocas, el AI Coach te explica qué pasó en español.",
  },
  {
    icon: Sparkles,
    title: "Sigue al siguiente",
    body: "Al terminar sumas XP y se desbloquea la siguiente lección, hasta llegar a los proyectos.",
  },
];

function AprenderAutoCADPage() {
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
              to="/autocad-for-beginners"
              hrefLang="en"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              English
            </Link>
            <Link to="/lessons" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Ver lecciones →
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-14 sm:py-20 px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground mb-6">
              <Sparkles className="size-3.5 text-primary" />
              Curso gratuito para principiantes · en español
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Aprende AutoCAD desde cero, practicando
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Lecciones cortas de un solo comando, ejercicios para repetirlos y un <strong>AI Coach</strong> que
              te responde en español. Todo se practica en el navegador, sin instalar nada.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/auth"
                className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-5 py-2.5 font-medium hover:opacity-90 transition-opacity"
              >
                Empezar gratis
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/lessons"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 font-medium hover:bg-card transition-colors"
              >
                Ver las lecciones
              </Link>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Sin tarjeta. Las primeras lecciones y proyectos son gratis.
            </p>
          </div>
        </section>

        <section className="px-4 sm:px-6 pb-12">
          <div className="max-w-4xl mx-auto grid gap-4 sm:grid-cols-4">
            {[
              { icon: BookOpen, label: "Lecciones", value: "17 días" },
              { icon: Wrench, label: "Proyectos", value: "6 prácticas" },
              { icon: MessageCircle, label: "Tutor de IA", value: "En español" },
              { icon: Clock, label: "Ritmo", value: "30 min/día" },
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
            <h2 className="text-2xl font-bold">Qué incluye el curso</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl">
              No es una lista de videos. Cada lección te deja hacer el ejercicio tú mismo, y los proyectos te
              obligan a combinar los comandos como en un trabajo real.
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
            <h2 className="text-2xl font-bold">El camino de aprendizaje, día por día</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl">
              Empieza por el día 1. Las lecciones se desbloquean en orden, así siempre sabes qué sigue.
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
                    Día {l.day}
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
            <h2 className="text-2xl font-bold">Ejercicios de AutoCAD para practicar</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl">
              Cada proyecto combina varios comandos y se guarda como un dibujo tuyo. Estos son los primeros
              que puedes hacer.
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
            <h2 className="text-2xl font-bold">Cómo funciona</h2>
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
            <h2 className="text-2xl font-bold">Preguntas frecuentes</h2>
            <div className="mt-6 space-y-6">
              <div>
                <h3 className="font-semibold">¿El curso de AutoCAD es gratis?</h3>
                <p className="mt-1 text-muted-foreground">
                  Sí. Las primeras lecciones y los primeros proyectos son gratis y no piden tarjeta. Solo
                  necesitas crear una cuenta para guardar tu progreso.
                </p>
              </div>
              <div>
                <h3 className="font-semibold">¿Necesito instalar AutoCAD para practicar?</h3>
                <p className="mt-1 text-muted-foreground">
                  No para practicar: las lecciones y los ejercicios funcionan en el navegador. Para trabajar o
                  estudiar conviene tener AutoCAD; Autodesk ofrece licencias educativas gratuitas para
                  estudiantes que califican.
                </p>
              </div>
              <div>
                <h3 className="font-semibold">¿Cuánto tarda un principiante?</h3>
                <p className="mt-1 text-muted-foreground">
                  Con media hora al día, la mayoría maneja los comandos básicos de dibujo y edición en dos o
                  tres semanas. El camino completo son 17 lecciones y 6 proyectos.
                </p>
              </div>
              <div>
                <h3 className="font-semibold">¿Puedo preguntar mis dudas en español?</h3>
                <p className="mt-1 text-muted-foreground">
                  Sí. El AI Coach responde en español y en inglés, y te explica por qué un comando falló
                  cuando algo no sale como esperabas.
                </p>
              </div>
              <div>
                <h3 className="font-semibold">¿Sirve para la certificación de AutoCAD?</h3>
                <p className="mt-1 text-muted-foreground">
                  Las lecciones cubren los comandos que evalúa la certificación. Si quieres el título, hay una
                  guía aparte con el plan de estudio:
                </p>
                <p className="mt-1">
                  <Link to="/certification" className="text-primary hover:underline">
                    Guía de la certificación AutoCAD →
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-border py-14 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold">Empieza hoy con la lección 1</h2>
            <p className="mt-3 text-muted-foreground">
              Crea tu cuenta gratis, haz la primera lección y practica tu primer dibujo en menos de diez minutos.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/auth"
                className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-5 py-2.5 font-medium hover:opacity-90 transition-opacity"
              >
                Crear cuenta gratis
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 font-medium hover:bg-card transition-colors"
              >
                Ver los proyectos
              </Link>
            </div>
            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <CheckCircle2 className="size-4 text-success" />
              Sin tarjeta · progreso guardado · español e inglés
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
