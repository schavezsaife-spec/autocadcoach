// Spanish translations for lesson & project content, keyed by the same id
// as the English source in coach-data.ts. Any missing field falls back to
// English via the merge helpers.

import type { Lesson, Project, RichLesson, LessonQuizQ, TroubleshootItem } from "./coach-data";

export type LessonEs = Partial<Pick<Lesson, "title" | "description" | "objective" | "steps" | "mistake" | "challenge" | "tag">>;
export type ProjectEs = Partial<Pick<Project, "title" | "description" | "steps" | "difficulty">>;

export type RichLessonEs = Partial<{
  learningObjective: string;
  whatItIs: string;
  whyWhen: string;
  whereToFind: Partial<RichLesson["whereToFind"]>;
  vocab: RichLesson["vocab"];
  beforeYouStart: string[];
  detailedSteps: Array<Partial<Pick<RichLesson["detailedSteps"][number], "title" | "instruction" | "explanation">>>;
  commonMistakes: RichLesson["commonMistakes"];
  troubleshooting: RichLesson["troubleshooting"];
  practiceExercise: Partial<RichLesson["practiceExercise"]>;
  proTips: string[];
  relatedCommands: Array<Partial<RichLesson["relatedCommands"][number]>>;
}>;

export type QuizEs = Partial<Pick<LessonQuizQ, "q" | "choices" | "explanation">>;

// ─────────────────────────── LESSONS (basic fields) ───────────────────────────

export const lessonsEs: Record<string, LessonEs> = {
  interface: {
    title: "Interfaz + Navegación",
    tag: "Básicos",
    description: "Familiarízate con el espacio de trabajo de AutoCAD.",
    objective: "Aprende la cinta, la línea de comandos y a hacer pan/zoom con confianza.",
    steps: [
      "Abre AutoCAD y crea un dibujo nuevo con la plantilla acad.dwt.",
      "Identifica la cinta, la línea de comandos, la barra de estado y el área de dibujo.",
      "Usa la rueda del ratón para hacer ZOOM y arrastra la rueda para hacer PAN.",
      "Escribe Z, luego E y pulsa Enter para hacer ZOOM EXTENTS.",
    ],
    mistake: "Hacer clic en iconos al azar de la cinta. Concéntrate en la línea de comandos — es tu mapa.",
    challenge: "Haz pan y zoom a las cuatro esquinas de un dibujo vacío en menos de 30 segundos.",
  },
  line: {
    title: "LINE (Línea)",
    tag: "Dibujo",
    description: "Dibuja tu primer segmento recto con coordenadas escritas.",
    objective: "Usa el comando LINE con una coordenada relativa escrita.",
    steps: [
      "Escribe LINE, pulsa Enter. Haz clic en un punto inicial.",
      "Escribe @100,0 y pulsa Enter para dibujar una línea horizontal de 100 unidades.",
      "Pulsa Enter otra vez para terminar el comando LINE.",
      "Guarda el archivo como Leccion02-LINE.dwg.",
    ],
    mistake: "Olvidar la @ antes de las coordenadas relativas.",
    challenge: "Dibuja un rectángulo de 200×100 usando solo LINE y la opción C (cerrar).",
  },
  circle: {
    title: "CIRCLE (Círculo)",
    tag: "Dibujo",
    description: "Dibuja un círculo preciso indicando centro y radio.",
    objective: "Usa el comando CIRCLE con un radio escrito.",
    steps: [
      "Escribe CIRCLE (o C) y pulsa Enter.",
      "Haz clic en un punto central del área de dibujo.",
      "Escribe 50 y pulsa Enter para el radio.",
      "Ejecuta LIST y haz clic en el círculo para verificar que el radio = 50.",
    ],
    mistake: "Estimar el radio con un clic en vez de escribir un número.",
    challenge: "Dibuja tres círculos concéntricos de radio 10, 30 y 50.",
  },
  rectangle: {
    title: "RECTANGLE (Rectángulo)",
    tag: "Dibujo",
    description: "Dibuja una polilínea cerrada de cuatro lados con un solo comando.",
  },
  trim: {
    title: "TRIM (Recortar)",
    tag: "Edición",
    description: "Limpia tu geometría como un profesional.",
  },
  "move-copy": {
    title: "MOVE + COPY (Mover + Copiar)",
    tag: "Edición",
    description: "Reposiciona y duplica objetos.",
  },
  osnap: {
    title: "Precisión con OSNAP",
    tag: "Precisión",
    description: "Ajústate a la geometría exacta siempre.",
  },
  layers: {
    title: "Fundamentos de capas",
    tag: "Organización",
    description: "Organiza tu dibujo por capas.",
  },
  "dim-text": {
    title: "Cotas + Texto",
    tag: "Anotación",
    description: "Anota tu dibujo de forma profesional.",
  },
  hatch: {
    title: "HATCH (Sombreado)",
    tag: "Relleno",
    description: "Rellena áreas cerradas con patrones.",
  },
  blocks: {
    title: "BLOCKS (Bloques)",
    tag: "Reutilización",
    description: "Reutiliza geometría como un solo objeto.",
  },
  join: {
    title: "JOIN (Unir)",
    tag: "Edición",
    description: "Combina segmentos separados en una sola polilínea.",
  },
  extrude: {
    title: "EXTRUDE (Extruir)",
    tag: "3D",
    description: "Convierte formas 2D en sólidos 3D.",
  },
  "polyline-rect": {
    title: "POLYLINE en profundidad",
    tag: "Dibujo",
    description: "Dibuja geometría conectada como un solo objeto usando las opciones de PLINE.",
  },
  "offset-mirror": {
    title: "OFFSET + MIRROR (Desplazar + Simetría)",
    tag: "Edición",
    description: "Duplica copias paralelas o reflejadas.",
  },
  "fillet-chamfer": {
    title: "FILLET + CHAMFER (Empalmar + Chaflán)",
    tag: "Edición",
    description: "Redondea o bisela esquinas.",
  },
  "array-review": {
    title: "ARRAY + Repaso de cotas",
    tag: "Repaso",
    description: "Domina ARRAY y repasa las cotas.",
  },
};

