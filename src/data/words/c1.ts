import type { RawWord } from "./types";

// C1 — Advanced. Precise, lower-frequency vocabulary for academic, professional
// and literary registers, including nuance, connotation and idiom.
//
// `usage` (dense dictionary context) authored for the full C1 batch. Keep it
// terse: grammar only when the POS heuristic can't infer it, ONE usage note,
// 2–4 real collocations.
export const C1_WORDS: RawWord[] = [
  {
    word: "consolidar", definition: "to consolidate, to strengthen", category: "Business",
    example: "La empresa logró consolidar su posición en el mercado.",
    synonyms: ["afianzar", "reforzar"],
    usage: {
      note: "Make something already established firmer and lasting (a position, power, friendship); afianzar/reforzar are close, but consolidar stresses durable stability.",
      examples: ["Con los años, consolidó su prestigio como cirujano."],
      collocations: ["consolidar una posición", "consolidar el poder", "consolidar una amistad"],
    },
  },
  {
    word: "vislumbrar", definition: "to glimpse, to make out faintly", category: "Arts",
    example: "Apenas se podía vislumbrar la costa entre la niebla.",
    synonyms: ["entrever", "atisbar"],
    usage: {
      note: "Literally to barely make out through fog/distance; very common figuratively for faintly perceiving a possibility. Stronger 'barely' sense than entrever/atisbar.",
      examples: ["Por fin vislumbramos una salida al conflicto."],
      collocations: ["vislumbrar una solución", "vislumbrar la costa", "vislumbrar un futuro"],
    },
  },
  {
    word: "esbozar", definition: "to sketch, to outline", category: "Academic",
    example: "El ponente esbozó las líneas generales del proyecto.",
    synonyms: ["bosquejar", "perfilar"],
    usage: {
      note: "Rough out in broad strokes — a plan, an idea, or even a faint smile (esbozar una sonrisa); the most idiomatic of its synonyms for plans and ideas.",
      examples: ["En la reunión esbozaremos las primeras ideas."],
      collocations: ["esbozar un plan", "esbozar una sonrisa", "esbozar las líneas generales"],
    },
  },
  {
    word: "acentuar", definition: "to accentuate, to intensify", category: "Society",
    example: "La crisis acentuó las diferencias entre regiones.",
    synonyms: ["intensificar", "agravar"],
    usage: {
      grammar: "also reflexive: acentuarse",
      note: "Make an existing quality or contrast more pronounced; like intensificar but implies sharpening something already there. Reflexive = to become more marked.",
      examples: ["La sequía acentúa la escasez de alimentos."],
      collocations: ["acentuar las diferencias", "acentuarse la crisis"],
    },
  },
  {
    word: "atenuar", definition: "to mitigate, to soften", category: "Politics",
    example: "Las medidas buscan atenuar el impacto económico.",
    synonyms: ["mitigar", "suavizar"],
    usage: {
      note: "Soften the force of something negative (impact, blow, pain); formal cousin of suavizar. 'Circunstancias atenuantes' = mitigating circumstances.",
      examples: ["Estas pastillas atenúan el dolor en pocos minutos."],
      collocations: ["atenuar el impacto", "atenuar los efectos", "circunstancias atenuantes"],
    },
  },
  {
    word: "menguar", definition: "to diminish, to wane", category: "Emotions",
    example: "Su entusiasmo inicial empezó a menguar con el tiempo.",
    synonyms: ["disminuir", "decrecer"],
    usage: {
      note: "Wane or shrink gradually (enthusiasm, light, the moon — luna menguante); more literary than disminuir.",
      examples: ["Con el paso de los días, menguaron las provisiones."],
      collocations: ["menguar el entusiasmo", "luna menguante"],
    },
  },
  {
    word: "incrementar", definition: "to increase, to raise", category: "Business",
    example: "El plan pretende incrementar la productividad.",
    synonyms: ["aumentar", "elevar"],
    usage: {
      grammar: "also reflexive: incrementarse",
      note: "Formal/business 'to increase', often with figures or output; interchangeable with aumentar but more technical.",
      examples: ["La empresa ha incrementado sus exportaciones un 20%."],
      collocations: ["incrementar la productividad", "incrementar las ventas"],
    },
  },
  {
    word: "ponderar", definition: "to weigh up, to consider carefully", category: "Academic",
    example: "Conviene ponderar los riesgos antes de decidir.",
    synonyms: ["sopesar", "valorar"],
    usage: {
      note: "Weigh up pros and cons carefully before deciding; sopesar is the everyday equivalent. (Also formally 'to praise'.)",
      examples: ["El tribunal ponderó todas las pruebas antes del fallo."],
      collocations: ["ponderar los riesgos", "ponderar los pros y los contras"],
    },
  },
  {
    word: "discrepar", definition: "to disagree, to differ", category: "Academic",
    example: "Los expertos discrepan sobre las causas del fenómeno.",
    synonyms: ["disentir"],
    usage: {
      grammar: "+ de / en / sobre",
      note: "Disagree, esp. in formal or academic debate: discrepar de alguien, en/sobre algo. More formal than 'no estar de acuerdo'.",
      examples: ["Discrepé de su análisis en varios puntos."],
      collocations: ["discrepar de la opinión", "discrepar en algo"],
    },
  },
  {
    word: "matizar", definition: "to qualify, to add nuance to", category: "Academic",
    example: "El autor matiza sus afirmaciones en el segundo capítulo.",
    synonyms: ["puntualizar", "precisar"],
    usage: {
      note: "Add qualifications so a statement isn't taken absolutely — a key academic verb. precisar/puntualizar overlap, but matizar specifically softens and nuances.",
      examples: ["Los autores matizaron sus conclusiones en la segunda edición."],
      collocations: ["matizar una afirmación", "matizar las palabras"],
    },
  },
  {
    word: "constatar", definition: "to verify, to confirm (a fact)", category: "Science",
    example: "El estudio permitió constatar una mejora notable.",
    synonyms: ["comprobar", "verificar"],
    usage: {
      note: "Establish a fact through observation or evidence; formal, frequent in reports. comprobar is the everyday word.",
      examples: ["Los inspectores constataron varias irregularidades."],
      collocations: ["constatar una mejora", "constatar los hechos"],
    },
  },
  {
    word: "subrayar", definition: "to underline, to emphasise", category: "Academic",
    example: "El informe subraya la urgencia de actuar.",
    synonyms: ["recalcar", "resaltar"],
    usage: {
      note: "Literally to underline; extremely common figuratively = to stress a point. The most neutral-formal of its synonyms.",
      examples: ["El profesor subrayó la importancia de citar las fuentes."],
      collocations: ["subrayar la importancia", "subrayar la urgencia"],
    },
  },
  {
    word: "aludir", definition: "to allude, to refer to", category: "Politics",
    example: "El ministro aludió a la situación sin dar detalles.",
    synonyms: ["mencionar", "referirse"],
    usage: {
      grammar: "+ a",
      note: "Refer to something indirectly; always 'aludir a algo/alguien'. 'Darse por aludido' = to take a remark personally.",
      examples: ["El informe alude repetidamente a ese precedente."],
      collocations: ["aludir a un tema", "darse por aludido"],
    },
  },
  {
    word: "rehuir", definition: "to avoid, to shy away from", category: "Politics",
    example: "Rehuyó la pregunta más comprometida con elegancia.",
    synonyms: ["eludir", "evitar"],
    usage: {
      grammar: "irregular: rehúyo, rehúye",
      note: "Shy away from a question, responsibility or contact, almost by instinct; slightly more evasive than eludir/evitar.",
      examples: ["De niño rehuía el contacto con los desconocidos."],
      collocations: ["rehuir la pregunta", "rehuir el contacto"],
    },
  },
  {
    word: "eludir", definition: "to evade, to dodge", category: "Law",
    example: "No se puede eludir la responsabilidad indefinidamente.",
    synonyms: ["evadir", "esquivar"],
    usage: {
      note: "Deliberately evade a responsibility, topic or the law; cooler and more calculated than evitar.",
      examples: ["El sospechoso eludió la vigilancia policial."],
      collocations: ["eludir la responsabilidad", "eludir el tema", "eludir la justicia"],
    },
  },
  {
    word: "rebatir", definition: "to refute, to counter", category: "Law",
    example: "El abogado supo rebatir todos los argumentos contrarios.",
    synonyms: ["refutar", "contradecir"],
    usage: {
      note: "Counter an argument point by point; near refutar, but emphasises arguing back rather than conclusively disproving.",
      examples: ["Rebatió cada acusación con datos concretos."],
      collocations: ["rebatir un argumento", "rebatir las críticas"],
    },
  },
  {
    word: "refutar", definition: "to refute, to disprove", category: "Science",
    example: "Los datos refutan por completo aquella hipótesis.",
    synonyms: ["rebatir", "desmentir"],
    usage: {
      note: "Prove an argument or hypothesis false, usually with evidence; stronger and more conclusive than rebatir.",
      examples: ["El nuevo experimento refutó la teoría anterior."],
      collocations: ["refutar una hipótesis", "refutar una teoría"],
    },
  },
  {
    word: "corroborar", definition: "to corroborate, to back up", category: "Law",
    example: "Varios testigos corroboraron su versión de los hechos.",
    synonyms: ["confirmar", "ratificar"],
    usage: {
      note: "Back up a claim with further evidence or testimony; formal, frequent in law and science. confirmar is the everyday word.",
      examples: ["Las imágenes corroboran su testimonio."],
      collocations: ["corroborar una versión", "corroborar los datos"],
    },
  },
  {
    word: "discernir", definition: "to discern, to distinguish", category: "Academic",
    example: "Es difícil discernir lo esencial de lo accesorio.",
    synonyms: ["distinguir", "diferenciar"],
    usage: {
      grammar: "irregular: discierno",
      note: "Tell apart things that are close or subtle (essential vs trivial, right vs wrong); more cognitive than plain distinguir.",
      examples: ["A esa edad ya disciernen entre la realidad y la ficción."],
      collocations: ["discernir lo esencial", "discernir el bien del mal"],
    },
  },
  {
    word: "deslindar", definition: "to delimit, to separate clearly", category: "Law",
    example: "Hay que deslindar las responsabilidades de cada parte.",
    synonyms: ["delimitar", "separar"],
    usage: {
      note: "Draw clear boundaries between things, esp. responsibilities or concepts; formal/legal, often 'deslindar responsabilidades'.",
      examples: ["El juez deslindó las competencias de cada organismo."],
      collocations: ["deslindar responsabilidades", "deslindar competencias"],
    },
  },
  {
    word: "abordar", definition: "to tackle, to address (an issue)", category: "Academic",
    example: "El congreso abordará los retos de la educación.",
    synonyms: ["tratar", "afrontar"],
    usage: {
      note: "The go-to formal verb for taking on a problem, task or person; also literally 'to board' a vehicle.",
      examples: ["El documental aborda el problema desde varios ángulos."],
      collocations: ["abordar un problema", "abordar un tema", "abordar un reto"],
    },
  },
  {
    word: "afianzar", definition: "to secure, to reinforce", category: "Politics",
    example: "El acuerdo sirvió para afianzar la alianza entre ambos.",
    synonyms: ["consolidar", "asegurar"],
    usage: {
      grammar: "also reflexive: afianzarse",
      note: "Make something firm and secure (an alliance, position, knowledge); near consolidar but stresses giving solid support. Reflexive = to establish oneself.",
      examples: ["Con cada victoria, el equipo afianzó su liderato."],
      collocations: ["afianzar una alianza", "afianzarse en el cargo"],
    },
  },
  {
    word: "propiciar", definition: "to foster, to bring about", category: "Politics",
    example: "El diálogo propició un clima de mayor confianza.",
    synonyms: ["favorecer", "facilitar"],
    usage: {
      note: "Create the favourable conditions for something to happen; subtler than provocar — it enables rather than directly causes.",
      examples: ["Un buen ambiente propicia la creatividad."],
      collocations: ["propiciar el diálogo", "propiciar un clima de confianza"],
    },
  },
  {
    word: "suscitar", definition: "to arouse, to provoke (interest/debate)", category: "Society",
    example: "La propuesta suscitó un intenso debate público.",
    synonyms: ["provocar", "generar"],
    usage: {
      note: "Stir up an abstract reaction — interest, debate, doubt, suspicion; near provocar but more neutral and formal.",
      examples: ["Sus declaraciones suscitan polémica cada semana."],
      collocations: ["suscitar interés", "suscitar un debate", "suscitar dudas"],
    },
  },
  {
    word: "desencadenar", definition: "to trigger, to unleash", category: "Politics",
    example: "La noticia desencadenó una ola de protestas.",
    synonyms: ["provocar", "originar"],
    usage: {
      grammar: "also reflexive: desencadenarse",
      note: "Trigger a chain of events (crisis, protests, reaction) — vivid image of breaking a chain. Reflexive for the events themselves.",
      examples: ["La medida desencadena reacciones encontradas."],
      collocations: ["desencadenar una crisis", "desencadenar una reacción"],
    },
  },
  {
    word: "paliar", definition: "to alleviate, to ease", category: "Society",
    example: "El subsidio ayudó a paliar los efectos del paro.",
    synonyms: ["aliviar", "mitigar"],
    usage: {
      note: "Ease the effects or symptoms of a problem without curing it (poverty, pain); formal cousin of aliviar. Cf. 'cuidados paliativos'.",
      examples: ["El gobierno palió la crisis con ayudas directas."],
      collocations: ["paliar los efectos", "paliar la situación", "cuidados paliativos"],
    },
  },
  {
    word: "subsanar", definition: "to rectify, to put right", category: "Business",
    example: "La empresa se comprometió a subsanar los errores.",
    synonyms: ["corregir", "remediar"],
    usage: {
      note: "Put right an error, defect or omission, esp. administrative or legal; more formal and specific than corregir.",
      examples: ["La empresa subsanó el fallo en cuestión de horas."],
      collocations: ["subsanar un error", "subsanar deficiencias"],
    },
  },
  {
    word: "acatar", definition: "to abide by, to comply with", category: "Law",
    example: "Todos deben acatar las decisiones del tribunal.",
    synonyms: ["obedecer", "cumplir"],
    usage: {
      note: "Obey rules, authority or a ruling — often reluctantly but dutifully; a stronger sense of submission than cumplir.",
      examples: ["Aunque no le gustó, acató la orden sin rechistar."],
      collocations: ["acatar las normas", "acatar una decisión", "acatar la ley"],
    },
  },
  {
    word: "vulnerar", definition: "to violate, to infringe", category: "Law",
    example: "La medida vulnera derechos fundamentales.",
    synonyms: ["infringir", "transgredir"],
    usage: {
      note: "Violate a right, law or principle; formal/legal and always abstract objects, never physical ones.",
      examples: ["La sentencia concluyó que se vulneraron sus derechos."],
      collocations: ["vulnerar un derecho", "vulnerar la ley", "vulnerar la intimidad"],
    },
  },
  {
    word: "incurrir", definition: "to incur, to fall into (error/offence)", category: "Academic",
    example: "El informe incurre en varias contradicciones.",
    synonyms: ["cometer"],
    usage: {
      grammar: "+ en",
      note: "Always 'incurrir en' — to fall into an error, contradiction, cost or offence. Formal.",
      examples: ["El banco incurrió en graves pérdidas ese trimestre."],
      collocations: ["incurrir en un error", "incurrir en gastos", "incurrir en un delito"],
    },
  },
  {
    word: "entablar", definition: "to start, to strike up (a relationship/talks)", category: "Politics",
    example: "Las partes acordaron entablar negociaciones.",
    synonyms: ["iniciar", "establecer"],
    usage: {
      note: "Initiate something that unfolds between parties — talks, a lawsuit, a conversation, a friendship; more specific than plain iniciar.",
      examples: ["Pronto entablaron una sólida amistad."],
      collocations: ["entablar negociaciones", "entablar una conversación", "entablar amistad"],
    },
  },
  {
    word: "deliberar", definition: "to deliberate", category: "Law",
    example: "El jurado se retiró a deliberar durante horas.",
    synonyms: ["debatir", "discutir"],
    usage: {
      grammar: "+ sobre",
      note: "Debate formally before reaching a decision (juries, committees); implies weighing options, not just discussing.",
      examples: ["El jurado deliberó durante toda la tarde."],
      collocations: ["deliberar sobre un caso", "retirarse a deliberar"],
    },
  },
  {
    word: "dictaminar", definition: "to rule, to give a verdict", category: "Law",
    example: "El comité dictaminó a favor del demandante.",
    synonyms: ["sentenciar", "resolver"],
    usage: {
      note: "Issue an expert ruling or verdict (court, committee, doctor); formal and technical.",
      examples: ["El perito dictaminará la causa del incendio."],
      collocations: ["dictaminar a favor", "dictaminar sobre la causa"],
    },
  },
  {
    word: "promulgar", definition: "to enact, to promulgate (a law)", category: "Law",
    example: "El parlamento promulgó la nueva normativa.",
    synonyms: ["aprobar", "decretar"],
    usage: {
      note: "Officially put a law or decree into force; aprobar is broader (any approval), promulgar is the formal legislative act.",
      examples: ["El rey promulgará la ley la próxima semana."],
      collocations: ["promulgar una ley", "promulgar un decreto"],
    },
  },
  {
    word: "derogar", definition: "to repeal, to abolish", category: "Law",
    example: "El gobierno decidió derogar la antigua ley.",
    synonyms: ["abolir", "anular"],
    usage: {
      note: "Repeal an existing law — the exact opposite of promulgar; formal/legal only.",
      examples: ["El nuevo gobierno derogó varios decretos polémicos."],
      collocations: ["derogar una ley", "derogar una norma"],
    },
  },
  {
    word: "índole", definition: "nature, kind, sort", category: "Academic",
    example: "Surgieron problemas de índole técnica.",
    synonyms: ["naturaleza", "tipo"],
    usage: {
      grammar: "f.",
      note: "The 'nature/kind' of something abstract; almost always 'de índole + adjective' (de índole técnica/social). naturaleza is more general.",
      collocations: ["de índole técnica", "de índole social", "problemas de índole..."],
    },
  },
  {
    word: "envergadura", definition: "scale, scope, importance", category: "Business",
    example: "Es un proyecto de gran envergadura.",
    synonyms: ["magnitud", "alcance"],
    usage: {
      grammar: "f.",
      note: "The scale or significance of an undertaking (also a bird's wingspan); 'de gran envergadura' = large-scale.",
      collocations: ["de gran envergadura", "un proyecto de envergadura"],
    },
  },
  {
    word: "alcance", definition: "reach, scope", category: "Academic",
    example: "Aún no se conoce el alcance real del problema.",
    synonyms: ["extensión"],
    usage: {
      grammar: "m.",
      note: "Reach or scope; 'al alcance de' = within reach of, 'de largo alcance' = far-reaching.",
      collocations: ["el alcance del problema", "al alcance de la mano", "de largo alcance"],
    },
  },
  {
    word: "vertiente", definition: "aspect, facet; slope", category: "Academic",
    example: "El asunto tiene una clara vertiente ética.",
    synonyms: ["faceta", "aspecto"],
    usage: {
      grammar: "f.",
      note: "One facet or side of an issue (also a mountainside); use to flag a single dimension of a topic. faceta is synonymous.",
      collocations: ["la vertiente ética", "la vertiente económica"],
    },
  },
  {
    word: "matiz", definition: "nuance, shade of meaning", category: "Arts",
    example: "Cada palabra aporta un matiz distinto.",
    synonyms: ["tono", "sutileza"],
    usage: {
      grammar: "m., pl. matices",
      note: "A subtle shade of meaning or colour; 'sin matices' = black-and-white/categorical.",
      collocations: ["un matiz distinto", "sin matices", "matices de significado"],
    },
  },
  {
    word: "sesgo", definition: "bias; slant", category: "Academic",
    example: "El estudio presenta un evidente sesgo ideológico.",
    synonyms: ["parcialidad", "inclinación"],
    usage: {
      grammar: "m.",
      note: "Bias or slant in data/reporting; technical in statistics ('sesgo de selección'). 'Al sesgo' = on the bias/diagonally.",
      collocations: ["sesgo ideológico", "sesgo de selección"],
    },
  },
  {
    word: "premisa", definition: "premise", category: "Academic",
    example: "Su razonamiento parte de una premisa falsa.",
    synonyms: ["supuesto"],
    usage: {
      grammar: "f.",
      note: "A premise an argument rests on; 'partir de la premisa de que...'. supuesto is close.",
      collocations: ["partir de una premisa", "una premisa falsa"],
    },
  },
  {
    word: "hipótesis", definition: "hypothesis", category: "Science",
    example: "Los datos contradicen la hipótesis inicial.",
    synonyms: ["conjetura", "suposición"],
    usage: {
      grammar: "f., invariable (la/las hipótesis)",
      note: "Hypothesis; same form singular and plural. 'Plantear/contrastar una hipótesis'.",
      collocations: ["plantear una hipótesis", "contrastar la hipótesis"],
    },
  },
  {
    word: "paradigma", definition: "paradigm, model", category: "Science",
    example: "El descubrimiento supuso un cambio de paradigma.",
    synonyms: ["modelo"],
    usage: {
      grammar: "m. (despite -a ending)",
      note: "A model or framework; 'cambio de paradigma' = paradigm shift.",
      collocations: ["cambio de paradigma", "un nuevo paradigma"],
    },
  },
  {
    word: "índice", definition: "index, rate; table of contents", category: "Finance",
    example: "El índice de desempleo bajó ligeramente.",
    synonyms: ["tasa"],
    usage: {
      grammar: "m.",
      note: "Index, rate, or table of contents — also the index finger. Use 'índice de + noun' for rates (índice de desempleo).",
      collocations: ["índice de desempleo", "índice de precios", "el índice del libro"],
    },
  },
  {
    word: "umbral", definition: "threshold", category: "Society",
    example: "Muchas familias viven por debajo del umbral de la pobreza.",
    synonyms: ["límite"],
    usage: {
      grammar: "m.",
      note: "Threshold, literal (a doorway) and figurative (umbral de la pobreza / del dolor). límite is more general.",
      collocations: ["umbral de la pobreza", "umbral del dolor"],
    },
  },
  {
    word: "auge", definition: "boom, peak, height", category: "Finance",
    example: "El turismo vive un auge sin precedentes.",
    synonyms: ["apogeo", "esplendor"],
    usage: {
      grammar: "m.",
      note: "A peak or boom; 'en pleno auge' = at its height, 'estar en auge' = to be booming. Opposite of declive.",
      collocations: ["en pleno auge", "estar en auge"],
    },
  },
  {
    word: "declive", definition: "decline, downturn", category: "Finance",
    example: "La industria entró en un lento declive.",
    synonyms: ["decadencia", "ocaso"],
    usage: {
      grammar: "m.",
      note: "Decline or downturn (also a physical slope); 'en declive' = in decline. The opposite of auge.",
      collocations: ["en declive", "el declive de la industria"],
    },
  },
  {
    word: "estancamiento", definition: "stagnation, standstill", category: "Finance",
    example: "La economía sufre un preocupante estancamiento.",
    synonyms: ["parálisis"],
    usage: {
      grammar: "m.",
      note: "Stagnation — economic or in negotiations; from estancar (to bring to a standstill). Connotes a worrying lack of progress.",
      collocations: ["estancamiento económico", "estancamiento de las negociaciones"],
    },
  },
  {
    word: "incertidumbre", definition: "uncertainty", category: "Politics",
    example: "La incertidumbre política frena la inversión.",
    synonyms: ["inseguridad"],
    usage: {
      grammar: "f.",
      note: "Abstract uncertainty about the future; opposite of certeza. inseguridad leans more personal/emotional.",
      collocations: ["incertidumbre política", "clima de incertidumbre"],
    },
  },
  {
    word: "coyuntura", definition: "situation, juncture, set of circumstances", category: "Finance",
    example: "La actual coyuntura económica es delicada.",
    synonyms: ["situación"],
    usage: {
      grammar: "f.",
      note: "The set of circumstances at a given moment, esp. economic or political; 'la coyuntura actual'. No exact one-word English match.",
      collocations: ["la coyuntura actual", "coyuntura económica"],
    },
  },
  {
    word: "repunte", definition: "upturn, rebound", category: "Finance",
    example: "Se observa un ligero repunte de las ventas.",
    synonyms: ["recuperación", "alza"],
    usage: {
      grammar: "m.",
      note: "An upturn or rebound after a dip (sales, prices, cases); journalistic-economic. Opposite of caída.",
      collocations: ["un repunte de las ventas", "repunte de los casos"],
    },
  },
  {
    word: "solvencia", definition: "solvency; reliability", category: "Finance",
    example: "El banco evaluó la solvencia del cliente.",
    synonyms: ["fiabilidad"],
    usage: {
      grammar: "f.",
      note: "Financial solvency, and figuratively reliability or competence ('con solvencia'). Adjective: solvente.",
      collocations: ["solvencia económica", "con solvencia"],
    },
  },
  {
    word: "rentabilidad", definition: "profitability, return", category: "Finance",
    example: "La rentabilidad del fondo superó las expectativas.",
    synonyms: ["rendimiento"],
    usage: {
      grammar: "f.",
      note: "Profitability or return on investment; 'rentabilidad de + noun'. Adjective rentable = profitable.",
      collocations: ["rentabilidad del fondo", "alta rentabilidad"],
    },
  },
  {
    word: "perspicaz", definition: "perceptive, shrewd", category: "Emotions",
    example: "Es una analista perspicaz y muy bien informada.",
    synonyms: ["agudo", "sagaz"],
    usage: {
      note: "Sharp at noticing what others miss; describes people and minds. agudo/sagaz are close; perspicaz stresses insight.",
      collocations: ["una mente perspicaz", "un observador perspicaz"],
    },
  },
  {
    word: "tenaz", definition: "tenacious, persistent", category: "Emotions",
    example: "Su carácter tenaz le permitió superar la adversidad.",
    synonyms: ["perseverante", "constante"],
    usage: {
      note: "Persistently determined, with a positive ring (unlike obstinado). Also of stains/illnesses = stubborn.",
      collocations: ["un carácter tenaz", "un esfuerzo tenaz"],
    },
  },
  {
    word: "reticente", definition: "reluctant, reticent", category: "Emotions",
    example: "Se mostró reticente a compartir los detalles.",
    synonyms: ["reacio", "renuente"],
    usage: {
      grammar: "+ a",
      note: "Reluctant, holding back: 'reticente a + infinitive'. reacio is synonymous. Note it means reluctance, not the English 'reticent = quiet'.",
      collocations: ["reticente a hablar", "mostrarse reticente"],
    },
  },
  {
    word: "obstinado", definition: "obstinate, stubborn", category: "Emotions",
    example: "Es tan obstinado que nunca admite un error.",
    synonyms: ["terco", "testarudo"],
    usage: {
      note: "Stubborn in a negative, won't-budge way; stronger and less admiring than tenaz. terco/testarudo are the everyday equivalents.",
      collocations: ["obstinado en su error", "un carácter obstinado"],
    },
  },
  {
    word: "íntegro", definition: "honest, upright; whole", category: "Emotions",
    example: "Todos lo consideran un profesional íntegro.",
    synonyms: ["honesto", "recto"],
    usage: {
      note: "Of a person = honest and upright; of a thing = whole/entire (el texto íntegro). honesto covers only the moral sense.",
      collocations: ["una persona íntegra", "el documento íntegro"],
    },
  },
  {
    word: "altruista", definition: "altruistic, selfless", category: "Society",
    example: "Dedica su tiempo a causas altruistas.",
    synonyms: ["generoso", "desinteresado"],
    usage: {
      grammar: "invariable (m./f.)",
      note: "Selfless, putting others first; same form for both genders. Opposite of egoísta. Noun: el/la altruista.",
      collocations: ["causas altruistas", "un gesto altruista"],
    },
  },
  {
    word: "indiferente", definition: "indifferent, unconcerned", category: "Emotions",
    example: "Permaneció indiferente ante las críticas.",
    synonyms: ["impasible", "apático"],
    usage: {
      grammar: "+ a / ante",
      note: "Unmoved or uninterested; 'serle indiferente a alguien' = to not matter to someone. impasible stresses outward calm.",
      collocations: ["indiferente ante las críticas", "me es indiferente"],
    },
  },
  {
    word: "susceptible", definition: "touchy; liable to", category: "Emotions",
    example: "Es muy susceptible a cualquier comentario.",
    synonyms: ["sensible"],
    usage: {
      grammar: "+ de / a",
      note: "Two senses: (of a person) touchy, easily offended; (+ de) liable to / capable of — 'susceptible de mejora'.",
      collocations: ["susceptible de mejora", "una persona susceptible"],
    },
  },
  {
    word: "arraigado", definition: "deep-rooted, ingrained", category: "Culture",
    example: "Es una costumbre profundamente arraigada en la región.",
    synonyms: ["enraizado"],
    usage: {
      note: "Deep-rooted — customs, beliefs, fears; from arraigar (to take root). 'Profundamente arraigado' = thoroughly entrenched.",
      collocations: ["una costumbre arraigada", "profundamente arraigado"],
    },
  },
  {
    word: "imprescindible", definition: "essential, indispensable", category: "Business",
    example: "Su colaboración fue imprescindible para el éxito.",
    synonyms: ["esencial", "indispensable"],
    usage: {
      note: "Absolutely essential — something you cannot do without; stronger than necesario. 'Es imprescindible + infinitive'.",
      collocations: ["es imprescindible", "un requisito imprescindible"],
    },
  },
  {
    word: "controvertido", definition: "controversial", category: "Politics",
    example: "Tomó una decisión muy controvertida.",
    synonyms: ["polémico", "discutido"],
    usage: {
      note: "Controversial — describes decisions, figures and topics. polémico is the everyday synonym.",
      collocations: ["una decisión controvertida", "un tema controvertido"],
    },
  },
  {
    word: "rotundo", definition: "categorical, resounding", category: "Society",
    example: "Dio una respuesta rotunda y sin matices.",
    synonyms: ["tajante", "categórico"],
    usage: {
      note: "Categorical and emphatic — a 'no', or a success (un éxito rotundo); leaves no room for doubt. tajante is close.",
      collocations: ["un no rotundo", "un éxito rotundo"],
    },
  },
  {
    word: "ambiguo", definition: "ambiguous", category: "Academic",
    example: "Su declaración fue deliberadamente ambigua.",
    synonyms: ["equívoco", "impreciso"],
    usage: {
      note: "Open to more than one reading; can be deliberate ('deliberadamente ambiguo'). Noun: ambigüedad.",
      collocations: ["deliberadamente ambiguo", "una respuesta ambigua"],
    },
  },
  {
    word: "exhaustivo", definition: "exhaustive, thorough", category: "Academic",
    example: "Realizaron un análisis exhaustivo de los datos.",
    synonyms: ["minucioso", "completo"],
    usage: {
      note: "Covering every last detail (analysis, search, list); minucioso stresses care, exhaustivo stresses completeness.",
      collocations: ["un análisis exhaustivo", "una búsqueda exhaustiva"],
    },
  },
  {
    word: "pertinente", definition: "relevant, pertinent", category: "Academic",
    example: "Hizo varias observaciones muy pertinentes.",
    synonyms: ["oportuno", "adecuado"],
    usage: {
      note: "Relevant and apt to the matter at hand; also 'las medidas pertinentes' = the appropriate measures. oportuno is close.",
      collocations: ["una observación pertinente", "las medidas pertinentes"],
    },
  },
  {
    word: "verosímil", definition: "credible, plausible", category: "Academic",
    example: "La explicación resulta del todo verosímil.",
    synonyms: ["creíble", "plausible"],
    usage: {
      note: "Believable, esp. of stories and explanations; literally 'truth-like'. Opposite inverosímil; creíble is the everyday word.",
      collocations: ["una explicación verosímil", "poco verosímil"],
    },
  },
  {
    word: "endeble", definition: "flimsy, feeble", category: "Academic",
    example: "El argumento se apoya en bases endebles.",
    synonyms: ["frágil", "débil"],
    usage: {
      note: "Weak and likely to give way — arguments, structures, health; more dismissive than débil. Opposite of sólido.",
      collocations: ["un argumento endeble", "bases endebles"],
    },
  },
  {
    word: "sólido", definition: "solid, sound", category: "Academic",
    example: "Presentó una argumentación sólida y coherente.",
    synonyms: ["firme", "consistente"],
    usage: {
      note: "Solid and sound (argument, knowledge, company); the positive opposite of endeble. firme/consistente are close.",
      collocations: ["una argumentación sólida", "conocimientos sólidos"],
    },
  },
  {
    word: "vigente", definition: "in force, current, valid", category: "Law",
    example: "La normativa sigue vigente hasta nuevo aviso.",
    synonyms: ["válido", "actual"],
    usage: {
      note: "Currently in force — law, contract, ideas; 'seguir vigente' = to still apply. Opposite of derogado/caduco.",
      collocations: ["la ley vigente", "seguir vigente"],
    },
  },
  {
    word: "inminente", definition: "imminent, impending", category: "Politics",
    example: "Se temía una crisis inminente.",
    synonyms: ["próximo", "cercano"],
    usage: {
      note: "About to happen at any moment, usually something feared (crisis, danger, collapse). próximo is neutral.",
      collocations: ["un peligro inminente", "una crisis inminente"],
    },
  },
  {
    word: "paulatino", definition: "gradual", category: "Society",
    example: "Se observa un cambio paulatino en los hábitos.",
    synonyms: ["progresivo", "gradual"],
    usage: {
      note: "Gradual and steady; a more formal/literary near-synonym of progresivo. Adverb: paulatinamente.",
      collocations: ["un cambio paulatino", "de forma paulatina"],
    },
  },
  {
    word: "minucioso", definition: "meticulous, detailed", category: "Academic",
    example: "Llevó a cabo un trabajo minucioso y riguroso.",
    synonyms: ["detallado", "meticuloso"],
    usage: {
      note: "Painstakingly thorough, attentive to every small detail — of people or work. detallado is close; minucioso adds care.",
      collocations: ["un trabajo minucioso", "un examen minucioso"],
    },
  },
  {
    word: "riguroso", definition: "rigorous, strict", category: "Science",
    example: "Aplican un control de calidad muy riguroso.",
    synonyms: ["estricto", "severo"],
    usage: {
      note: "Rigorous or strict — method, control, even climate ('un invierno riguroso'); implies no laxity. estricto is close.",
      collocations: ["un control riguroso", "un análisis riguroso"],
    },
  },
  {
    word: "índice de audiencia", definition: "audience rating", category: "Arts",
    example: "El programa lidera el índice de audiencia.",
    usage: {
      grammar: "m.",
      note: "The audience/viewer ratings of a TV or radio show — the equivalent of 'ratings/share'. 'Liderar el índice de audiencia'.",
      collocations: ["liderar el índice de audiencia", "subir el índice de audiencia"],
    },
  },
  {
    word: "trayectoria", definition: "career path, trajectory", category: "Business",
    example: "Tiene una larga trayectoria en el periodismo.",
    synonyms: ["recorrido"],
    usage: {
      grammar: "f.",
      note: "A career path or track record over time (also a physical trajectory); 'una larga trayectoria'. recorrido is close.",
      collocations: ["una larga trayectoria", "trayectoria profesional"],
    },
  },
  {
    word: "cometido", definition: "task, remit, role", category: "Business",
    example: "Cada miembro conoce bien su cometido.",
    synonyms: ["función", "tarea"],
    usage: {
      grammar: "m.",
      note: "An assigned task or remit; 'cumplir su cometido'. función/tarea are close, but cometido stresses the duty entrusted.",
      collocations: ["cumplir su cometido", "su cometido principal"],
    },
  },
  {
    word: "índole social", definition: "social nature", category: "Society",
    example: "Se trata de un problema de índole social.",
    usage: {
      note: "Set phrase = 'of a social nature' — one instance of 'de índole + adj.' (see índole). Used to classify a problem's type.",
      collocations: ["un problema de índole social", "asuntos de índole social"],
    },
  },
  {
    word: "menoscabar", definition: "to undermine, to damage", category: "Society",
    example: "Aquellas palabras menoscabaron su reputación.",
    synonyms: ["dañar", "perjudicar"],
    usage: {
      note: "Undermine or diminish something valued — reputation, rights, health; formal and abstract, where dañar is everyday.",
      examples: ["El escándalo menoscaba su credibilidad día a día."],
      collocations: ["menoscabar la reputación", "menoscabar los derechos"],
    },
  },
  {
    word: "ensalzar", definition: "to praise, to extol", category: "Society",
    example: "La prensa ensalzó la labor del equipo médico.",
    synonyms: ["elogiar", "alabar"],
    usage: {
      note: "Praise highly or extol; more elevated than elogiar. Opposite of menospreciar.",
      examples: ["Todos ensalzan su generosidad."],
      collocations: ["ensalzar la labor", "ensalzar las virtudes"],
    },
  },
  {
    word: "desprestigiar", definition: "to discredit", category: "Politics",
    example: "La campaña pretendía desprestigiar al rival.",
    synonyms: ["difamar", "desacreditar"],
    usage: {
      grammar: "also reflexive: desprestigiarse",
      note: "Damage someone's standing, often deliberately; difamar implies outright lies, desprestigiar just erodes prestige. Reflexive = to lose credibility.",
      examples: ["Esos rumores lo desprestigiaron ante sus colegas."],
      collocations: ["desprestigiar al rival", "una campaña para desprestigiar"],
    },
  },
  {
    word: "reivindicar", definition: "to claim, to demand (rights)", category: "Politics",
    example: "Los trabajadores salieron a reivindicar sus derechos.",
    synonyms: ["exigir", "reclamar"],
    usage: {
      note: "Demand rights or recognition as one's due; also to claim responsibility for (un atentado). Stronger and more political than simple pedir.",
      examples: ["Los vecinos reivindican más zonas verdes en el barrio."],
      collocations: ["reivindicar derechos", "reivindicar un atentado"],
    },
  },
  {
    word: "consensuar", definition: "to reach a consensus on", category: "Politics",
    example: "Lograron consensuar una postura común.",
    synonyms: ["acordar", "pactar"],
    usage: {
      note: "Hammer out an agreement everyone accepts (from consenso); acordar is close but consensuar stresses the joint process.",
      examples: ["Tras horas de debate, consensuaron el texto final."],
      collocations: ["consensuar una postura", "consensuar un acuerdo"],
    },
  },
  {
    word: "delegar", definition: "to delegate", category: "Business",
    example: "Un buen líder sabe delegar responsabilidades.",
    synonyms: ["encomendar"],
    usage: {
      grammar: "+ en",
      note: "Hand responsibility to someone — 'delegar algo en alguien'. A key management verb.",
      examples: ["Delegó la gestión diaria en su socio de confianza."],
      collocations: ["delegar responsabilidades", "delegar funciones", "delegar en alguien"],
    },
  },
  {
    word: "supervisar", definition: "to supervise, to oversee", category: "Business",
    example: "Se encarga de supervisar todo el proceso.",
    synonyms: ["controlar", "vigilar"],
    usage: {
      note: "Oversee work or people to make sure it's done right; controlar/vigilar overlap, but supervisar is the neutral professional term.",
      examples: ["Un ingeniero supervisa cada fase de la obra."],
      collocations: ["supervisar el proceso", "supervisar a un equipo"],
    },
  },
  {
    word: "optimizar", definition: "to optimise", category: "Technology",
    example: "El software ayuda a optimizar los recursos disponibles.",
    synonyms: ["mejorar", "rentabilizar"],
    usage: {
      note: "Get the most out of resources or processes; rentabilizar focuses on profit, optimizar on efficiency.",
      examples: ["El nuevo algoritmo optimizó los tiempos de carga."],
      collocations: ["optimizar los recursos", "optimizar el rendimiento"],
    },
  },
  {
    word: "depurar", definition: "to refine, to debug, to purge", category: "Technology",
    example: "Tardaron semanas en depurar el sistema.",
    synonyms: ["pulir", "refinar"],
    usage: {
      note: "Refine or purify — code (debug), a system, prose, or politically to purge. pulir/refinar cover the 'polish' sense.",
      examples: ["Los programadores depuraron el código durante días."],
      collocations: ["depurar un sistema", "depurar el código", "depurar responsabilidades"],
    },
  },
  {
    word: "implementar", definition: "to implement", category: "Business",
    example: "La empresa decidió implementar nuevas políticas.",
    synonyms: ["aplicar", "ejecutar"],
    usage: {
      note: "Put a plan, policy or system into practice; aplicar/ejecutar are close, implementar is the modern technocratic term.",
      examples: ["El hospital ya ha implementado el nuevo protocolo."],
      collocations: ["implementar políticas", "implementar un sistema"],
    },
  },
  {
    word: "desplegar", definition: "to deploy, to unfold", category: "Politics",
    example: "El ejército desplegó tropas en la frontera.",
    synonyms: ["extender"],
    usage: {
      grammar: "also reflexive: desplegarse",
      note: "Deploy (troops, resources, effort) or unfold/spread out; wide literal and figurative range.",
      examples: ["La empresa desplegará la red en todo el país."],
      collocations: ["desplegar tropas", "desplegar recursos", "desplegar esfuerzos"],
    },
  },
  {
    word: "vanguardia", definition: "forefront, avant-garde", category: "Science",
    example: "El laboratorio está a la vanguardia de la investigación.",
    synonyms: ["avanzada"],
    usage: {
      grammar: "f.",
      note: "The cutting edge or avant-garde; 'a la vanguardia de' = at the forefront of. Opposite of retaguardia.",
      collocations: ["a la vanguardia de", "la vanguardia artística"],
    },
  },
  {
    word: "indagar", definition: "to investigate, to inquire", category: "Law",
    example: "La comisión indagará las causas del incidente.",
    synonyms: ["investigar", "averiguar"],
    usage: {
      grammar: "+ en / sobre",
      note: "Probe or inquire into causes and facts; more investigative than preguntar, while averiguar focuses on finding out.",
      examples: ["La policía indagó en su pasado durante meses."],
      collocations: ["indagar en las causas", "indagar sobre un asunto"],
    },
  },
  {
    word: "esgrimir", definition: "to put forward, to wield (an argument)", category: "Law",
    example: "Esgrimió razones de peso para justificar su decisión.",
    synonyms: ["alegar", "argüir"],
    usage: {
      note: "Wield an argument or reason like a weapon in debate — a figurative use of 'to fence'. alegar/argüir are plainer.",
      examples: ["Siempre esgrime los mismos argumentos."],
      collocations: ["esgrimir argumentos", "esgrimir razones"],
    },
  },
  {
    word: "acaecer", definition: "to occur, to happen (formal)", category: "Law",
    example: "Los hechos acaecieron durante la madrugada.",
    synonyms: ["suceder", "ocurrir"],
    usage: {
      grammar: "formal, 3rd person only",
      note: "Literary/formal 'to happen', used only of events in the 3rd person (los hechos acaecieron). suceder/ocurrir are everyday.",
      examples: ["Nadie imaginaba lo que acaecería aquella noche."],
      collocations: ["los hechos acaecieron", "acaecer un suceso"],
    },
  },
  {
    word: "perdurar", definition: "to endure, to last", category: "Culture",
    example: "Su legado perdura hasta nuestros días.",
    synonyms: ["permanecer", "subsistir"],
    usage: {
      note: "Live on or last over time — a legacy, memory, custom; emphasises endurance, where permanecer is more static.",
      examples: ["Su obra perdurará durante generaciones."],
      collocations: ["perdurar en el tiempo", "su legado perdura"],
    },
  },
  {
    word: "forjar", definition: "to forge, to build (a future/character)", category: "Society",
    example: "Supo forjar una carrera brillante con esfuerzo.",
    synonyms: ["construir", "crear"],
    usage: {
      grammar: "also reflexive: forjarse",
      note: "Build something through effort — a career, character, friendship, future; a metaphor from metalworking. 'Forjarse un futuro'.",
      examples: ["A base de esfuerzo, forjó una reputación intachable."],
      collocations: ["forjar una carrera", "forjarse un futuro", "forjar el carácter"],
    },
  },
  {
    word: "índole íntima", definition: "intimate / private nature", category: "Emotions",
    example: "Prefirió no hablar de asuntos de índole íntima.",
    usage: {
      note: "Set phrase = 'of a private/personal nature' — one instance of 'de índole + adj.', used for delicate, intimate matters.",
      collocations: ["asuntos de índole íntima", "cuestiones de índole íntima"],
    },
  },
  {
    word: "recelo", definition: "suspicion, mistrust", category: "Emotions",
    example: "Lo recibieron con cierto recelo al principio.",
    synonyms: ["desconfianza", "sospecha"],
    usage: {
      grammar: "m.",
      note: "Wary mistrust; 'con recelo' = warily. desconfianza is close, but recelo adds a guarded, instinctive edge.",
      collocations: ["con recelo", "mirar con recelo"],
    },
  },
  {
    word: "desdén", definition: "disdain, contempt", category: "Emotions",
    example: "Trató la propuesta con absoluto desdén.",
    synonyms: ["desprecio", "menosprecio"],
    usage: {
      grammar: "m.",
      note: "Cold disdain; 'con desdén' = scornfully. desprecio is close, but desdén adds aloof indifference.",
      collocations: ["con desdén", "tratar con desdén"],
    },
  },
  {
    word: "nostalgia", definition: "nostalgia, longing", category: "Emotions",
    example: "Recordaba su infancia con cierta nostalgia.",
    synonyms: ["añoranza", "melancolía"],
    usage: {
      grammar: "f.",
      note: "Bittersweet longing for the past or home; 'sentir nostalgia de'. añoranza is close.",
      collocations: ["sentir nostalgia", "nostalgia de casa"],
    },
  },
  {
    word: "euforia", definition: "euphoria, elation", category: "Emotions",
    example: "La victoria desató la euforia entre los aficionados.",
    synonyms: ["júbilo", "entusiasmo"],
    usage: {
      grammar: "f.",
      note: "Intense elation, often collective (fans, crowds); 'desatar la euforia'. Opposite of abatimiento.",
      collocations: ["desatar la euforia", "un momento de euforia"],
    },
  },
  {
    word: "resiliencia", definition: "resilience", category: "Health",
    example: "Demostró una enorme resiliencia ante la adversidad.",
    synonyms: ["fortaleza", "entereza"],
    usage: {
      grammar: "f.",
      note: "The capacity to bounce back from adversity; a borrowed psychology term, increasingly common. fortaleza/entereza are close.",
      collocations: ["mostrar resiliencia", "resiliencia ante la adversidad"],
    },
  },
  {
    word: "agotamiento", definition: "exhaustion, depletion", category: "Health",
    example: "El agotamiento físico le obligó a descansar.",
    synonyms: ["cansancio", "fatiga"],
    usage: {
      grammar: "m.",
      note: "Exhaustion (physical or mental) or depletion of resources; from agotar. cansancio is much milder.",
      collocations: ["agotamiento físico", "agotamiento de recursos"],
    },
  },
  {
    word: "dolencia", definition: "ailment, complaint", category: "Health",
    example: "Sufre una dolencia crónica desde hace años.",
    synonyms: ["afección", "enfermedad"],
    usage: {
      grammar: "f.",
      note: "An ailment or complaint, esp. chronic or minor; gentler and more formal than enfermedad. afección is close.",
      collocations: ["una dolencia crónica", "padecer una dolencia"],
    },
  },
  {
    word: "secuela", definition: "after-effect, sequel", category: "Health",
    example: "El accidente le dejó secuelas permanentes.",
    synonyms: ["consecuencia"],
    usage: {
      grammar: "f.",
      note: "A lasting after-effect of illness or trauma (usually plural: secuelas); also a film sequel. consecuencia is more general.",
      collocations: ["dejar secuelas", "secuelas permanentes"],
    },
  },
  {
    word: "propenso", definition: "prone, liable", category: "Health",
    example: "Es propenso a sufrir resfriados en invierno.",
    synonyms: ["proclive", "predispuesto"],
    usage: {
      grammar: "+ a",
      note: "Prone or liable to (illness, mistakes): 'propenso a + noun/infinitive'. proclive is close, often for behaviours.",
      collocations: ["propenso a resfriados", "propenso a sufrir"],
    },
  },
  {
    word: "sedentario", definition: "sedentary", category: "Health",
    example: "Un estilo de vida sedentario perjudica la salud.",
    usage: {
      note: "Sedentary — of lifestyle or work, and of peoples (vs nomadic); opposite of activo/nómada. 'Vida sedentaria'.",
      collocations: ["vida sedentaria", "estilo de vida sedentario"],
    },
  },
  {
    word: "biodiversidad", definition: "biodiversity", category: "Environment",
    example: "La selva alberga una enorme biodiversidad.",
    usage: {
      grammar: "f.",
      note: "The variety of life in an ecosystem; environmental term. 'Pérdida de biodiversidad'.",
      collocations: ["pérdida de biodiversidad", "rica biodiversidad"],
    },
  },
  {
    word: "ecosistema", definition: "ecosystem", category: "Environment",
    example: "La contaminación amenaza todo el ecosistema marino.",
    usage: {
      grammar: "m. (despite -a ending)",
      note: "Ecosystem, literal and figurative (ecosistema digital). Despite the -a ending it is masculine.",
      collocations: ["ecosistema marino", "el equilibrio del ecosistema"],
    },
  },
  {
    word: "deforestación", definition: "deforestation", category: "Environment",
    example: "La deforestación avanza a un ritmo alarmante.",
    usage: {
      grammar: "f.",
      note: "Deforestation; 'avanzar/frenar la deforestación'. Opposite of reforestación.",
      collocations: ["frenar la deforestación", "la deforestación de la selva"],
    },
  },
  {
    word: "vertido", definition: "spill, discharge", category: "Environment",
    example: "El vertido de petróleo afectó a toda la costa.",
    synonyms: ["derrame"],
    usage: {
      grammar: "m.",
      note: "A spill or discharge of waste into the environment; from verter. derrame is close, often used for oil.",
      collocations: ["vertido de petróleo", "vertidos tóxicos"],
    },
  },
  {
    word: "huella", definition: "footprint, mark, trace", category: "Environment",
    example: "Cada uno puede reducir su huella de carbono.",
    synonyms: ["rastro", "marca"],
    usage: {
      grammar: "f.",
      note: "Footprint or trace, literal and figurative; 'huella de carbono' = carbon footprint, 'dejar huella' = to leave a mark, 'huellas dactilares' = fingerprints.",
      collocations: ["huella de carbono", "dejar huella", "huellas dactilares"],
    },
  },
  {
    word: "yacimiento", definition: "deposit, site (mineral/archaeological)", category: "Science",
    example: "Descubrieron un importante yacimiento arqueológico.",
    synonyms: ["mina"],
    usage: {
      grammar: "m.",
      note: "A deposit or site — mineral, oil or archaeological; context decides which. 'Yacimiento petrolífero/arqueológico'.",
      collocations: ["yacimiento arqueológico", "yacimiento petrolífero"],
    },
  },
  {
    word: "legado", definition: "legacy", category: "Culture",
    example: "Su legado artístico sigue influyendo hoy.",
    synonyms: ["herencia"],
    usage: {
      grammar: "m.",
      note: "Legacy — what someone leaves behind (cultural, artistic, or an inheritance). herencia overlaps but is more material/legal.",
      collocations: ["legado cultural", "dejar un legado"],
    },
  },
  {
    word: "acervo", definition: "heritage, body (of knowledge/works)", category: "Culture",
    example: "El museo conserva un valioso acervo cultural.",
    synonyms: ["patrimonio", "conjunto"],
    usage: {
      grammar: "m.",
      note: "A shared body of heritage, knowledge or works; formal, very often 'acervo cultural'. patrimonio is close.",
      collocations: ["acervo cultural", "el acervo común"],
    },
  },
  {
    word: "mecenas", definition: "patron, sponsor", category: "Arts",
    example: "El artista contó con el apoyo de un generoso mecenas.",
    synonyms: ["patrocinador", "benefactor"],
    usage: {
      grammar: "m./f., invariable",
      note: "A patron who funds the arts (from Maecenas); same form sg/pl. patrocinador is the modern, commercial term.",
      collocations: ["un generoso mecenas", "el mecenas de las artes"],
    },
  },
  {
    word: "narrativa", definition: "narrative", category: "Arts",
    example: "La novela destaca por su cuidada narrativa.",
    synonyms: ["relato"],
    usage: {
      grammar: "f.",
      note: "Narrative — both the craft of storytelling and, in modern usage, a political 'narrative' or spin. relato is a single story.",
      collocations: ["una cuidada narrativa", "la narrativa política"],
    },
  },
  {
    word: "estética", definition: "aesthetics; aesthetic (adj.)", category: "Arts",
    example: "La película apuesta por una estética minimalista.",
    usage: {
      grammar: "f.",
      note: "Aesthetics or a visual style ('una estética minimalista'); also the adjective estético/a, and the beauty-salon sense (centro de estética).",
      collocations: ["una estética minimalista", "la estética del film"],
    },
  },
  {
    word: "acotar", definition: "to delimit, to narrow down", category: "Academic",
    example: "Conviene acotar bien el alcance del estudio.",
    synonyms: ["delimitar", "restringir"],
    usage: {
      note: "Narrow down or delimit scope (a study, topic, quote); also to annotate. delimitar is close, acotar adds a 'fence in' sense.",
      examples: ["El comité acotó el alcance de la investigación."],
      collocations: ["acotar el alcance", "acotar el tema"],
    },
  },
  {
    word: "cotejar", definition: "to compare, to collate", category: "Academic",
    example: "Cotejaron las dos versiones para hallar diferencias.",
    synonyms: ["comparar", "contrastar"],
    usage: {
      note: "Cross-check two versions or documents side by side; formal. comparar is general, cotejar implies careful collation.",
      examples: ["El editor coteja cada cita con el original."],
      collocations: ["cotejar dos versiones", "cotejar datos"],
    },
  },
  {
    word: "dilatar", definition: "to prolong, to delay; to dilate", category: "Business",
    example: "No conviene dilatar más la decisión.",
    synonyms: ["retrasar", "prolongar"],
    usage: {
      grammar: "also reflexive: dilatarse",
      note: "Drag out or postpone (a decision) — reflexive dilatarse = to drag on; also physically to dilate (pupils). retrasar is plainer.",
      examples: ["El trámite se dilató varios meses sin explicación."],
      collocations: ["dilatar una decisión", "dilatarse en el tiempo"],
    },
  },
  {
    word: "tajante", definition: "categorical, emphatic, blunt", category: "Society",
    example: "Dio una negativa tajante, sin lugar a réplica.",
    synonyms: ["rotundo", "categórico"],
    usage: {
      note: "Blunt and categorical, allowing no reply (a 'no', a tone); near rotundo, but tajante adds a cutting edge.",
      collocations: ["una negativa tajante", "un tono tajante"],
    },
  },
  // ── Expansion batch (2026-12): C1 verbs of argument and procedure, law/
  // politics/economy nouns, precise adjectives and formal connectors.
  // APPEND ONLY: ids are index-derived.
  {
    word: "agilizar", definition: "to speed up, to streamline", category: "Business",
    example: "La nueva plataforma busca agilizar los trámites.",
    synonyms: ["acelerar", "simplificar"],
    usage: {
      note: "To make a process quicker and less cumbersome (procedures, payments, justice). acelerar is plain speed; agilizar implies removing friction.",
      examples: ["Agilizaron la entrega de los pedidos."],
      collocations: ["agilizar los trámites", "agilizar el proceso"],
    },
  },
  {
    word: "acarrear", definition: "to entail, to bring about (usually negative)", category: "Society",
    example: "Esa decisión puede acarrear graves consecuencias.",
    synonyms: ["conllevar", "ocasionar"],
    usage: {
      note: "To bring with it (problems, costs, consequences) — mostly negative. Literal sense: to haul/carry. conllevar is neutral.",
      examples: ["La sequía acarreó pérdidas millonarias."],
      collocations: ["acarrear consecuencias", "acarrear problemas"],
    },
  },
  {
    word: "conllevar", definition: "to entail, to involve", category: "Academic",
    example: "Todo cambio suele conllevar cierto riesgo.",
    synonyms: ["implicar", "suponer"],
    usage: {
      note: "Neutral 'to entail/carry with it' — a register step up from implicar/suponer. Very frequent in formal writing.",
      examples: ["El puesto conlleva mucha responsabilidad."],
      collocations: ["conllevar un riesgo", "conllevar un coste"],
    },
  },
  {
    word: "atribuir", definition: "to attribute, to ascribe", category: "Academic",
    example: "Es difícil atribuir el éxito a una sola causa.",
    synonyms: ["achacar", "imputar"],
    usage: {
      grammar: "-uir: atribuyo",
      note: "To attribute (a cause, authorship, quality) to something; also to assign powers ('atribuir competencias'). achacar = blame-tinged.",
      examples: ["Se le atribuye el cuadro a Goya."],
      collocations: ["atribuir la culpa", "atribuir competencias"],
    },
  },
  {
    word: "achacar", definition: "to blame, to put down to", category: "Society",
    example: "Suelen achacar el fracaso a la mala suerte.",
    synonyms: ["atribuir", "imputar"],
    usage: {
      note: "To put something (usually negative) down to a cause or person, often unfairly: 'achacar algo a alguien'.",
      examples: ["Achacó el retraso al tráfico."],
      collocations: ["achacar la culpa a", "achacar algo a"],
    },
  },
  {
    word: "aunar", definition: "to combine, to pool, to unite", category: "Society",
    example: "Hay que aunar esfuerzos para salir de la crisis.",
    synonyms: ["unir", "conjugar"],
    usage: {
      grammar: "accent: aúno, aúnan",
      note: "To bring together (efforts, wills, qualities); 'aunar esfuerzos' is the near-fixed phrase. Note the written accent in aúna.",
      examples: ["Su obra aúna tradición y modernidad."],
      collocations: ["aunar esfuerzos", "aunar voluntades"],
    },
  },
  {
    word: "cerciorarse", definition: "to make sure, to ascertain", category: "Academic",
    example: "Antes de firmar conviene cerciorarse de cada cláusula.",
    synonyms: ["asegurarse", "comprobar"],
    usage: {
      grammar: "reflexive, + de",
      note: "Formal 'asegurarse de': to make certain by checking. 'cerciorarse de que' + indicative.",
      examples: ["Se cercioró de que la puerta estaba cerrada."],
      collocations: ["cerciorarse de que"],
    },
  },
  {
    word: "constar", definition: "to be on record, to be stated; to consist of", category: "Law",
    example: "Quiero que conste en acta mi desacuerdo.",
    synonyms: ["figurar", "componerse"],
    usage: {
      note: "'constar en' = to appear/be recorded in (a document); 'me consta que' = I know for a fact; 'constar de' = to consist of.",
      examples: ["El curso consta de tres módulos."],
      collocations: ["que conste", "me consta que", "constar de"],
    },
  },
  {
    word: "contrarrestar", definition: "to counteract, to offset", category: "Science",
    example: "El fármaco ayuda a contrarrestar los efectos secundarios.",
    synonyms: ["compensar", "neutralizar"],
    usage: {
      note: "To counter or offset an effect (side effects, inflation, a campaign). compensar = to make up for.",
      examples: ["Contrarrestaron la subida con descuentos."],
      collocations: ["contrarrestar los efectos", "contrarrestar una tendencia"],
    },
  },
  {
    word: "desempeñar", definition: "to perform, to carry out (a role)", category: "Business",
    example: "Va a desempeñar el cargo de directora financiera.",
    synonyms: ["ejercer", "realizar"],
    usage: {
      note: "To hold/perform (a post, function, role): 'desempeñar un papel fundamental'. Noun: desempeño (performance).",
      examples: ["Desempeñó un papel clave en las negociaciones."],
      collocations: ["desempeñar un papel", "desempeñar un cargo"],
    },
  },
  {
    word: "desestimar", definition: "to dismiss, to reject (a claim)", category: "Law",
    example: "El juez decidió desestimar la demanda.",
    synonyms: ["rechazar", "denegar"],
    usage: {
      note: "Legal/administrative: to dismiss (a claim, appeal, proposal). Also 'to underestimate' is subestimar — don't confuse.",
      examples: ["Desestimaron el recurso por falta de pruebas."],
      collocations: ["desestimar una demanda", "desestimar un recurso"],
    },
  },
  {
    word: "divulgar", definition: "to disclose; to popularize", category: "Science",
    example: "No está autorizado a divulgar esa información.",
    synonyms: ["difundir", "revelar"],
    usage: {
      note: "To make known (secrets, data) or to popularize knowledge ('divulgar la ciencia'). divulgación científica = popular science.",
      examples: ["Divulgó los datos sin permiso."],
      collocations: ["divulgar información", "divulgación científica"],
    },
  },
  {
    word: "entorpecer", definition: "to hinder, to obstruct", category: "Business",
    example: "La burocracia puede entorpecer cualquier proyecto.",
    synonyms: ["obstaculizar", "dificultar"],
    usage: {
      grammar: "irregular: entorpezco",
      note: "To get in the way of, slow down (an investigation, traffic, progress). obstaculizar is near-identical; dificultar = make harder.",
      examples: ["Las obras entorpecen el tráfico."],
      collocations: ["entorpecer la investigación", "entorpecer el tráfico"],
    },
  },
  {
    word: "erradicar", definition: "to eradicate, to stamp out", category: "Society",
    example: "El objetivo es erradicar la pobreza extrema.",
    synonyms: ["eliminar", "extirpar"],
    usage: {
      note: "To wipe out completely (diseases, poverty, violence). Noun: erradicación.",
      examples: ["Erradicaron la enfermedad en una década."],
      collocations: ["erradicar la pobreza", "erradicar la violencia"],
    },
  },
  {
    word: "escatimar", definition: "to skimp on, to spare", category: "Finance",
    example: "No hay que escatimar en seguridad.",
    synonyms: ["racanear", "regatear"],
    usage: {
      note: "Mostly negative: 'no escatimar (en) esfuerzos/gastos' = to spare no effort/expense.",
      examples: ["No escatimaron en detalles."],
      collocations: ["no escatimar esfuerzos", "escatimar en gastos"],
    },
  },
  {
    word: "estipular", definition: "to stipulate", category: "Law",
    example: "El contrato debe estipular el plazo de entrega.",
    synonyms: ["establecer", "fijar"],
    usage: {
      note: "To lay down as a condition in a contract, law or agreement; 'lo estipulado' = what was agreed.",
      examples: ["La ley estipula una multa de 300 euros."],
      collocations: ["según lo estipulado", "estipular un plazo"],
    },
  },
  {
    word: "evidenciar", definition: "to show, to make evident", category: "Academic",
    example: "Los datos vuelven a evidenciar la brecha salarial.",
    synonyms: ["demostrar", "poner de manifiesto"],
    usage: {
      note: "Formal 'to reveal/show clearly' (data, a crisis, a flaw). poner de manifiesto is an equally common formal alternative.",
      examples: ["La crisis evidenció las carencias del sistema."],
      collocations: ["evidenciar un problema"],
    },
  },
  {
    word: "imperar", definition: "to prevail, to reign", category: "Society",
    example: "En la sala parecía imperar el desconcierto.",
    synonyms: ["predominar", "reinar"],
    usage: {
      note: "Of a mood, rule or idea: to prevail/dominate ('impera la ley del silencio'). Adj.: imperante.",
      examples: ["Imperó el sentido común."],
      collocations: ["imperar el caos", "la opinión imperante"],
    },
  },
  {
    word: "infringir", definition: "to infringe, to break (a rule)", category: "Law",
    example: "No pretendía infringir ninguna norma.",
    synonyms: ["violar", "quebrantar"],
    usage: {
      grammar: "g→j: infrinjo",
      note: "To break a law/rule/regulation; formal. Don't confuse with infligir (to inflict). Noun: infracción.",
      examples: ["Infringió el reglamento de tráfico."],
      collocations: ["infringir la ley", "infringir una norma"],
    },
  },
  {
    word: "instar", definition: "to urge, to press", category: "Politics",
    example: "La ONU volvió a instar a ambas partes a negociar.",
    synonyms: ["exhortar", "apremiar"],
    usage: {
      grammar: "+ a + inf. / que + subj.",
      note: "Diplomatic/news register: 'instar a alguien a + inf.' = to urge someone to. Stronger than pedir, softer than exigir.",
      examples: ["Instaron al Gobierno a que actuara."],
      collocations: ["instar a negociar"],
    },
  },
  {
    word: "mermar", definition: "to diminish, to erode", category: "Finance",
    example: "La inflación va a mermar el poder adquisitivo.",
    synonyms: ["reducir", "menguar"],
    usage: {
      note: "To shrink or erode (purchasing power, health, credibility). menguar is literary; mermar common in news. Noun: merma.",
      examples: ["La lesión mermó su rendimiento."],
      collocations: ["mermar el poder adquisitivo", "mermar la confianza"],
    },
  },
  {
    word: "obviar", definition: "to omit, to leave aside; to avoid", category: "Academic",
    example: "No podemos obviar los riesgos del plan.",
    synonyms: ["omitir", "pasar por alto"],
    usage: {
      note: "Treacherous: means to skip/leave out (because it's obvious or inconvenient), NOT 'to make obvious'. Also 'to get around' an obstacle.",
      examples: ["Obvió los detalles técnicos en su charla."],
      collocations: ["obviar un detalle", "obviar los problemas"],
    },
  },
  {
    word: "otorgar", definition: "to grant, to award", category: "Law",
    example: "El comité decidió otorgar el premio a una joven poeta.",
    synonyms: ["conceder", "conferir"],
    usage: {
      note: "To grant (a prize, permission, power, a licence) formally. conceder is near-identical; conferir for honours/powers.",
      examples: ["Le otorgaron la nacionalidad."],
      collocations: ["otorgar un premio", "otorgar un permiso"],
    },
  },
  {
    word: "padecer", definition: "to suffer from", category: "Health",
    example: "Muchas personas suelen padecer insomnio en invierno.",
    synonyms: ["sufrir", "aquejar"],
    usage: {
      grammar: "irregular: padezco",
      note: "To suffer from (an illness, condition, consequences); more formal/clinical than sufrir. Noun: padecimiento.",
      examples: ["Padece una enfermedad crónica."],
      collocations: ["padecer una enfermedad", "padecer las consecuencias"],
    },
  },
  {
    word: "percatarse", definition: "to notice, to realize", category: "Academic",
    example: "Nadie llegó a percatarse del error.",
    synonyms: ["darse cuenta", "advertir"],
    usage: {
      grammar: "reflexive, + de",
      note: "Formal/literary 'darse cuenta de': to become aware of. 'sin percatarse' = without noticing.",
      examples: ["Se percató de que lo seguían."],
      collocations: ["percatarse de algo", "sin percatarse"],
    },
  },
  {
    word: "plasmar", definition: "to capture, to express, to set down", category: "Arts",
    example: "El pintor logró plasmar la luz del Mediterráneo.",
    synonyms: ["reflejar", "materializar"],
    usage: {
      note: "To give concrete form to (an idea on paper, a feeling in art); 'plasmar por escrito' = put in writing; 'plasmarse en' = to materialize as.",
      examples: ["El acuerdo se plasmó en un documento."],
      collocations: ["plasmar por escrito", "plasmar una idea"],
    },
  },
  {
    word: "postergar", definition: "to defer, to postpone; to sideline", category: "Business",
    example: "No conviene postergar más la reforma.",
    synonyms: ["aplazar", "relegar"],
    usage: {
      note: "To put off (often indefinitely) or to push someone down the line. Common in LatAm for aplazar; carries a sense of neglect.",
      examples: ["Postergaron la decisión hasta después de las elecciones."],
      collocations: ["postergar una decisión"],
    },
  },
  {
    word: "precisar", definition: "to specify; to need", category: "Academic",
    example: "¿Podría precisar a qué se refiere?",
    synonyms: ["especificar", "necesitar"],
    usage: {
      note: "Two senses: to specify/pin down ('cabe precisar que...') and, formally, to need ('se precisa camarero' in ads).",
      examples: ["Se precisa experiencia previa."],
      collocations: ["cabe precisar", "se precisa"],
    },
  },
  {
    word: "prescindir", definition: "to do without, to dispense with", category: "Business",
    example: "Hoy es difícil prescindir del móvil.",
    synonyms: ["renunciar", "privarse"],
    usage: {
      grammar: "+ de",
      note: "'prescindir de' = to do without / dispense with; euphemism for firing ('prescindir de sus servicios'). Adj.: imprescindible.",
      examples: ["La empresa prescindió de veinte empleados."],
      collocations: ["prescindir de algo", "prescindir de los servicios de"],
    },
  },
  {
    word: "recabar", definition: "to gather, to collect (information, support)", category: "Academic",
    example: "El equipo sigue intentando recabar datos fiables.",
    synonyms: ["reunir", "recopilar"],
    usage: {
      note: "To gather/obtain through effort (information, signatures, support, opinions). Not 'recavar' — common misspelling.",
      examples: ["Recabaron más de mil firmas."],
      collocations: ["recabar información", "recabar apoyos"],
    },
  },
  {
    word: "recalcar", definition: "to stress, to emphasize", category: "Academic",
    example: "Quiero recalcar la importancia de la prevención.",
    synonyms: ["subrayar", "enfatizar"],
    usage: {
      note: "To stress verbally and insistently, often repeating; subrayar is more neutral/written.",
      examples: ["Recalcó que no habría excepciones."],
      collocations: ["recalcar la importancia", "recalcar que"],
    },
  },
  {
    word: "remitir", definition: "to send, to refer; to subside", category: "Business",
    example: "Le pedimos remitir la documentación por correo.",
    synonyms: ["enviar", "derivar"],
    usage: {
      note: "Formal 'to send' (documents) or 'refer to' ('me remito a los hechos'); intransitive: to subside (a fever, a storm). Noun: remitente (sender).",
      examples: ["La fiebre remitió por la noche."],
      collocations: ["remitir un documento", "me remito a"],
    },
  },
  {
    word: "sopesar", definition: "to weigh up", category: "Business",
    example: "Hay que sopesar los pros y los contras.",
    synonyms: ["ponderar", "evaluar"],
    usage: {
      note: "To weigh up options carefully before deciding; ponderar is more formal.",
      examples: ["Sopesó la oferta durante días."],
      collocations: ["sopesar los pros y los contras", "sopesar las opciones"],
    },
  },
  {
    word: "solventar", definition: "to resolve, to settle (a problem, debt)", category: "Finance",
    example: "Lograron solventar el problema en pocas horas.",
    synonyms: ["resolver", "saldar"],
    usage: {
      note: "To sort out (a difficulty, an issue) or settle (a debt). Adj. solvente = solvent/reliable.",
      examples: ["Solventaron la deuda antes de fin de año."],
      collocations: ["solventar un problema", "solventar una deuda"],
    },
  },
  {
    word: "sortear", definition: "to get around, to dodge; to draw lots", category: "Daily Life",
    example: "Tuvimos que sortear varios obstáculos burocráticos.",
    synonyms: ["esquivar", "rifar"],
    usage: {
      note: "To skilfully avoid (obstacles, traffic, a question) or to raffle/draw lots. Noun: sorteo (draw, raffle).",
      examples: ["Sortearon un viaje entre los clientes."],
      collocations: ["sortear un obstáculo", "sortear un premio"],
    },
  },
  {
    word: "tergiversar", definition: "to distort, to twist (words, facts)", category: "Politics",
    example: "Los medios suelen tergiversar sus declaraciones.",
    synonyms: ["distorsionar", "manipular"],
    usage: {
      note: "To misrepresent someone's words or facts, usually deliberately. Classic in political rebuttals: 'han tergiversado mis palabras'.",
      examples: ["Tergiversaron mis palabras."],
      collocations: ["tergiversar los hechos", "tergiversar las palabras"],
    },
  },
  {
    word: "truncar", definition: "to cut short, to dash (hopes)", category: "Emotions",
    example: "La lesión llegó a truncar su carrera deportiva.",
    synonyms: ["frustrar", "interrumpir"],
    usage: {
      note: "To cut short abruptly (a career, life, hopes, plans). Adj. truncado.",
      examples: ["Sus sueños se truncaron de golpe."],
      collocations: ["truncar una carrera", "truncar las esperanzas"],
    },
  },
  {
    word: "vincular", definition: "to link, to connect", category: "Academic",
    example: "Varios estudios suelen vincular el estrés con el insomnio.",
    synonyms: ["relacionar", "asociar"],
    usage: {
      note: "To link two things or people ('vincular A con/a B'); 'vinculante' = binding (legal). Noun: vínculo.",
      examples: ["Lo vinculan con la trama de corrupción."],
      collocations: ["estar vinculado a", "acuerdo vinculante"],
    },
  },
  {
    word: "acaparar", definition: "to hoard, to monopolize", category: "Society",
    example: "Siempre intenta acaparar toda la atención.",
    synonyms: ["acumular", "monopolizar"],
    usage: {
      note: "To grab more than one's share (goods, attention, headlines). 'acaparar las miradas' = to be the centre of attention.",
      examples: ["La gente acaparó papel higiénico."],
      collocations: ["acaparar la atención", "acaparar titulares"],
    },
  },
  {
    word: "agravar", definition: "to aggravate, to worsen", category: "Health",
    example: "El frío puede agravar los síntomas.",
    synonyms: ["empeorar", "recrudecer"],
    usage: {
      note: "To make worse (a situation, illness, crime). Legal: 'circunstancia agravante' = aggravating factor. Opposite: atenuar.",
      examples: ["La crisis se agravó en otoño."],
      collocations: ["agravar la situación", "agravarse"],
    },
  },
  {
    word: "amparar", definition: "to protect, to shelter, to cover (legally)", category: "Law",
    example: "La ley debe amparar a los más vulnerables.",
    synonyms: ["proteger", "resguardar"],
    usage: {
      note: "To protect/shield; 'ampararse en' = to invoke (a law, a right) as cover. Noun: amparo ('al amparo de' = under the protection of).",
      examples: ["Se amparó en su derecho a no declarar."],
      collocations: ["ampararse en", "al amparo de"],
    },
  },
  {
    word: "ceder", definition: "to give in, to yield; to hand over", category: "Politics",
    example: "El Gobierno no piensa ceder ante la presión.",
    synonyms: ["transigir", "traspasar"],
    usage: {
      note: "To give way/give in, to hand over (rights, a seat: 'ceder el asiento'), or to give way physically (a floor, a bridge).",
      examples: ["Cedió el paso al peatón."],
      collocations: ["ceder el paso", "ceder ante la presión"],
    },
  },
  {
    word: "emprender", definition: "to undertake, to embark on; to start a business", category: "Business",
    example: "Decidió emprender un viaje por Sudamérica.",
    synonyms: ["iniciar", "acometer"],
    usage: {
      note: "To embark on (a journey, reform, project) and — absolutely — to start one's own business. emprendedor = entrepreneur.",
      examples: ["Emprendió su propio negocio a los 25."],
      collocations: ["emprender un viaje", "emprender acciones legales"],
    },
  },
  {
    word: "encauzar", definition: "to channel, to steer", category: "Society",
    example: "Le ayudaron a encauzar su energía hacia el deporte.",
    synonyms: ["canalizar", "orientar"],
    usage: {
      note: "To channel or steer (a debate, a life, a river) in the right direction. Literal root: cauce (riverbed).",
      examples: ["Por fin encauzaron las negociaciones."],
      collocations: ["encauzar un conflicto", "encauzar su vida"],
    },
  },
  {
    word: "enmendar", definition: "to amend, to correct, to make amends", category: "Politics",
    example: "Aún está a tiempo de enmendar su error.",
    synonyms: ["corregir", "rectificar"],
    usage: {
      grammar: "e→ie: enmiendo",
      note: "To correct/amend (a law, mistake, behaviour). Noun: enmienda (parliamentary amendment). 'enmendarle la plana a alguien' = to correct someone.",
      examples: ["El Senado enmendó el proyecto de ley."],
      collocations: ["enmendar un error", "presentar una enmienda"],
    },
  },
  {
    word: "entrever", definition: "to glimpse; to hint at", category: "Arts",
    example: "Sus palabras dejaban entrever cierta tristeza.",
    synonyms: ["vislumbrar", "intuir"],
    usage: {
      grammar: "irregular like ver",
      note: "'dejar entrever' = to let slip / hint at is the dominant use; literally to half-see.",
      examples: ["Entreví su silueta tras la cortina."],
      collocations: ["dejar entrever"],
    },
  },
  {
    word: "trascender", definition: "to transcend; to leak out, to become known", category: "Society",
    example: "La noticia acabó por trascender a la prensa.",
    synonyms: ["difundirse", "superar"],
    usage: {
      grammar: "e→ie",
      note: "To go beyond ('trascender fronteras') or for private info to become public. Adj. trascendental = momentous.",
      examples: ["Su obra trasciende su época."],
      collocations: ["trascender fronteras", "trascender a los medios"],
    },
  },
  {
    word: "avalar", definition: "to endorse, to back; to guarantee", category: "Finance",
    example: "Sus resultados vienen a avalar la teoría.",
    synonyms: ["respaldar", "garantizar"],
    usage: {
      note: "To back up (evidence avalar una tesis) or guarantee a loan as guarantor. Noun: aval (guarantee).",
      examples: ["Sus padres le avalaron la hipoteca."],
      collocations: ["avalar un préstamo", "avalado por"],
    },
  },
  {
    word: "desglosar", definition: "to break down, to itemize", category: "Finance",
    example: "Necesito desglosar los gastos por departamento.",
    synonyms: ["detallar", "pormenorizar"],
    usage: {
      note: "To break down into parts (a budget, a bill, a topic). Noun: desglose ('desglose del IVA').",
      examples: ["La factura desglosa el IVA."],
      collocations: ["desglosar los gastos", "desglose del presupuesto"],
    },
  },
  {
    word: "apaciguar", definition: "to appease, to calm down", category: "Emotions",
    example: "Intentó apaciguar los ánimos con una broma.",
    synonyms: ["calmar", "sosegar"],
    usage: {
      grammar: "ü: apacigüe",
      note: "To calm (tempers, a crowd, pain). 'apaciguar los ánimos' is the stock phrase. Subjunctive takes diaeresis: apacigüe.",
      examples: ["La tormenta se apaciguó al amanecer."],
      collocations: ["apaciguar los ánimos"],
    },
  },
  {
    word: "demorar", definition: "to delay; to take (time)", category: "Business",
    example: "No quiero demorar más la respuesta.",
    synonyms: ["retrasar", "tardar"],
    usage: {
      note: "In Spain mainly 'to delay' (noun demora: 'sin demora' = without delay); in LatAm also = tardar ('demora una hora').",
      examples: ["El vuelo se demoró dos horas."],
      collocations: ["sin demora", "demorarse"],
    },
  },
  {
    word: "altibajos", definition: "ups and downs", category: "Emotions",
    example: "Toda relación tiene sus altibajos.",
    synonyms: ["vaivenes", "fluctuaciones"],
    usage: {
      grammar: "m. pl.",
      note: "Always plural: the ups and downs (of moods, markets, a career).",
      collocations: ["tener altibajos", "altibajos emocionales"],
    },
  },
  {
    word: "baza", definition: "trump card, asset", category: "Business",
    example: "Su experiencia es su mejor baza en la entrevista.",
    synonyms: ["ventaja", "as en la manga"],
    usage: {
      grammar: "f.",
      note: "An advantage you can play; 'jugar sus bazas' = to play one's cards; 'meter baza' = to butt into a conversation.",
      collocations: ["su mejor baza", "jugar sus bazas", "meter baza"],
    },
  },
  {
    word: "carencia", definition: "lack, deficiency", category: "Health",
    example: "Sufría una carencia de vitamina D.",
    synonyms: ["falta", "escasez"],
    usage: {
      grammar: "f.",
      note: "A lack/shortcoming (nutritional, emotional, structural); 'carencias' plural = gaps/weaknesses. Verb: carecer de.",
      collocations: ["carencia de recursos", "carencias afectivas"],
    },
  },
  {
    word: "contratiempo", definition: "setback, mishap", category: "Daily Life",
    example: "Si no hay ningún contratiempo, llegaremos a las diez.",
    synonyms: ["imprevisto", "percance"],
    usage: {
      grammar: "m.",
      note: "A minor setback that delays plans; percance can be an accident; imprevisto stresses unexpectedness.",
      collocations: ["sufrir un contratiempo", "sin contratiempos"],
    },
  },
  {
    word: "desenlace", definition: "outcome, ending", category: "Arts",
    example: "El desenlace de la novela me sorprendió.",
    synonyms: ["final", "resolución"],
    usage: {
      grammar: "m.",
      note: "The resolution of a story or situation ('desenlace fatal' = fatal outcome). Literary/journalistic.",
      collocations: ["desenlace fatal", "desenlace inesperado"],
    },
  },
  {
    word: "desfase", definition: "gap, lag, mismatch", category: "Society",
    example: "Hay un desfase entre los salarios y los precios.",
    synonyms: ["desajuste", "brecha"],
    usage: {
      grammar: "m.",
      note: "A mismatch or lag (time zones = desfase horario, between data, between generations). Adj. desfasado = outdated.",
      collocations: ["desfase horario", "desfase entre"],
    },
  },
  {
    word: "entramado", definition: "network, web, framework", category: "Society",
    example: "La policía desmanteló un entramado de empresas fantasma.",
    synonyms: ["red", "estructura"],
    usage: {
      grammar: "m.",
      note: "An interwoven structure — often a shady network ('entramado societario') or the fabric of something ('entramado social').",
      collocations: ["entramado empresarial", "entramado social"],
    },
  },
  {
    word: "escollo", definition: "stumbling block, pitfall", category: "Business",
    example: "La financiación sigue siendo el principal escollo.",
    synonyms: ["obstáculo", "dificultad"],
    usage: {
      grammar: "m.",
      note: "The key difficulty in reaching an agreement or goal (literally a reef). News-staple in negotiations.",
      collocations: ["salvar un escollo", "el principal escollo"],
    },
  },
  {
    word: "hito", definition: "milestone, landmark", category: "Science",
    example: "La vacuna supuso un hito en la medicina.",
    synonyms: ["acontecimiento", "logro"],
    usage: {
      grammar: "m.",
      note: "A milestone (historic, in a project). 'mirar de hito en hito' = to stare at.",
      collocations: ["un hito histórico", "marcar un hito"],
    },
  },
  {
    word: "lastre", definition: "burden, dead weight", category: "Society",
    example: "La deuda se ha convertido en un lastre para el país.",
    synonyms: ["carga", "rémora"],
    usage: {
      grammar: "m.",
      note: "Something holding back progress (literal: ballast). Verb: lastrar ('la crisis lastra el crecimiento').",
      collocations: ["ser un lastre", "soltar lastre"],
    },
  },
  {
    word: "pauta", definition: "guideline, pattern", category: "Academic",
    example: "El médico nos dio una pauta clara de tratamiento.",
    synonyms: ["norma", "patrón"],
    usage: {
      grammar: "f.",
      note: "A guideline to follow or a recurring pattern ('pautas de conducta'). 'marcar la pauta' = to set the standard/tone.",
      collocations: ["marcar la pauta", "seguir unas pautas"],
    },
  },
  {
    word: "pormenor", definition: "detail, particular", category: "Academic",
    example: "Nos explicó el plan con todo pormenor.",
    synonyms: ["detalle", "particularidad"],
    usage: {
      grammar: "m.",
      note: "Usually plural: 'los pormenores' = the finer details/ins and outs. Formal.",
      collocations: ["los pormenores del caso", "con todo pormenor"],
    },
  },
  {
    word: "primicia", definition: "scoop, exclusive", category: "Culture",
    example: "El periódico publicó la primicia antes que nadie.",
    synonyms: ["exclusiva", "novedad"],
    usage: {
      grammar: "f.",
      note: "A news scoop or first look ('en primicia' = as an exclusive / first time).",
      collocations: ["en primicia", "dar la primicia"],
    },
  },
  {
    word: "rédito", definition: "return, yield; benefit", category: "Finance",
    example: "La inversión apenas dio rédito.",
    synonyms: ["rendimiento", "beneficio"],
    usage: {
      grammar: "m.",
      note: "Financial return/interest, and figuratively political gain ('sacar rédito político').",
      collocations: ["sacar rédito", "rédito político"],
    },
  },
  {
    word: "trasfondo", definition: "background, underlying context", category: "Society",
    example: "Detrás de la protesta hay un trasfondo económico.",
    synonyms: ["fondo", "contexto"],
    usage: {
      grammar: "m.",
      note: "What lies beneath the surface of a conflict or story ('trasfondo político'); also a character's backstory.",
      collocations: ["trasfondo político", "trasfondo social"],
    },
  },
  {
    word: "viabilidad", definition: "viability, feasibility", category: "Business",
    example: "Encargaron un estudio de viabilidad.",
    synonyms: ["factibilidad"],
    usage: {
      grammar: "f.",
      note: "Feasibility of a plan or business. Adj. viable. 'plan de viabilidad' = rescue/feasibility plan.",
      collocations: ["estudio de viabilidad", "viabilidad económica"],
    },
  },
  {
    word: "demanda", definition: "lawsuit; demand", category: "Law",
    example: "Presentó una demanda contra la constructora.",
    synonyms: ["querella", "reclamación"],
    usage: {
      grammar: "f.",
      note: "Legal: a (civil) lawsuit — 'demandar a alguien' = to sue. Economic: demand (oferta y demanda). querella = criminal complaint.",
      collocations: ["presentar una demanda", "oferta y demanda"],
    },
  },
  {
    word: "fallo", definition: "ruling, verdict; fault, failure", category: "Law",
    example: "El fallo del tribunal fue unánime.",
    synonyms: ["sentencia", "error"],
    usage: {
      grammar: "m.",
      note: "A court ruling (fallar = to rule) and a mistake/malfunction ('fallo técnico', 'fallo humano').",
      collocations: ["fallo judicial", "fallo técnico"],
    },
  },
  {
    word: "indemnización", definition: "compensation, severance pay", category: "Law",
    example: "Recibió una indemnización por despido.",
    synonyms: ["compensación", "resarcimiento"],
    usage: {
      grammar: "f.",
      note: "Compensation for damage or dismissal. Verb: indemnizar.",
      collocations: ["indemnización por despido", "reclamar una indemnización"],
    },
  },
  {
    word: "litigio", definition: "litigation, legal dispute", category: "Law",
    example: "Las dos empresas están en litigio desde 2020.",
    synonyms: ["pleito", "contencioso"],
    usage: {
      grammar: "m.",
      note: "A legal dispute; 'en litigio' = in dispute (also territories). pleito is more colloquial.",
      collocations: ["en litigio", "resolver un litigio"],
    },
  },
  {
    word: "cláusula", definition: "clause", category: "Law",
    example: "La cláusula de rescisión es muy alta.",
    synonyms: ["estipulación", "condición"],
    usage: {
      grammar: "f.",
      note: "A contract clause; 'cláusula abusiva' = unfair term (huge in Spanish mortgage cases), 'cláusula suelo' = mortgage floor clause.",
      collocations: ["cláusula abusiva", "cláusula de rescisión"],
    },
  },
  {
    word: "comicios", definition: "elections", category: "Politics",
    example: "Los comicios se celebrarán en mayo.",
    synonyms: ["elecciones"],
    usage: {
      grammar: "m. pl.",
      note: "Formal/journalistic synonym of elecciones, always plural.",
      collocations: ["celebrar comicios", "comicios generales"],
    },
  },
  {
    word: "escaño", definition: "seat (in parliament)", category: "Politics",
    example: "El partido perdió un escaño en Madrid.",
    synonyms: ["acta", "asiento"],
    usage: {
      grammar: "m.",
      note: "A parliamentary seat; 'obtener escaño' = to be elected.",
      collocations: ["obtener un escaño", "reparto de escaños"],
    },
  },
  {
    word: "soborno", definition: "bribe, bribery", category: "Law",
    example: "Fue acusado de aceptar un soborno.",
    synonyms: ["cohecho", "mordida"],
    usage: {
      grammar: "m.",
      note: "A bribe; verb sobornar. Legal term: cohecho; Mexican slang: mordida.",
      collocations: ["aceptar un soborno", "intento de soborno"],
    },
  },
  {
    word: "malversación", definition: "embezzlement, misappropriation", category: "Law",
    example: "Lo juzgan por malversación de fondos públicos.",
    synonyms: ["desfalco", "peculado"],
    usage: {
      grammar: "f.",
      note: "Misuse of (public) funds by those managing them — a recurring term in corruption news.",
      collocations: ["malversación de fondos públicos"],
    },
  },
  {
    word: "arancel", definition: "tariff, duty", category: "Finance",
    example: "El Gobierno impuso un arancel a las importaciones.",
    synonyms: ["impuesto", "tasa"],
    usage: {
      grammar: "m.",
      note: "A customs tariff; also an official fee scale (aranceles notariales). Adj. arancelario ('barreras arancelarias').",
      collocations: ["imponer aranceles", "guerra arancelaria"],
    },
  },
  {
    word: "recesión", definition: "recession", category: "Finance",
    example: "Los expertos temen una recesión el próximo año.",
    synonyms: ["crisis", "contracción"],
    usage: {
      grammar: "f.",
      note: "Economic contraction (technically two quarters of negative growth); 'entrar en recesión'.",
      collocations: ["entrar en recesión", "recesión técnica"],
    },
  },
  {
    word: "contraproducente", definition: "counterproductive", category: "Business",
    example: "Castigarle sería contraproducente.",
    synonyms: ["perjudicial", "dañino"],
    usage: {
      note: "Having the opposite of the intended effect; 'resultar contraproducente' is the typical frame.",
      collocations: ["resultar contraproducente"],
    },
  },
  {
    word: "desmesurado", definition: "excessive, disproportionate", category: "Society",
    example: "Fue una reacción desmesurada.",
    synonyms: ["excesivo", "desproporcionado"],
    usage: {
      note: "Out of all proportion (ambition, reaction, price). From mesura (moderation).",
      collocations: ["ambición desmesurada", "de forma desmesurada"],
    },
  },
  {
    word: "fidedigno", definition: "reliable, trustworthy (source)", category: "Academic",
    example: "Necesitamos datos fidedignos para el informe.",
    synonyms: ["fiable", "creíble"],
    usage: {
      note: "Formal 'fiable', used almost only of information and sources ('fuentes fidedignas').",
      collocations: ["fuentes fidedignas", "datos fidedignos"],
    },
  },
  {
    word: "idóneo", definition: "ideal, most suitable", category: "Business",
    example: "Es el candidato idóneo para el puesto.",
    synonyms: ["adecuado", "apropiado"],
    usage: {
      note: "The right/ideal fit for a purpose ('el momento idóneo'); a step up from adecuado. Noun: idoneidad.",
      collocations: ["el candidato idóneo", "el momento idóneo"],
    },
  },
  {
    word: "incipiente", definition: "incipient, emerging", category: "Science",
    example: "Detectaron una incipiente recuperación económica.",
    synonyms: ["naciente", "inicial"],
    usage: {
      note: "In its very early stage (a recovery, an illness, a beard). Often placed before the noun.",
      collocations: ["una incipiente recuperación", "en fase incipiente"],
    },
  },
  {
    word: "lícito", definition: "lawful, legitimate", category: "Law",
    example: "Es lícito protestar de forma pacífica.",
    synonyms: ["legal", "legítimo"],
    usage: {
      note: "Allowed by law or morally acceptable ('¿es lícito preguntarse...?'). Opposite: ilícito.",
      collocations: ["es lícito que", "actividad ilícita"],
    },
  },
  {
    word: "nocivo", definition: "harmful, noxious", category: "Health",
    example: "El tabaco es nocivo para la salud.",
    synonyms: ["perjudicial", "dañino"],
    usage: {
      note: "Harmful to health or the environment; 'nocivo para' is the frame. Formal; perjudicial is more general.",
      collocations: ["nocivo para la salud", "sustancias nocivas"],
    },
  },
  {
    word: "obsoleto", definition: "obsolete, outdated", category: "Technology",
    example: "Ese sistema operativo ya es obsoleto.",
    synonyms: ["anticuado", "desfasado"],
    usage: {
      note: "No longer in use or superseded (technology, laws, ideas). 'quedarse obsoleto' = to become obsolete.",
      collocations: ["quedarse obsoleto", "tecnología obsoleta"],
    },
  },
  {
    word: "palpable", definition: "palpable, tangible, evident", category: "Emotions",
    example: "La tensión en la sala era palpable.",
    synonyms: ["evidente", "tangible"],
    usage: {
      note: "So evident you can almost touch it (tension, results, improvement).",
      collocations: ["tensión palpable", "resultados palpables"],
    },
  },
  {
    word: "precario", definition: "precarious, insecure", category: "Society",
    example: "Tiene un empleo precario y mal pagado.",
    synonyms: ["inestable", "inseguro"],
    usage: {
      note: "Insecure/poor in quality (jobs, health, balance). Noun precariedad ('precariedad laboral') — a key Spanish social issue.",
      collocations: ["empleo precario", "precariedad laboral"],
    },
  },
  {
    word: "primordial", definition: "essential, of prime importance", category: "Academic",
    example: "La seguridad es primordial en este trabajo.",
    synonyms: ["fundamental", "esencial"],
    usage: {
      note: "Of the highest priority; 'es primordial que' + subjunctive.",
      collocations: ["de importancia primordial", "es primordial que"],
    },
  },
  {
    word: "reacio", definition: "reluctant, unwilling", category: "Emotions",
    example: "Se mostró reacio a dar explicaciones.",
    synonyms: ["remiso", "renuente"],
    usage: {
      grammar: "+ a",
      note: "'reacio a + noun/inf.' = reluctant to; 'mostrarse reacio' is the stock phrase. Similar to reticente.",
      collocations: ["mostrarse reacio a", "reacio al cambio"],
    },
  },
  {
    word: "somero", definition: "brief, cursory, superficial", category: "Academic",
    example: "Hizo un análisis somero del problema.",
    synonyms: ["superficial", "breve"],
    usage: {
      note: "Brief and without depth ('un repaso somero'); adverb someramente.",
      collocations: ["un análisis somero", "de forma somera"],
    },
  },
  {
    word: "vertiginoso", definition: "dizzying, breakneck", category: "Society",
    example: "La ciudad ha crecido a un ritmo vertiginoso.",
    synonyms: ["rapidísimo", "acelerado"],
    usage: {
      note: "Of speed or change: dizzyingly fast ('ritmo vertiginoso', 'caída vertiginosa').",
      collocations: ["ritmo vertiginoso", "caída vertiginosa"],
    },
  },
  {
    word: "asequible", definition: "affordable; attainable", category: "Finance",
    example: "Buscan una vivienda a un precio asequible.",
    synonyms: ["económico", "accesible"],
    usage: {
      note: "Affordable (prices) or achievable/accessible ('un objetivo asequible'). Opposite: inasequible.",
      collocations: ["precio asequible", "vivienda asequible"],
    },
  },
  {
    word: "desfasado", definition: "outdated, out of touch", category: "Technology",
    example: "Sus ideas sobre la educación están desfasadas.",
    synonyms: ["anticuado", "obsoleto"],
    usage: {
      note: "Out of step with the times (people, ideas, data); obsoleto = no longer usable. Noun: desfase.",
      collocations: ["datos desfasados", "quedarse desfasado"],
    },
  },
  {
    word: "polifacético", definition: "versatile, multi-talented", category: "Arts",
    example: "Es un artista polifacético: canta, pinta y escribe.",
    synonyms: ["versátil", "multifacético"],
    usage: {
      note: "Of people with many talents or roles; versátil works for objects too.",
      collocations: ["un artista polifacético"],
    },
  },
  {
    word: "implícito", definition: "implicit, implied", category: "Academic",
    example: "En su respuesta había una crítica implícita.",
    synonyms: ["tácito", "sobreentendido"],
    usage: {
      note: "Implied without being stated; 'llevar implícito' = to carry implicitly. Opposite: explícito.",
      collocations: ["de forma implícita", "llevar implícito"],
    },
  },
  {
    word: "inherente", definition: "inherent", category: "Academic",
    example: "El riesgo es inherente a cualquier inversión.",
    synonyms: ["intrínseco", "propio"],
    usage: {
      grammar: "+ a",
      note: "'inherente a' = intrinsic to; formal register.",
      collocations: ["inherente a", "riesgo inherente"],
    },
  },
  {
    word: "inaudito", definition: "unprecedented, outrageous", category: "Society",
    example: "Es inaudito que nadie haya dimitido.",
    synonyms: ["insólito", "increíble"],
    usage: {
      note: "Unheard of — often expressing outrage ('¡es inaudito!'). 'es inaudito que' + subjunctive.",
      collocations: ["es inaudito que", "algo inaudito"],
    },
  },
  {
    word: "no obstante", definition: "however, nevertheless", category: "Academic",
    example: "El plan es bueno; no obstante, es caro.",
    synonyms: ["sin embargo", "con todo"],
    usage: {
      note: "Formal 'sin embargo', typical of written reports and speeches. Also prepositional: 'no obstante lo anterior' = notwithstanding the above.",
      collocations: ["no obstante,", "no obstante lo anterior"],
    },
  },
  {
    word: "a raíz de", definition: "as a result of, following", category: "Academic",
    example: "A raíz de la crisis, cambió de profesión.",
    synonyms: ["como consecuencia de", "tras"],
    usage: {
      note: "Introduces the triggering event: 'as a result of / in the wake of'. Very common in journalism.",
      collocations: ["a raíz de ello"],
    },
  },
  {
    word: "en aras de", definition: "for the sake of, in the interest of", category: "Politics",
    example: "Renunció a su puesto en aras de la unidad del partido.",
    synonyms: ["en pro de", "en beneficio de"],
    usage: {
      note: "Formal 'for the sake of' a value or goal ('en aras de la transparencia / la paz').",
      collocations: ["en aras de la transparencia", "en aras de la paz"],
    },
  },
  {
    word: "con creces", definition: "amply, more than enough", category: "Daily Life",
    example: "Superó las expectativas con creces.",
    synonyms: ["sobradamente", "de sobra"],
    usage: {
      note: "By a wide margin: 'cumplir / superar / compensar con creces'.",
      collocations: ["superar con creces", "compensar con creces"],
    },
  },
  {
    word: "a todas luces", definition: "clearly, by any standard", category: "Academic",
    example: "La medida es a todas luces insuficiente.",
    synonyms: ["claramente", "evidentemente"],
    usage: {
      note: "Emphatic 'obviously / by any measure', usually before an adjective of judgement.",
      collocations: ["a todas luces insuficiente"],
    },
  },
  {
    word: "de antemano", definition: "in advance, beforehand", category: "Daily Life",
    example: "Gracias de antemano por tu ayuda.",
    synonyms: ["por adelantado", "con antelación"],
    usage: {
      note: "Beforehand; 'gracias de antemano' = thanks in advance (emails). 'saber de antemano' = to know already.",
      collocations: ["gracias de antemano", "saber de antemano"],
    },
  },
  {
    word: "en vilo", definition: "on tenterhooks, in suspense", category: "Emotions",
    example: "La noticia tuvo al país en vilo toda la noche.",
    synonyms: ["en suspenso", "con el alma en un hilo"],
    usage: {
      note: "'tener / mantener en vilo' = to keep in suspense; 'estar en vilo' = to be on edge.",
      collocations: ["tener en vilo", "mantener en vilo"],
    },
  },
  {
    word: "a grandes rasgos", definition: "broadly speaking, in outline", category: "Academic",
    example: "A grandes rasgos, el proyecto va bien.",
    synonyms: ["en líneas generales", "grosso modo"],
    usage: {
      note: "In broad strokes, skipping detail — great for summarizing in meetings.",
      collocations: ["explicar a grandes rasgos"],
    },
  },
];