// ─────────────────────────── PROJECTS ───────────────────────────

export const projectsEs: Record<string, ProjectEs> = {
  keychain: {
    title: "Llavero",
    description: "Construye tu primera forma 2D — el contorno simple de un llavero.",
    steps: [
      "Dibuja un rectángulo de 60×25 con REC.",
      "Aplica FILLET a todas las esquinas con radio 8.",
      "Añade un círculo de radio 4 cerca de un borde para el agujero de la anilla.",
      "Guarda como Keychain.dwg.",
    ],
  },
  wheel: {
    title: "Silueta de rueda",
    description: "Boceta una rueda usando círculos y ARRAY.",
    steps: [
      "Dibuja un círculo central de radio 50.",
      "Aplica OFFSET de 10 hacia afuera para la llanta.",
      "Dibuja otro círculo desde el mismo centro con radio 30.",
      "Haz un ARRAY polar de 6 círculos pequeños para los pernos.",
    ],
  },
  "phone-stand": {
    title: "Soporte para móvil",
    description: "Diseña el perfil lateral 2D de un soporte para móvil.",
  },
  "car-outline": {
    title: "Silueta de coche",
    description: "Traza el perfil lateral simple de un coche.",
  },
  room: {
    title: "Plano de habitación",
    description: "Plano de planta de un dormitorio pequeño.",
  },
  bracket: {
    title: "Placa de soporte",
    description: "Placa mecánica de soporte con agujeros.",
  },
};

// ─────────────────────────── RICH LESSONS ───────────────────────────

export const richLessonsEs: Record<string, RichLessonEs> = {
  interface: {
    learningObjective:
      "Al terminar esta lección podrás abrir AutoCAD, identificar cada área del espacio de trabajo y desplazarte con pan y zoom por un dibujo vacío con confianza.",
    whatItIs:
      "La interfaz de AutoCAD es el conjunto de paneles y barras que rodean el área de dibujo: la cinta (arriba), la línea de comandos (abajo), la barra de estado (muy abajo) y la propia área de dibujo. Aún no dibujarás nada — solo aprenderás dónde estás.",
    whyWhen:
      "Todos los comandos que ejecutarás viven en una de estas áreas. Si no sabes dónde está escuchando AutoCAD, harás clics al azar y sentirás que el programa se resiste. Aprende primero el mapa y después los comandos.",
    whereToFind: {
      ribbon: "Parte superior de la ventana — la banda ancha con pestañas Inicio, Insertar, Anotar, etc.",
      menu: "Menú de aplicación (la A roja grande arriba a la izquierda) para Archivo / Nuevo / Abrir / Guardar.",
      commandLine: "Anclada en la parte inferior del área de dibujo. Siempre muestra lo que AutoCAD está esperando.",
      alias: "Pulsa F2 para expandir el historial de la línea de comandos en cualquier momento.",
    },
    vocab: [
      { term: "Espacio de trabajo", definition: "Una disposición predeterminada de cinta, paneles y herramientas. Los principiantes usan 'Dibujo y anotación'." },
      { term: "Cinta", definition: "La barra de herramientas con pestañas en la parte superior. Cada pestaña agrupa comandos relacionados en paneles." },
      { term: "Línea de comandos", definition: "Una pequeña zona de texto abajo donde escribes comandos y lees los avisos." },
      { term: "Barra de estado", definition: "La barra fina de iconos conmutables en la parte muy inferior (Rejilla, Snap, OSNAP, Orto…)." },
      { term: "Área de dibujo", definition: "El gran espacio oscuro en el centro donde se dibuja la geometría." },
      { term: "Cruceta", definition: "El cursor dentro del área de dibujo, formado por dos líneas perpendiculares largas." },
      { term: "Pan (encuadre)", definition: "Deslizar la vista lateralmente sin cambiar el nivel de zoom." },
      { term: "Zoom", definition: "Acercar o alejar la cámara del dibujo." },
    ],
    beforeYouStart: [
      "Abre AutoCAD y espera a que aparezca la pestaña de Inicio.",
      "Usa un ratón con rueda de scroll funcional — el pan y el zoom dependen de ella.",
      "Cierra cualquier pop-up de tutorial para que el espacio de trabajo quede limpio.",
    ],
    detailedSteps: [
      { title: "Abrir un dibujo nuevo con la plantilla acad", instruction: "En la pestaña de Inicio, haz clic en 'Comenzar dibujo'. Si aparece un selector de plantillas, elige 'acad.dwt'.", explanation: "acad.dwt es la plantilla imperial por defecto que viene con AutoCAD. Usar una plantilla conocida hace que las lecciones coincidan con las capturas." },
      { title: "Identificar las cuatro regiones principales de la pantalla", instruction: "Mira la ventana y nombra en silencio: cinta (arriba), área de dibujo (centro), línea de comandos (justo debajo del dibujo) y barra de estado (abajo).", explanation: "Señalar cada región y nombrarla en voz alta construye memoria espacial. Aún no ejecutas ningún comando — es pura orientación." },
      { title: "Mover la vista con la rueda del ratón (PAN)", instruction: "Presiona y MANTÉN la rueda (no la gires), luego arrastra el ratón. El dibujo se desliza bajo el cursor.", explanation: "Mantener la rueda activa el PAN en tiempo real. Soltarla lo termina. Tu nivel de zoom no cambia." },
      { title: "Acercar y alejar con la rueda (ZOOM)", instruction: "Gira la rueda hacia adelante para acercar hacia el cursor. Gírala hacia atrás para alejar.", explanation: "AutoCAD hace zoom hacia la posición de la cruceta, no hacia el centro de la pantalla. Donde apuntes es adonde vas." },
      { title: "Encuadrar todo con ZOOM EXTENTS", instruction: "Haz clic dentro del área de dibujo. Escribe Z, pulsa Enter, escribe E y pulsa Enter.", explanation: "ZOOM EXTENTS (Z → E) recentra y escala la vista para que todos los objetos entren. Memorízalo — es tu botón 'estoy perdido'." },
    ],
    commonMistakes: [
      { mistake: "Hacer clic al azar en iconos de la cinta esperando que pase algo.", fix: "Lee primero la línea de comandos — te dice qué está esperando AutoCAD." },
      { mistake: "Girar la rueda esperando hacer PAN.", fix: "Girar = ZOOM. MANTENER la rueda + arrastrar = PAN." },
      { mistake: "Perder el dibujo fuera de la pantalla.", fix: "Escribe Z y luego E (ZOOM EXTENTS) para reencuadrar todo." },
    ],
    troubleshooting: [
      { problem: "La cruceta no se mueve con fluidez.", cause: "El cursor está fuera del área de dibujo.", fix: "Haz un clic dentro del área de dibujo oscura y vuelve a intentarlo." },
      { problem: "La rueda del ratón no hace nada.", cause: "MBUTTONPAN está desactivado o el controlador de la rueda está mal configurado.", fix: "Escribe MBUTTONPAN, pulsa Enter, pon el valor a 1 y pulsa Enter." },
      { problem: "Falta la línea de comandos.", cause: "Se cerró por accidente.", fix: "Pulsa Ctrl + 9 para volver a mostrarla." },
    ],
    practiceExercise: {
      title: "Recorrido por el espacio de trabajo en 60 segundos",
      steps: [
        "Abre un dibujo nuevo con acad.dwt.",
        "Señala y nombra en silencio: cinta, área de dibujo, línea de comandos y barra de estado.",
        "Mantén la rueda y haz pan hasta la esquina superior derecha.",
        "Gira la rueda hacia atrás cinco clics para alejar.",
        "Ejecuta ZOOM EXTENTS (Z → E) para recentrar.",
      ],
      success: "Puedes navegar a cualquier parte de un dibujo vacío y volver a una vista centrada en menos de un minuto.",
    },
    proTips: [
      "Haz doble clic en la rueda del ratón para ejecutar ZOOM EXTENTS sin escribir.",
      "Pulsa F2 para desplegar el historial de la línea de comandos en una ventana redimensionable — útil cuando los avisos pasan muy rápido.",
      "Pulsa Esc dos veces para cancelar cualquier comando a medias y volver a un prompt limpio.",
    ],
    relatedCommands: [
      { what: "Cambia cuánto ves del dibujo." },
      { what: "Desliza la vista sin cambiar el zoom." },
      { what: "Regenera el dibujo si las curvas se ven dentadas tras hacer zoom." },
    ],
  },

  line: {
    learningObjective:
      "Al terminar esta lección podrás ejecutar el comando LINE y dibujar un segmento horizontal preciso usando coordenadas escritas.",
    whatItIs:
      "LINE crea uno o varios segmentos rectos. Cada clic (o coordenada escrita) coloca un extremo; AutoCAD sigue pidiendo el siguiente punto hasta que pulses Enter o Esc.",
    whyWhen:
      "LINE es el comando de dibujo más común. Úsalo cuando necesites geometría recta de un solo segmento — límites, líneas auxiliares, bocetos.",
    whereToFind: {
      ribbon: "Pestaña Inicio → panel Dibujo → botón Línea (el icono del segmento diagonal).",
      menu: "Menú Dibujo → Línea.",
      commandLine: "Escribe LINE y pulsa Enter.",
      alias: "L (y luego Enter).",
    },
    vocab: [
      { term: "Punto final (endpoint)", definition: "Cualquiera de los dos extremos de un segmento." },
      { term: "Coordenada absoluta", definition: "Un punto medido desde el origen 0,0. Se escribe como X,Y — por ejemplo 100,50." },
      { term: "Coordenada relativa", definition: "Un punto medido desde el punto anterior. Se escribe con @ delante — por ejemplo @100,0." },
      { term: "Entrada dinámica", definition: "Un tooltip en pantalla junto a la cruceta que te deja escribir distancia + ángulo directamente." },
      { term: "Rastreo polar", definition: "Guía de alineación en pantalla que ancla el cursor a ángulos fijos (0°, 90°, 45°…)." },
    ],
    beforeYouStart: [
      "Empieza un dibujo nuevo con la plantilla acad.dwt.",
      "Pulsa F12 una vez si la entrada dinámica está desactivada (el tooltip debe aparecer junto a la cruceta).",
      "Asegúrate de que ORTO esté activado — pulsa F8 si hace falta (el icono de la barra de estado se pone azul).",
    ],
    detailedSteps: [
      { title: "Iniciar el comando LINE", instruction: "Escribe LINE, pulsa Enter (o L, Enter).", explanation: "La línea de comandos ahora dice 'LINE Precise primer punto:'." },
      { title: "Haz clic en el punto inicial", instruction: "Haz clic en cualquier parte del área de dibujo para colocar el primer punto.", explanation: "AutoCAD ahora te pide 'Precise siguiente punto:' y una vista previa de la línea sigue al cursor." },
      { title: "Escribe una coordenada relativa", instruction: "Escribe @100,0 y pulsa Enter.", explanation: "@100,0 significa 'muévete 100 unidades a la derecha y 0 hacia arriba desde el punto anterior'. Se dibuja una línea horizontal exacta." },
      { title: "Terminar el comando", instruction: "Pulsa Enter otra vez para terminar LINE.", explanation: "Enter en un prompt limpio de LINE finaliza el comando. Un segundo Enter repetiría el último comando." },
      { title: "Guarda tu trabajo", instruction: "Pulsa Ctrl + S. Nombra el archivo Leccion02-LINE.dwg.", explanation: "Guardar temprano y a menudo evita pérdidas por cierres inesperados." },
    ],
    commonMistakes: [
      { mistake: "Olvidar la @ y obtener una línea en un lugar inesperado.", fix: "Escribe siempre @ antes de una coordenada relativa, por ejemplo @100,0." },
      { mistake: "Hacer clic en vez de escribir coordenadas.", fix: "Escribe números para dimensiones exactas — nunca confíes en el ojo para geometría de ingeniería." },
      { mistake: "Dibujar cuatro líneas cuando necesitas una polilínea cerrada.", fix: "Usa RECTANG o cierra con la opción C dentro de LINE." },
    ],
    troubleshooting: [
      { problem: "La línea no se ve.", cause: "Estás fuera del zoom, o la línea es muy pequeña.", fix: "Ejecuta ZOOM EXTENTS (Z → E)." },
      { problem: "La línea sale en un ángulo raro.", cause: "ORTO está desactivado y arrastraste con el ratón.", fix: "Pulsa F8 para activar ORTO o escribe coordenadas precisas." },
      { problem: "Enter dibuja otra línea.", cause: "Enter en un prompt limpio repite el último comando.", fix: "Pulsa Esc para limpiar y comienza el siguiente comando." },
    ],
    practiceExercise: {
      title: "Rectángulo con LINE",
      steps: [
        "Ejecuta LINE. Haz clic en un punto inicial.",
        "Escribe @200,0 Enter.",
        "Escribe @0,100 Enter.",
        "Escribe @-200,0 Enter.",
        "Escribe C Enter para cerrar el rectángulo.",
      ],
      success: "Un rectángulo de 200×100 dibujado con precisión usando solo LINE y la opción Cerrar.",
    },
    proTips: [
      "Dentro de LINE, escribe U para deshacer solo el último segmento sin salir del comando.",
      "Usa la entrada dinámica (F12) para escribir distancia y ángulo en el propio prompt sin la @.",
      "Combina F8 (ORTO) con distancias escritas para líneas ortogonales rápidas.",
    ],
    relatedCommands: [
      { what: "Dibuja una polilínea de segmentos y arcos como un solo objeto." },
      { what: "Dibuja un rectángulo cerrado en un solo comando." },
      { what: "Dibuja una línea auxiliar infinita." },
    ],
  },

  circle: {
    learningObjective:
      "Al terminar esta lección podrás ejecutar el comando CIRCLE y dibujar un círculo con un radio exacto alrededor de un centro elegido.",
    whatItIs:
      "CIRCLE crea un único objeto circular. Por defecto pide primero el centro y luego el radio. Existen otras opciones (2 puntos, 3 puntos, tangente-tangente-radio) pero el flujo centro-radio es la base.",
    whyWhen:
      "Usa CIRCLE para agujeros, ruedas, tornillos, arcos decorativos y cualquier forma redonda cerrada.",
    whereToFind: {
      ribbon: "Pestaña Inicio → panel Dibujo → menú Círculo → 'Centro, Radio'.",
      menu: "Menú Dibujo → Círculo → Centro, Radio.",
      commandLine: "Escribe CIRCLE y pulsa Enter.",
      alias: "C (y luego Enter).",
    },
    vocab: [
      { term: "Centro", definition: "El punto medio exacto del círculo, equidistante de cada punto de la curva." },
      { term: "Radio", definition: "La distancia del centro al borde." },
      { term: "Diámetro", definition: "La distancia a través del círculo pasando por el centro. Diámetro = 2 × radio." },
      { term: "Cuadrante", definition: "Uno de los cuatro puntos cardinales de un círculo (0°, 90°, 180°, 270°). OSNAP puede engancharlos." },
    ],
    beforeYouStart: [
      "Abre un dibujo nuevo con acad.dwt.",
      "Confirma que OSNAP está activo (F3) para poder enganchar el centro a un punto existente si lo necesitas.",
      "Decide si quieres especificar radio o diámetro — esta lección usa radio.",
    ],
    detailedSteps: [
      { title: "Iniciar el comando CIRCLE", instruction: "Escribe CIRCLE y pulsa Enter (o C, Enter).", explanation: "La línea de comandos dice 'CIRCLE Precise el centro o [3P/2P/Ttr]:'." },
      { title: "Haz clic en el centro", instruction: "Haz clic en cualquier parte del área de dibujo para colocar el centro.", explanation: "AutoCAD pide 'Precise el radio o [Diámetro]:' y una vista previa sigue al cursor." },
      { title: "Escribe el radio", instruction: "Escribe 50 y pulsa Enter.", explanation: "AutoCAD dibuja un círculo con radio de 50 unidades alrededor del centro y termina el comando." },
      { title: "Confirma el tamaño con LIST", instruction: "Escribe LIST, pulsa Enter, haz clic en el círculo, pulsa Enter.", explanation: "LIST imprime las propiedades del objeto en el historial (F2). Verás RADIUS = 50.0000 y las coordenadas del centro." },
    ],
    commonMistakes: [
      { mistake: "Escribir el diámetro cuando AutoCAD pide el radio.", fix: "Divide el valor por dos, o escribe D en el prompt del radio, Enter, y luego el diámetro." },
      { mistake: "Elegir un centro con OSNAP desactivado y obtener un círculo desalineado.", fix: "Pulsa F3 para activar OSNAP y engancha a un endpoint, midpoint o intersección existente." },
      { mistake: "Hacer clic en vez de escribir el radio y obtener un tamaño aleatorio.", fix: "Siempre escribe un radio numérico — no confíes en el ojo para geometría de ingeniería." },
    ],
    troubleshooting: [
      { problem: "El círculo es enorme o microscópico.", cause: "El nivel de zoom hizo que el radio escrito no coincida con lo esperado.", fix: "Ejecuta ZOOM EXTENTS (Z → E) para reencuadrar." },
      { problem: "AutoCAD pide diámetro en vez de radio.", cause: "El último CIRCLE cambió el valor por defecto a Diámetro.", fix: "En el prompt escribe R y pulsa Enter para volver a radio." },
      { problem: "Pulsar Enter dibuja otro círculo.", cause: "Enter en un prompt limpio repite el último comando.", fix: "Pulsa Esc para limpiar y comienza deliberadamente el siguiente comando." },
    ],
    practiceExercise: {
      title: "Círculos concéntricos",
      steps: [
        "Dibuja un círculo de radio 50 en cualquier punto.",
        "Ejecuta CIRCLE de nuevo. En el prompt del centro, engancha al centro del primer círculo (OSNAP → Center).",
        "Escribe radio 30 y pulsa Enter.",
        "Repite con radio 10.",
      ],
      success: "Ves tres círculos perfectamente concéntricos (10, 30, 50). Ejecuta LIST en cualquiera para confirmar el radio.",
    },
    proTips: [
      "En el prompt del radio, escribe D y Enter para cambiar a modo Diámetro solo para ese círculo.",
      "Dentro de CIRCLE, escribe 2P para dibujar un círculo por dos puntos (los dos clics forman el diámetro).",
      "Usa la opción Ttr para dibujar un círculo tangente a dos objetos existentes con un radio dado.",
    ],
    relatedCommands: [
      { what: "Dibuja una porción de un círculo." },
      { what: "Dibuja un óvalo definido por dos ejes." },
      { what: "Dibuja un anillo relleno (dos círculos concéntricos)." },
    ],
  },














};

// ─────────────────────────── QUIZZES ───────────────────────────

export const lessonQuizzesEs: Record<string, QuizEs[]> = {
  interface: [
    { q: "¿Qué combinación de teclas hace zoom a toda la geometría del dibujo?", choices: ["Z y luego E", "Z y luego A", "F2", "Ctrl + 0"], explanation: "ZOOM EXTENTS (Z luego E) encuadra todos los objetos visibles del dibujo." },
    { q: "¿Dónde lees lo que AutoCAD espera que hagas a continuación?", choices: ["La cinta", "La barra de estado", "La línea de comandos", "La barra de título"], explanation: "La línea de comandos es tu mapa — te dice exactamente qué entrada espera AutoCAD." },
  ],
  line: [
    { q: "¿Cómo confirmas una coordenada escrita en AutoCAD?", choices: ["Espacio y Tab", "Pulsa Enter", "Haz clic otra vez", "Pulsa Esc"], explanation: "AutoCAD confirma una coordenada escrita al pulsar Enter (o Espacio)." },
    { q: "¿Qué significa @100,0 como siguiente punto dentro de LINE?", choices: ["Punto absoluto 100,0 desde el origen", "100 unidades a la derecha del punto anterior", "Radio 100, ángulo 0", "Diámetro 100"], explanation: "El prefijo @ hace que la coordenada sea relativa al punto anterior." },
    { q: "¿Qué opción termina LINE cerrando la cadena hasta el primer punto?", choices: ["E", "U", "C", "X"], explanation: "Dentro de LINE, escribir C y pulsar Enter cierra la cadena hasta el primer punto." },
  ],
  circle: [
    { q: "Tras CIRCLE, ¿qué pide primero AutoCAD?", choices: ["Radio", "Punto central", "Diámetro", "Una capa"], explanation: "CIRCLE pide primero el centro y luego el radio o diámetro." },
    { q: "En el prompt del radio, ¿cómo cambias a escribir un diámetro?", choices: ["Escribe X y Enter", "Escribe D y Enter", "Pulsa Esc", "Pulsa Tab"], explanation: "Escribe D y pulsa Enter para cambiar ese círculo a modo Diámetro." },
    { q: "¿Qué opción dibuja un círculo por dos clics que forman un diámetro?", choices: ["2P", "3P", "Ttr", "C"], explanation: "Dentro de CIRCLE, la opción 2P usa dos puntos como extremos de un diámetro." },
  ],
};

// ─────────────────────────── TROUBLESHOOTING ───────────────────────────

export const troubleshootingEs: TroubleshootItem[] = [
  { title: "TRIM no funciona", cause: "No seleccionaste bordes de corte o pulsaste Enter solo una vez.", fix: "Escribe TR, pulsa Enter dos veces para seleccionar todo como borde y luego haz clic en los segmentos." },
  { title: "JOIN dice 0 objetos unidos", cause: "Los endpoints no se tocan perfectamente.", fix: "Activa OSNAP (F3), reconecta los endpoints y vuelve a ejecutar JOIN." },
  { title: "No puedo pasar a 3D", cause: "Tu forma no está cerrada o estás en el espacio de Dibujo 2D.", fix: "Cambia al espacio Modelado 3D, une segmentos en una polilínea cerrada con JOIN y ejecuta EXTRUDE." },
  { title: "El dibujo desapareció", cause: "Hiciste zoom/pan muy lejos o la geometría está en una capa oculta.", fix: "Escribe Z y luego E (ZOOM EXTENTS). Luego revisa LAYERS y actívalas todas." },
];

// ─────────────────────────── MERGE HELPERS ───────────────────────────

export function mergeLesson(base: Lesson, es: LessonEs | undefined, richEs: RichLessonEs | undefined): Lesson {
  const merged: Lesson = {
    ...base,
    title: es?.title ?? base.title,
    tag: es?.tag ?? base.tag,
    description: es?.description ?? base.description,
    objective: es?.objective ?? base.objective,
    steps: es?.steps ?? base.steps,
    mistake: es?.mistake ?? base.mistake,
    challenge: es?.challenge ?? base.challenge,
  };
  if (base.rich && richEs) {
    merged.rich = mergeRich(base.rich, richEs);
  }
  return merged;
}

function mergeRich(base: RichLesson, es: RichLessonEs): RichLesson {
  return {
    ...base,
    learningObjective: es.learningObjective ?? base.learningObjective,
    whatItIs: es.whatItIs ?? base.whatItIs,
    whyWhen: es.whyWhen ?? base.whyWhen,
    whereToFind: {
      ribbon: es.whereToFind?.ribbon ?? base.whereToFind.ribbon,
      menu: es.whereToFind?.menu ?? base.whereToFind.menu,
      commandLine: es.whereToFind?.commandLine ?? base.whereToFind.commandLine,
      alias: es.whereToFind?.alias ?? base.whereToFind.alias,
    },
    vocab: es.vocab ?? base.vocab,
    beforeYouStart: es.beforeYouStart ?? base.beforeYouStart,
    detailedSteps: base.detailedSteps.map((s, i) => ({
      ...s,
      title: es.detailedSteps?.[i]?.title ?? s.title,
      instruction: es.detailedSteps?.[i]?.instruction ?? s.instruction,
      explanation: es.detailedSteps?.[i]?.explanation ?? s.explanation,
    })),
    commonMistakes: es.commonMistakes ?? base.commonMistakes,
    troubleshooting: es.troubleshooting ?? base.troubleshooting,
    practiceExercise: {
      title: es.practiceExercise?.title ?? base.practiceExercise.title,
      steps: es.practiceExercise?.steps ?? base.practiceExercise.steps,
      success: es.practiceExercise?.success ?? base.practiceExercise.success,
    },
    proTips: es.proTips ?? base.proTips,
    relatedCommands: base.relatedCommands.map((c, i) => ({
      name: es.relatedCommands?.[i]?.name ?? c.name,
      alias: es.relatedCommands?.[i]?.alias ?? c.alias,
      what: es.relatedCommands?.[i]?.what ?? c.what,
    })),
  };
}

export function mergeProject(base: Project, es: ProjectEs | undefined): Project {
  if (!es) return base;
  return {
    ...base,
    title: es.title ?? base.title,
    description: es.description ?? base.description,
    steps: es.steps ?? base.steps,
    difficulty: es.difficulty ?? base.difficulty,
  };
}

export function mergeQuiz(base: LessonQuizQ[], es: QuizEs[] | undefined): LessonQuizQ[] {
  if (!es) return base;
  return base.map((q, i) => ({
    ...q,
    q: es[i]?.q ?? q.q,
    choices: es[i]?.choices ?? q.choices,
    explanation: es[i]?.explanation ?? q.explanation,
  }));
}
