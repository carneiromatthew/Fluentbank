import type { RawWord } from "./types";

// B2 — Vantage. Abstract and professional vocabulary for arguing a point,
// understanding nuance, and operating confidently across topics.
//
// `usage` authored for the full B2 batch: register/nuance notes, multi-sense
// warnings, gender, collocations, and an extra conjugated example on verbs.
export const B2_WORDS: RawWord[] = [
  {
    word: "ampliar", definition: "to widen, to broaden, to expand", category: "Education",
    example: "La universidad decidió ampliar su oferta de cursos.",
    synonyms: ["extender", "agrandar"],
    usage: {
      grammar: "accent: amplío, amplías",
      note: "To widen/broaden (scope, knowledge, an image = to zoom in). More about extent than desarrollar (to develop).",
      examples: ["Ampliaron la fábrica para producir más."],
      collocations: ["ampliar la oferta", "ampliar los conocimientos"],
    },
  },
  {
    word: "alcanzar", definition: "to reach, to attain", category: "Business",
    example: "El proyecto logró alcanzar todos sus objetivos.",
    synonyms: ["lograr", "conseguir"],
    usage: {
      note: "To reach (a place, level, goal) or attain; also 'alcanzar para' = to be enough. lograr/conseguir stress achieving.",
      examples: ["El corredor alcanzó la meta agotado."],
      collocations: ["alcanzar un objetivo", "alcanzar un acuerdo"],
    },
  },
  {
    word: "gestionar", definition: "to manage, to handle", category: "Business",
    example: "Aprendió a gestionar su tiempo de forma eficaz.",
    synonyms: ["administrar", "dirigir"],
    usage: {
      note: "To manage/handle (time, resources, paperwork, a crisis); administrar leans financial, dirigir = to lead. Noun: gestión.",
      examples: ["Gestiona varias cuentas a la vez."],
      collocations: ["gestionar el tiempo", "gestionar recursos"],
    },
  },
  {
    word: "fomentar", definition: "to promote, to encourage", category: "Education",
    example: "El programa busca fomentar la lectura entre los jóvenes.",
    synonyms: ["promover", "impulsar"],
    usage: {
      note: "To foster/encourage something worthwhile (reading, dialogue, employment); promover/impulsar are close. Abstract objects.",
      examples: ["La beca fomentó su interés por la ciencia."],
      collocations: ["fomentar el empleo", "fomentar la participación"],
    },
  },
  {
    word: "destacar", definition: "to stand out; to highlight", category: "Business",
    example: "Su talento le hizo destacar entre los demás candidatos.",
    synonyms: ["sobresalir", "resaltar"],
    usage: {
      note: "Two senses: (intransitive) to stand out; (transitive) to highlight/emphasise. 'cabe destacar que...' = it's worth noting that.",
      examples: ["El informe destaca los puntos más urgentes."],
      collocations: ["destacar entre", "cabe destacar"],
    },
  },
  {
    word: "plantear", definition: "to raise, to pose (a question/problem)", category: "Academic",
    example: "El informe plantea varias preguntas importantes.",
    synonyms: ["proponer", "exponer"],
    usage: {
      note: "To raise/pose (a question, problem, idea); reflexive 'plantearse' = to consider/wonder. proponer = to propose.",
      examples: ["Planteó una solución audaz al problema."],
      collocations: ["plantear una pregunta", "plantearse algo"],
    },
  },
  {
    word: "suponer", definition: "to suppose; to mean, to involve", category: "Daily Life",
    example: "Mudarse al extranjero supone un gran cambio.",
    synonyms: ["implicar", "presumir"],
    usage: {
      grammar: "irregular: supongo, supuse",
      note: "Two senses: to assume/suppose ('supongo que sí'); and to entail/mean (implicar). 'un supuesto' = an assumption.",
      examples: ["Supuse que llegarías tarde."],
      collocations: ["suponer un cambio", "suponer un problema"],
    },
  },
  {
    word: "asumir", definition: "to take on, to assume (responsibility)", category: "Business",
    example: "Decidió asumir la dirección del equipo.",
    synonyms: ["aceptar", "afrontar"],
    usage: {
      note: "To take on (a role, cost, blame) or come to accept a hard fact. NOT 'assume' as in suppose — that's suponer.",
      examples: ["Asumió la culpa sin dudarlo."],
      collocations: ["asumir la responsabilidad", "asumir un riesgo"],
    },
  },
  {
    word: "afrontar", definition: "to face up to, to confront", category: "Daily Life",
    example: "Tuvimos que afrontar varias dificultades a la vez.",
    synonyms: ["enfrentar", "encarar"],
    usage: {
      note: "To face up to / deal with (difficulties, consequences, costs) head-on; enfrentar/encarar are close. More resolute than 'tratar'.",
      examples: ["Afrontó la situación con calma."],
      collocations: ["afrontar un problema", "afrontar las consecuencias"],
    },
  },
  {
    word: "superar", definition: "to overcome; to exceed", category: "Emotions",
    example: "Consiguió superar todos los obstáculos del camino.",
    synonyms: ["vencer", "rebasar"],
    usage: {
      note: "To overcome (a difficulty, grief) or to exceed/surpass (expectations, a figure); reflexive 'superarse' = to better oneself.",
      examples: ["Superó todas las expectativas."],
      collocations: ["superar un obstáculo", "superar las expectativas"],
    },
  },
  {
    word: "lograr", definition: "to achieve, to manage to", category: "Business",
    example: "Por fin logramos terminar el proyecto a tiempo.",
    synonyms: ["conseguir", "alcanzar"],
    usage: {
      note: "To achieve or succeed in doing ('lograr + inf.'); a near-synonym of conseguir, slightly more formal. Noun: logro (achievement).",
      examples: ["Logró convencer al jurado."],
      collocations: ["lograr un objetivo", "lograr hacer algo"],
    },
  },
  {
    word: "rendir", definition: "to perform, to yield, to produce", category: "Business",
    example: "El equipo rinde mejor cuando trabaja unido.",
    synonyms: ["producir"],
    usage: {
      grammar: "irregular e→i: rindo",
      note: "To perform/be productive, or to yield (returns). Also 'rendir homenaje/cuentas'. Reflexive 'rendirse' = to give up/surrender.",
      examples: ["El nuevo motor rendirá más con menos consumo."],
      collocations: ["rendir al máximo", "rendirse", "rendir cuentas"],
    },
  },
  {
    word: "exigir", definition: "to demand, to require", category: "Business",
    example: "El puesto exige mucha experiencia y dedicación.",
    synonyms: ["requerir", "reclamar"],
    usage: {
      grammar: "irregular g→j: exijo",
      note: "To demand (forcefully) or require (a job, task). requerir is more neutral 'require'; reclamar = to claim/complain. Adjective: exigente.",
      examples: ["Exigieron una respuesta inmediata."],
      collocations: ["exigir experiencia", "exigir responsabilidades"],
    },
  },
  {
    word: "advertir", definition: "to warn; to notice", category: "Health",
    example: "El médico le advirtió de los riesgos del tratamiento.",
    synonyms: ["avisar", "prevenir"],
    usage: {
      grammar: "irregular e→ie: advierto, advirtió",
      note: "Two senses: to warn ('advertir de/que') and to notice/perceive. avisar = to notify. Noun: advertencia (warning).",
      examples: ["Te advierto que no será fácil."],
      collocations: ["advertir de un peligro", "advertir un cambio"],
    },
  },
  {
    word: "prever", definition: "to foresee, to anticipate", category: "Finance",
    example: "Los expertos no pudieron prever la crisis.",
    synonyms: ["anticipar", "pronosticar"],
    usage: {
      grammar: "conjugated like ver: prevé, previó",
      note: "To foresee/anticipate, or to provide for in a plan ('el contrato prevé...'). Adjective: previsto (expected/planned). Not *preveer.",
      examples: ["El plan prevé una segunda fase."],
      collocations: ["prever un problema", "según lo previsto"],
    },
  },
  {
    word: "valorar", definition: "to value, to assess", category: "Society",
    example: "Es importante valorar el esfuerzo de cada persona.",
    synonyms: ["apreciar", "evaluar"],
    usage: {
      note: "To value/appreciate, or to assess/weigh up (options, a situation). apreciar = to appreciate; evaluar = to evaluate formally.",
      examples: ["Valoraron mucho su honestidad."],
      collocations: ["valorar el esfuerzo", "valorar las opciones"],
    },
  },
  {
    word: "evaluar", definition: "to evaluate, to assess", category: "Academic",
    example: "El profesor va a evaluar los proyectos la próxima semana.",
    synonyms: ["valorar", "calificar"],
    usage: {
      grammar: "accent: evalúo, evalúas",
      note: "To evaluate/assess formally (students, risks, results); calificar = to grade/mark. Noun: evaluación.",
      examples: ["El jurado evaluó cada propuesta."],
      collocations: ["evaluar los resultados", "evaluar el riesgo"],
    },
  },
  {
    word: "analizar", definition: "to analyse", category: "Academic",
    example: "Debemos analizar los datos antes de decidir.",
    synonyms: ["examinar", "estudiar"],
    usage: {
      note: "To analyse (data, a text, a situation) — break down and examine; examinar is 'examine'. Noun: análisis (invariable: el/los análisis).",
      examples: ["Analizaron los datos con detalle."],
      collocations: ["analizar los datos", "analizar un problema"],
    },
  },
  {
    word: "comprobar", definition: "to check, to verify", category: "Academic",
    example: "Conviene comprobar la información antes de publicarla.",
    synonyms: ["verificar", "confirmar"],
    usage: {
      grammar: "irregular o→ue: compruebo",
      note: "To check/verify that something is correct; verificar is more technical, confirmar = to confirm. Noun: comprobante = receipt/proof.",
      examples: ["Comprobé que la puerta estaba cerrada."],
      collocations: ["comprobar la información", "comprobar un dato"],
    },
  },
  {
    word: "demostrar", definition: "to prove, to demonstrate", category: "Science",
    example: "El estudio logró demostrar la teoría inicial.",
    synonyms: ["probar", "evidenciar"],
    usage: {
      grammar: "irregular o→ue: demuestro",
      note: "To prove (a theory) or to show/display (a quality, feeling). probar = to prove/test. Noun: demostración.",
      examples: ["Demostró una gran madurez."],
      collocations: ["demostrar una teoría", "demostrar interés"],
    },
  },
  {
    word: "señalar", definition: "to point out, to indicate", category: "Academic",
    example: "El experto señaló los principales errores del plan.",
    synonyms: ["indicar", "marcar"],
    usage: {
      note: "To point out/indicate (verbally, or with a gesture); to mark. Common in reporting: 'el estudio señala que...' = the study notes that.",
      examples: ["El estudio señala una tendencia clara."],
      collocations: ["señalar un error", "señalar que"],
    },
  },
  {
    word: "reflejar", definition: "to reflect, to show", category: "Academic",
    example: "Los resultados reflejan el trabajo de todo el año.",
    synonyms: ["mostrar"],
    usage: {
      note: "To reflect (light/image) or to reflect/show (a reality, mood); reflexive 'reflejarse' = to be reflected. NOT 'to reflect' = ponder (reflexionar).",
      examples: ["El espejo reflejaba toda la sala."],
      collocations: ["reflejar la realidad", "reflejarse en"],
    },
  },
  {
    word: "influir", definition: "to influence", category: "Society",
    example: "La publicidad influye mucho en nuestras decisiones.",
    synonyms: ["afectar", "condicionar"],
    usage: {
      grammar: "+ en; irregular: influyo, influyó",
      note: "To influence — 'influir en algo/alguien' (note: 'en', not a direct object). Noun: influencia. condicionar = to shape/constrain.",
      examples: ["Aquel profesor influyó en su vocación."],
      collocations: ["influir en la decisión", "influir en alguien"],
    },
  },
  {
    word: "repercutir", definition: "to have repercussions, to affect", category: "Finance",
    example: "La subida de precios repercute en toda la economía.",
    synonyms: ["incidir", "afectar"],
    usage: {
      grammar: "+ en",
      note: "To have knock-on effects — 'repercutir en'; more formal than afectar, implies a chain reaction. Noun: repercusión.",
      examples: ["La decisión repercutió en los precios."],
      collocations: ["repercutir en la economía", "repercutir negativamente"],
    },
  },
  {
    word: "contribuir", definition: "to contribute", category: "Environment",
    example: "Cada pequeño gesto contribuye a cuidar el planeta.",
    synonyms: ["aportar", "colaborar"],
    usage: {
      grammar: "+ a; irregular: contribuyo, contribuyó",
      note: "To contribute — 'contribuir a + inf./algo' (to a cause) or 'con' (money). aportar = to provide; colaborar = to collaborate.",
      examples: ["Todos contribuyeron con una donación."],
      collocations: ["contribuir a la mejora", "contribuir al éxito"],
    },
  },
  {
    word: "aportar", definition: "to provide, to contribute", category: "Business",
    example: "El nuevo socio aporta capital y experiencia.",
    synonyms: ["proporcionar", "contribuir"],
    usage: {
      note: "To bring/provide (capital, ideas, evidence) to a shared effort; more concrete than contribuir. Noun: aportación (contribution).",
      examples: ["Aportó ideas muy valiosas al debate."],
      collocations: ["aportar ideas", "aportar pruebas"],
    },
  },
  {
    word: "destinar", definition: "to allocate, to earmark", category: "Finance",
    example: "El gobierno va a destinar más fondos a la sanidad.",
    synonyms: ["asignar", "reservar"],
    usage: {
      grammar: "+ a",
      note: "To allocate/earmark (funds, resources) for a purpose — 'destinar a'; also to post someone (a job location). asignar = to assign.",
      examples: ["Destinaron el dinero a la investigación."],
      collocations: ["destinar fondos a", "destinar recursos"],
    },
  },
  {
    word: "invertir", definition: "to invest; to reverse", category: "Finance",
    example: "Decidieron invertir sus ahorros en una empresa local.",
    synonyms: ["colocar"],
    usage: {
      grammar: "irregular e→ie: invierto, invirtió",
      note: "Two senses: to invest (money, time) and to invert/reverse (an order). Noun: inversión; person: inversor.",
      examples: ["Invirtió sus ahorros en bolsa."],
      collocations: ["invertir en", "invertir el orden"],
    },
  },
  {
    word: "financiar", definition: "to finance, to fund", category: "Finance",
    example: "El banco aceptó financiar la compra de la vivienda.",
    synonyms: ["costear", "subvencionar"],
    usage: {
      note: "To finance/fund (a project, purchase); costear = to bear the cost; subvencionar = to subsidise. Noun: financiación.",
      examples: ["El estado financió el proyecto."],
      collocations: ["financiar un proyecto", "financiar una compra"],
    },
  },
  {
    word: "rentable", definition: "profitable, worthwhile", category: "Finance",
    example: "El negocio resultó más rentable de lo esperado.",
    synonyms: ["lucrativo"],
    usage: {
      note: "Profitable / worth the investment (money, time or effort); lucrativo stresses money. Noun: rentabilidad. Opposite: deficitario.",
      collocations: ["un negocio rentable", "resultar rentable"],
    },
  },
  {
    word: "deuda", definition: "debt", category: "Finance",
    example: "Tardó años en pagar toda su deuda.",
    synonyms: ["pasivo"],
    usage: {
      grammar: "f.",
      note: "A debt (financial, or figurative 'estar en deuda con' = to be indebted to). 'contraer una deuda' = to run up a debt.",
      collocations: ["pagar una deuda", "contraer deudas"],
    },
  },
  {
    word: "ahorro", definition: "saving(s)", category: "Finance",
    example: "El ahorro mensual le permitió comprar un coche.",
    usage: {
      grammar: "m.",
      note: "Saving as an act, or 'los ahorros' = savings (money put by). The verb is ahorrar. Opposite mindset: gasto.",
      collocations: ["los ahorros", "el ahorro energético"],
    },
  },
  {
    word: "ingreso", definition: "income; admission", category: "Finance",
    example: "Sus ingresos aumentaron tras el ascenso.",
    synonyms: ["entrada"],
    usage: {
      grammar: "m.",
      note: "Usually plural 'ingresos' = income/earnings; also a single deposit, or admission (hospital/university). Opposite: gasto.",
      collocations: ["los ingresos", "el ingreso en el hospital"],
    },
  },
  {
    word: "gasto", definition: "expense, spending", category: "Finance",
    example: "Hay que reducir el gasto innecesario.",
    synonyms: ["desembolso"],
    usage: {
      grammar: "m.",
      note: "An expense or spending (often plural 'gastos'); the noun of gastar. Opposite of ingreso/ahorro. 'gastos de envío' = shipping costs.",
      collocations: ["reducir el gasto", "gastos de envío"],
    },
  },
  {
    word: "impuesto", definition: "tax", category: "Finance",
    example: "El nuevo impuesto afecta a los productos importados.",
    synonyms: ["tributo"],
    usage: {
      grammar: "m.",
      note: "A tax; 'el IVA' = VAT. tributo is the formal term. (Also the past participle of imponer, so 'impuesto' = imposed.)",
      collocations: ["pagar impuestos", "subir los impuestos"],
    },
  },
  {
    word: "patrimonio", definition: "assets, heritage, estate", category: "Finance",
    example: "La casa forma parte del patrimonio familiar.",
    synonyms: ["bienes"],
    usage: {
      grammar: "m.",
      note: "One's assets/estate (financial), or heritage ('patrimonio cultural/de la humanidad'). bienes = goods/property.",
      collocations: ["el patrimonio familiar", "patrimonio de la humanidad"],
    },
  },
  {
    word: "competencia", definition: "competition; competence", category: "Business",
    example: "La competencia en el sector es cada vez mayor.",
    synonyms: ["rivalidad"],
    usage: {
      grammar: "f.",
      note: "Three senses: competition/rivals ('la competencia'), competence/skill, and remit/jurisdiction ('no es de mi competencia').",
      collocations: ["la competencia", "hacer la competencia"],
    },
  },
  {
    word: "estrategia", definition: "strategy", category: "Business",
    example: "Necesitamos una estrategia clara para crecer.",
    synonyms: ["plan", "táctica"],
    usage: {
      grammar: "f.",
      note: "A strategy (long-term plan); táctica = tactics (shorter-term). Adjective: estratégico.",
      collocations: ["una estrategia clara", "diseñar una estrategia"],
    },
  },
  {
    word: "objetivo", definition: "objective, goal; objective (adj.); lens", category: "Business",
    example: "El objetivo principal es aumentar las ventas.",
    synonyms: ["meta", "propósito"],
    usage: {
      grammar: "m.",
      note: "A goal/objective; also the adjective 'objective/unbiased' (opposite of subjetivo), and a camera lens. meta = goal/finish line.",
      collocations: ["cumplir un objetivo", "el objetivo principal"],
    },
  },
  {
    word: "rendimiento", definition: "performance, yield", category: "Business",
    example: "Mejorar el rendimiento del equipo es prioritario.",
    synonyms: ["productividad"],
    usage: {
      grammar: "m.",
      note: "Performance/output (of a person, machine, investment); the noun of rendir. 'alto rendimiento' = high performance.",
      collocations: ["el rendimiento del equipo", "bajo rendimiento"],
    },
  },
  {
    word: "plazo", definition: "deadline; term, period", category: "Business",
    example: "Entregamos el informe dentro del plazo previsto.",
    synonyms: ["término"],
    usage: {
      grammar: "m.",
      note: "A deadline or a set period; 'a corto/largo plazo' = short/long-term; 'a plazos' = in instalments.",
      collocations: ["dentro del plazo", "a largo plazo"],
    },
  },
  {
    word: "acuerdo", definition: "agreement", category: "Business",
    example: "Las dos partes llegaron a un acuerdo satisfactorio.",
    synonyms: ["pacto", "convenio"],
    usage: {
      grammar: "m.",
      note: "An agreement; key phrases: 'estar de acuerdo (con)' = to agree; 'llegar a un acuerdo' = to reach a deal; 'de acuerdo' = OK.",
      collocations: ["llegar a un acuerdo", "estar de acuerdo"],
    },
  },
  {
    word: "compromiso", definition: "commitment; engagement; awkward spot", category: "Business",
    example: "Asumió el compromiso de terminar a tiempo.",
    synonyms: ["obligación"],
    usage: {
      grammar: "m.",
      note: "A commitment/obligation; also an engagement (to marry) and a tricky situation ('poner en un compromiso'). NOT a 'compromise' (that's acuerdo/concesión).",
      collocations: ["adquirir un compromiso", "sin compromiso"],
    },
  },
  {
    word: "ventaja", definition: "advantage", category: "Business",
    example: "Hablar varios idiomas es una gran ventaja.",
    synonyms: ["beneficio"],
    usage: {
      grammar: "f.",
      note: "An advantage/edge; 'llevar ventaja' = to be ahead; 'sacar ventaja' = to gain an edge. Opposite: desventaja.",
      collocations: ["una gran ventaja", "llevar ventaja"],
    },
  },
  {
    word: "desventaja", definition: "disadvantage, drawback", category: "Business",
    example: "La principal desventaja es el alto coste inicial.",
    synonyms: ["inconveniente"],
    usage: {
      grammar: "f.",
      note: "A disadvantage/drawback; 'en desventaja' = at a disadvantage. inconveniente = a downside/snag. Opposite: ventaja.",
      collocations: ["una desventaja", "estar en desventaja"],
    },
  },
  {
    word: "riesgo", definition: "risk", category: "Finance",
    example: "Toda inversión conlleva cierto riesgo.",
    synonyms: ["peligro"],
    usage: {
      grammar: "m.",
      note: "A risk; 'correr un riesgo' = to take a risk; 'a riesgo de' = at the risk of. peligro is more 'danger'. Adjective: arriesgado.",
      collocations: ["correr un riesgo", "un grupo de riesgo"],
    },
  },
  {
    word: "fracaso", definition: "failure", category: "Emotions",
    example: "Aprendió mucho de aquel primer fracaso.",
    synonyms: ["derrota"],
    usage: {
      grammar: "m.",
      note: "A failure (of a plan, venture); verb fracasar. Opposite of éxito. derrota = defeat (in a contest).",
      collocations: ["un rotundo fracaso", "el fracaso escolar"],
    },
  },
  {
    word: "éxito", definition: "success", category: "Business",
    example: "El lanzamiento del producto fue todo un éxito.",
    synonyms: ["triunfo"],
    usage: {
      grammar: "m.",
      note: "Success (NOT 'exit' — false friend! exit = salida). 'tener éxito' = to be successful; 'un éxito' = a hit. Opposite: fracaso.",
      collocations: ["tener éxito", "todo un éxito"],
    },
  },
  {
    word: "desafío", definition: "challenge", category: "Business",
    example: "Aceptar el nuevo cargo fue un gran desafío.",
    synonyms: ["reto"],
    usage: {
      grammar: "m.",
      note: "A challenge/dare; reto is a very close synonym. Verb: desafiar. 'un desafío' can also be a formal challenge (a duel).",
      collocations: ["un gran desafío", "afrontar un desafío"],
    },
  },
  {
    word: "propósito", definition: "purpose, intention", category: "Academic",
    example: "El propósito del estudio es claro desde el principio.",
    synonyms: ["finalidad", "intención"],
    usage: {
      grammar: "m.",
      note: "A purpose/aim; 'a propósito' = on purpose, or 'by the way'; 'buenos propósitos' = New Year's resolutions. finalidad = objective.",
      collocations: ["el propósito de", "a propósito"],
    },
  },
  {
    word: "enfoque", definition: "approach, focus", category: "Academic",
    example: "El profesor adoptó un enfoque más práctico.",
    synonyms: ["perspectiva"],
    usage: {
      grammar: "m.",
      note: "An approach/angle to a topic, or camera focus; the noun of enfocar. perspectiva = perspective/viewpoint.",
      collocations: ["un nuevo enfoque", "el enfoque del problema"],
    },
  },
  {
    word: "punto de vista", definition: "point of view", category: "Society",
    example: "Respeto tu punto de vista aunque no lo comparta.",
    synonyms: ["opinión"],
    usage: {
      grammar: "m.",
      note: "A point of view/standpoint; 'desde mi punto de vista' = from my point of view. perspectiva/óptica are close.",
      collocations: ["desde mi punto de vista", "un punto de vista distinto"],
    },
  },
  {
    word: "postura", definition: "stance, position", category: "Politics",
    example: "El partido mantuvo su postura sobre el tema.",
    synonyms: ["posición", "actitud"],
    usage: {
      grammar: "f.",
      note: "A stance/position on an issue (also a physical posture); 'adoptar/mantener una postura'. posición is close.",
      collocations: ["mantener una postura", "una postura firme"],
    },
  },
  {
    word: "polémica", definition: "controversy", category: "Society",
    example: "Sus declaraciones generaron una gran polémica.",
    synonyms: ["controversia"],
    usage: {
      grammar: "f.",
      note: "A controversy/heated public dispute; adjective polémico = controversial. 'levantar/generar polémica'.",
      collocations: ["generar polémica", "una gran polémica"],
    },
  },
  {
    word: "debate", definition: "debate", category: "Politics",
    example: "El debate sobre la educación sigue abierto.",
    synonyms: ["discusión"],
    usage: {
      grammar: "m.",
      note: "A debate (formal or public); verb debatir. 'estar en el debate' / 'abrir el debate'. discusión can also mean an argument.",
      collocations: ["abrir el debate", "un debate público"],
    },
  },
  {
    word: "argumento", definition: "argument, reasoning; plot", category: "Academic",
    example: "Presentó un argumento difícil de rebatir.",
    synonyms: ["razonamiento"],
    usage: {
      grammar: "m.",
      note: "A line of reasoning/argument (NOT a quarrel — that's discusión/pelea); also the plot of a film or book. Verb: argumentar.",
      collocations: ["un argumento sólido", "el argumento de la película"],
    },
  },
  {
    word: "consecuencia", definition: "consequence", category: "Society",
    example: "Cada decisión tiene su consecuencia.",
    synonyms: ["resultado", "efecto"],
    usage: {
      grammar: "f.",
      note: "A consequence/result; 'a consecuencia de' = as a result of; 'en consecuencia' = consequently. Opposite direction: causa.",
      collocations: ["las consecuencias de", "a consecuencia de"],
    },
  },
  {
    word: "causa", definition: "cause; legal case", category: "Society",
    example: "Investigan la causa real del accidente.",
    synonyms: ["motivo", "origen"],
    usage: {
      grammar: "f.",
      note: "A cause/reason, a cause you fight for, or a legal case; 'a causa de' = because of. Opposite direction: consecuencia.",
      collocations: ["la causa de", "a causa de", "una buena causa"],
    },
  },
  {
    word: "factor", definition: "factor", category: "Science",
    example: "El clima fue un factor decisivo en la cosecha.",
    synonyms: ["elemento"],
    usage: {
      grammar: "m.",
      note: "A factor/element contributing to a result; 'un factor clave/decisivo'. elemento = element/component.",
      collocations: ["un factor clave", "un factor decisivo"],
    },
  },
  {
    word: "tendencia", definition: "trend, tendency", category: "Society",
    example: "Existe una clara tendencia hacia el teletrabajo.",
    synonyms: ["inclinación"],
    usage: {
      grammar: "f.",
      note: "A trend (social/market) or a personal tendency; 'tener tendencia a' = to tend to. 'estar de moda / ser tendencia' = to be trending.",
      collocations: ["una tendencia creciente", "la tendencia actual"],
    },
  },
  {
    word: "fenómeno", definition: "phenomenon", category: "Society",
    example: "Las redes sociales son un fenómeno mundial.",
    synonyms: ["acontecimiento"],
    usage: {
      grammar: "m.",
      note: "A phenomenon (natural or social); colloquially '¡eres un fenómeno!' = you're a star. Plural: fenómenos.",
      collocations: ["un fenómeno social", "un fenómeno natural"],
    },
  },
  {
    word: "ámbito", definition: "field, sphere, scope", category: "Academic",
    example: "Es un experto reconocido en el ámbito jurídico.",
    synonyms: ["campo", "área"],
    usage: {
      grammar: "m.",
      note: "A field/sphere/domain ('en el ámbito de' = in the field of); also scope ('el ámbito de aplicación'). campo/área are close.",
      collocations: ["en el ámbito de", "el ámbito laboral"],
    },
  },
  {
    word: "vínculo", definition: "link, bond, tie", category: "Society",
    example: "Existe un fuerte vínculo entre ambos países.",
    synonyms: ["lazo", "conexión"],
    usage: {
      grammar: "m.",
      note: "A bond/tie (emotional, family, between things); also a hyperlink. lazo = tie/bond; conexión = connection. Verb: vincular.",
      collocations: ["un vínculo fuerte", "un vínculo emocional"],
    },
  },
  {
    word: "brecha", definition: "gap, breach", category: "Society",
    example: "La brecha salarial sigue siendo un problema.",
    synonyms: ["diferencia"],
    usage: {
      grammar: "f.",
      note: "A gap (social/economic) or a breach/opening; 'brecha salarial/digital/de género'. 'abrir brecha' = to make a breakthrough.",
      collocations: ["la brecha salarial", "la brecha digital"],
    },
  },
  {
    word: "desigualdad", definition: "inequality", category: "Society",
    example: "La desigualdad económica ha aumentado en la región.",
    synonyms: ["disparidad"],
    usage: {
      grammar: "f.",
      note: "Inequality (social/economic); opposite of igualdad. 'desigualdad de género' = gender inequality.",
      collocations: ["la desigualdad económica", "reducir la desigualdad"],
    },
  },
  {
    word: "pobreza", definition: "poverty", category: "Society",
    example: "El programa busca reducir la pobreza infantil.",
    synonyms: ["miseria"],
    usage: {
      grammar: "f.",
      note: "Poverty; 'umbral de la pobreza' = poverty line. miseria = extreme poverty/wretchedness. Opposite: riqueza.",
      collocations: ["reducir la pobreza", "vivir en la pobreza"],
    },
  },
  {
    word: "bienestar", definition: "well-being, welfare", category: "Health",
    example: "El bienestar de los empleados es una prioridad.",
    synonyms: ["comodidad"],
    usage: {
      grammar: "m.",
      note: "Well-being/welfare; 'el estado del bienestar' = the welfare state. Opposite: malestar (discomfort/unease).",
      collocations: ["el bienestar social", "el estado del bienestar"],
    },
  },
  {
    word: "convivencia", definition: "coexistence, living together", category: "Society",
    example: "La convivencia en el barrio mejoró con el tiempo.",
    usage: {
      grammar: "f.",
      note: "Living together / peaceful coexistence (in a community, household, society); verb convivir. 'normas de convivencia' = house/social rules.",
      collocations: ["la convivencia pacífica", "normas de convivencia"],
    },
  },
  {
    word: "ciudadanía", definition: "citizenship; the citizenry", category: "Politics",
    example: "La ciudadanía exige más transparencia.",
    usage: {
      grammar: "f.",
      note: "Citizenship (the status), and collectively 'the citizens/public' ('la ciudadanía' = the people). Related: ciudadano.",
      collocations: ["la ciudadanía", "obtener la ciudadanía"],
    },
  },
  {
    word: "mayoría", definition: "majority", category: "Politics",
    example: "La mayoría de los presentes votó a favor.",
    synonyms: ["generalidad"],
    usage: {
      grammar: "f.",
      note: "A majority; 'la mayoría de' = most of; 'mayoría absoluta' = absolute majority. Opposite: minoría.",
      collocations: ["la mayoría de", "mayoría absoluta"],
    },
  },
  {
    word: "minoría", definition: "minority", category: "Politics",
    example: "Solo una minoría se mostró en contra.",
    usage: {
      grammar: "f.",
      note: "A minority (numerical or a social group: 'las minorías'). Opposite: mayoría.",
      collocations: ["una minoría", "las minorías"],
    },
  },
  {
    word: "autoridad", definition: "authority", category: "Politics",
    example: "Las autoridades locales tomaron medidas urgentes.",
    synonyms: ["mando"],
    usage: {
      grammar: "f.",
      note: "Authority (power, or an expert); 'las autoridades' = the authorities/officials. 'una autoridad en la materia' = an authority on the subject.",
      collocations: ["las autoridades", "una figura de autoridad"],
    },
  },
  {
    word: "medida", definition: "measure; size", category: "Politics",
    example: "El ayuntamiento aprobó nuevas medidas de seguridad.",
    synonyms: ["disposición"],
    usage: {
      grammar: "f.",
      note: "A measure/action taken, or a measurement/size ('hecho a medida' = made to measure); 'a medida que' = as (over time); 'tomar medidas'.",
      collocations: ["tomar medidas", "a medida que", "hecho a medida"],
    },
  },
  {
    word: "ley", definition: "law", category: "Law",
    example: "La nueva ley entra en vigor el próximo mes.",
    synonyms: ["norma"],
    usage: {
      grammar: "f.",
      note: "A law (statute) or law in general; 'entrar en vigor' = to come into force; 'aprobar una ley'. norma = rule/regulation.",
      collocations: ["aprobar una ley", "cumplir la ley"],
    },
  },
  {
    word: "justicia", definition: "justice", category: "Law",
    example: "La víctima solo pedía justicia.",
    synonyms: ["equidad"],
    usage: {
      grammar: "f.",
      note: "Justice, or the justice system ('la Justicia'). 'hacer justicia' = to do justice; 'tomarse la justicia por su mano' = to take the law into one's own hands.",
      collocations: ["pedir justicia", "hacer justicia"],
    },
  },
  {
    word: "delito", definition: "crime, offence", category: "Law",
    example: "El robo es un delito grave.",
    synonyms: ["crimen"],
    usage: {
      grammar: "m.",
      note: "A crime/offence (legal term for any punishable act); crimen usually implies a serious/violent crime. 'cometer un delito'.",
      collocations: ["cometer un delito", "un delito grave"],
    },
  },
  {
    word: "juicio", definition: "trial; judgement", category: "Law",
    example: "El juicio durará varias semanas.",
    synonyms: ["proceso"],
    usage: {
      grammar: "m.",
      note: "A trial (in court), or judgement/sense ('perder el juicio' = to lose one's mind; 'a mi juicio' = in my opinion). Verb: juzgar.",
      collocations: ["ir a juicio", "a mi juicio"],
    },
  },
  {
    word: "testigo", definition: "witness", category: "Law",
    example: "El testigo declaró ante el juez.",
    usage: {
      grammar: "m./f. (same form)",
      note: "A witness (same form for both genders: el/la testigo); 'testigo presencial' = eyewitness; 'ser testigo de' = to witness.",
      collocations: ["un testigo presencial", "ser testigo de"],
    },
  },
  {
    word: "prueba", definition: "evidence, proof; test", category: "Law",
    example: "La fiscalía presentó nuevas pruebas.",
    synonyms: ["evidencia"],
    usage: {
      grammar: "f.",
      note: "Evidence/proof, or a test/trial (una prueba de acceso, poner a prueba). 'las pruebas' = the evidence. Verb: probar.",
      collocations: ["presentar pruebas", "poner a prueba"],
    },
  },
  {
    word: "denunciar", definition: "to report, to denounce", category: "Law",
    example: "Decidió denunciar el fraude a la policía.",
    synonyms: ["acusar"],
    usage: {
      note: "To report (a crime to authorities) or to denounce (publicly expose); noun: denuncia. acusar = to accuse.",
      examples: ["Denunciaron el caso ante la justicia."],
      collocations: ["denunciar un delito", "denunciar a la policía"],
    },
  },
  {
    word: "sostenible", definition: "sustainable", category: "Environment",
    example: "Apostamos por un modelo de turismo sostenible.",
    synonyms: ["duradero"],
    usage: {
      note: "Sustainable (environmentally or economically viable long-term); noun: sostenibilidad. 'desarrollo sostenible' = sustainable development.",
      collocations: ["desarrollo sostenible", "un modelo sostenible"],
    },
  },
  {
    word: "renovable", definition: "renewable", category: "Environment",
    example: "La energía renovable es cada vez más barata.",
    usage: {
      note: "Renewable (energy, resources, or a contract that can be renewed); 'energías renovables' = renewables. Verb: renovar.",
      collocations: ["energía renovable", "recursos renovables"],
    },
  },
  {
    word: "residuo", definition: "waste, residue", category: "Environment",
    example: "La fábrica trata sus residuos antes de verterlos.",
    synonyms: ["desecho"],
    usage: {
      grammar: "m.",
      note: "Waste/residue (usually plural 'residuos'); 'residuos tóxicos/urbanos'. desecho = waste/refuse. More technical than basura.",
      collocations: ["residuos tóxicos", "tratar los residuos"],
    },
  },
  {
    word: "emisión", definition: "emission; broadcast", category: "Environment",
    example: "Hay que reducir la emisión de gases contaminantes.",
    usage: {
      grammar: "f.",
      note: "Emission (of gases), or a broadcast (TV/radio), or an issue (of shares/stamps); 'emisiones de CO2'. Verb: emitir.",
      collocations: ["emisiones de CO2", "reducir las emisiones"],
    },
  },
  {
    word: "calentamiento", definition: "warming, heating", category: "Environment",
    example: "El calentamiento global afecta a todo el planeta.",
    usage: {
      grammar: "m.",
      note: "Warming, esp. 'calentamiento global' = global warming; also a warm-up (in sport). Verb: calentar.",
      collocations: ["el calentamiento global", "ejercicios de calentamiento"],
    },
  },
  {
    word: "sequía", definition: "drought", category: "Environment",
    example: "La sequía arruinó la cosecha de este año.",
    usage: {
      grammar: "f.",
      note: "A drought; from seco (dry). 'una sequía prolongada'. Opposite conditions: inundaciones (floods).",
      collocations: ["una sequía prolongada", "sufrir sequía"],
    },
  },
  {
    word: "escasez", definition: "shortage, scarcity", category: "Environment",
    example: "La escasez de agua preocupa a los agricultores.",
    synonyms: ["falta", "carencia"],
    usage: {
      grammar: "f.",
      note: "A shortage/scarcity ('escasez de' = shortage of); from escaso (scarce). Opposite: abundancia. falta/carencia = lack.",
      collocations: ["escasez de agua", "escasez de recursos"],
    },
  },
  {
    word: "recurso", definition: "resource; recourse", category: "Environment",
    example: "El agua es un recurso cada vez más valioso.",
    synonyms: ["medio"],
    usage: {
      grammar: "m.",
      note: "A resource (natural, financial, 'recursos humanos'); also a means/recourse, and a legal appeal ('recurso de apelación').",
      collocations: ["recursos naturales", "recursos humanos"],
    },
  },
  {
    word: "consumo", definition: "consumption", category: "Environment",
    example: "El consumo de energía baja en primavera.",
    synonyms: ["gasto"],
    usage: {
      grammar: "m.",
      note: "Consumption (of energy, goods); 'sociedad de consumo' = consumer society; 'consumo responsable'. Verb: consumir.",
      collocations: ["el consumo de energía", "consumo responsable"],
    },
  },
  {
    word: "avance", definition: "advance, progress; preview", category: "Technology",
    example: "El avance de la tecnología no se detiene.",
    synonyms: ["progreso", "adelanto"],
    usage: {
      grammar: "m.",
      note: "Advance/progress; also a preview/trailer ('un avance de la película'). The noun of avanzar. adelanto is close.",
      collocations: ["los avances tecnológicos", "un gran avance"],
    },
  },
  {
    word: "herramienta", definition: "tool", category: "Technology",
    example: "El correo sigue siendo una herramienta esencial.",
    synonyms: ["instrumento"],
    usage: {
      grammar: "f.",
      note: "A tool (physical or figurative — 'una herramienta útil'); instrumento is close (also 'instrument'). 'caja de herramientas' = toolbox.",
      collocations: ["una herramienta útil", "herramientas digitales"],
    },
  },
  {
    word: "dispositivo", definition: "device", category: "Technology",
    example: "Puedes sincronizar la cuenta en varios dispositivos.",
    synonyms: ["aparato"],
    usage: {
      grammar: "m.",
      note: "A device (esp. electronic); also 'un dispositivo de seguridad' = a security arrangement. aparato = device/appliance.",
      collocations: ["un dispositivo móvil", "varios dispositivos"],
    },
  },
  {
    word: "actualizar", definition: "to update", category: "Technology",
    example: "Conviene actualizar el sistema con frecuencia.",
    synonyms: ["renovar"],
    usage: {
      grammar: "spelling: actualicé, actualice",
      note: "To update (software, data, info); reflexive 'actualizarse' = to keep up to date. Noun: actualización (update). NOT 'actually' (that's en realidad).",
      examples: ["Actualicé la aplicación esta mañana."],
      collocations: ["actualizar el sistema", "actualizar los datos"],
    },
  },
  {
    word: "almacenar", definition: "to store", category: "Technology",
    example: "La nube permite almacenar muchos archivos.",
    synonyms: ["guardar"],
    usage: {
      note: "To store (data, goods) — usually in quantity; guardar is the everyday 'keep/save'. Noun: almacén (warehouse/store); almacenamiento.",
      examples: ["Almacenaron los datos en la nube."],
      collocations: ["almacenar datos", "almacenar información"],
    },
  },
  {
    word: "respaldo", definition: "backup; support; backrest", category: "Technology",
    example: "Haz un respaldo de tus datos por seguridad.",
    synonyms: ["copia", "apoyo"],
    usage: {
      grammar: "m.",
      note: "A backup (of data), or backing/support ('el respaldo del partido'), or the back of a chair. Verb: respaldar (to back/support).",
      collocations: ["hacer un respaldo", "contar con el respaldo de"],
    },
  },
  {
    word: "usuario", definition: "user", category: "Technology",
    example: "Cada usuario tiene su propio perfil.",
    usage: {
      grammar: "m. (usuaria f.)",
      note: "A user (of a service, system); 'nombre de usuario' = username. 'usuario final' = end user.",
      collocations: ["nombre de usuario", "el usuario final"],
    },
  },
  {
    word: "balance", definition: "balance sheet; assessment, outcome", category: "Finance",
    example: "El balance del año fue claramente positivo.",
    synonyms: ["resultado"],
    usage: {
      grammar: "m.",
      note: "A balance sheet (finance), or an overall assessment/tally ('hacer balance' = to take stock). For physical balance use equilibrio.",
      collocations: ["hacer balance", "un balance positivo"],
    },
  },
  {
    word: "informe", definition: "report", category: "Business",
    example: "Presentó un informe detallado a la dirección.",
    synonyms: ["reporte"],
    usage: {
      grammar: "m.",
      note: "A report (written); 'elaborar/presentar un informe'. reporte is used more in Latin America. Not the adjective (that's uniforme etc.).",
      collocations: ["un informe detallado", "presentar un informe"],
    },
  },
  {
    word: "dato", definition: "piece of data, fact", category: "Academic",
    example: "Necesitamos más de un dato para concluir.",
    synonyms: ["información"],
    usage: {
      grammar: "m.",
      note: "A piece of data/a fact (countable: 'un dato'); plural 'datos' = data. 'base de datos' = database; 'protección de datos'.",
      collocations: ["un dato importante", "una base de datos"],
    },
  },
  {
    word: "cifra", definition: "figure, number", category: "Finance",
    example: "Las cifras de ventas superaron las previsiones.",
    synonyms: ["número"],
    usage: {
      grammar: "f.",
      note: "A figure/statistic (esp. financial: 'las cifras'), or a digit; 'una cifra récord'. número is the general 'number'.",
      collocations: ["las cifras de ventas", "una cifra récord"],
    },
  },
  {
    word: "promedio", definition: "average", category: "Academic",
    example: "El promedio de edad del grupo es de treinta años.",
    synonyms: ["media"],
    usage: {
      grammar: "m.",
      note: "An average/mean; 'en promedio' = on average. media is a close synonym ('la media'). 'por encima del promedio' = above average.",
      collocations: ["en promedio", "el promedio de"],
    },
  },
  {
    word: "porcentaje", definition: "percentage", category: "Academic",
    example: "Un alto porcentaje de jóvenes usa el móvil a diario.",
    synonyms: ["tanto por ciento"],
    usage: {
      grammar: "m.",
      note: "A percentage; 'un alto/bajo porcentaje'; 'el X por ciento'. Symbol read as 'por ciento'.",
      collocations: ["un alto porcentaje", "un porcentaje elevado"],
    },
  },
  {
    word: "muestra", definition: "sample; sign, token", category: "Science",
    example: "Analizaron una muestra de mil personas.",
    synonyms: ["ejemplar"],
    usage: {
      grammar: "f.",
      note: "A sample (statistical, or a free sample), or a sign/token ('una muestra de cariño'). Also an exhibition. Verb root: mostrar.",
      collocations: ["una muestra representativa", "una muestra de cariño"],
    },
  },
  {
    word: "vacuna", definition: "vaccine", category: "Health",
    example: "La nueva vacuna se distribuyó por todo el país.",
    usage: {
      grammar: "f.",
      note: "A vaccine; verb vacunar; 'ponerse la vacuna' = to get vaccinated. Noun: vacunación.",
      collocations: ["ponerse la vacuna", "una vacuna contra la gripe"],
    },
  },
  {
    word: "tratamiento", definition: "treatment", category: "Health",
    example: "El tratamiento dura aproximadamente tres semanas.",
    synonyms: ["terapia"],
    usage: {
      grammar: "m.",
      note: "Medical treatment (also treatment of data/materials, or a form of address: 'tratamiento de usted'). Verb: tratar. terapia = therapy.",
      collocations: ["seguir un tratamiento", "un tratamiento médico"],
    },
  },
  {
    word: "síntoma", definition: "symptom", category: "Health",
    example: "La fiebre es un síntoma muy común.",
    synonyms: ["señal"],
    usage: {
      grammar: "m. (masculine despite -a)",
      note: "A symptom (medical, or figurative 'un síntoma de la crisis'); despite the -a ending it's masculine. Adjective: sintomático.",
      collocations: ["presentar síntomas", "un síntoma claro"],
    },
  },
  {
    word: "diagnóstico", definition: "diagnosis", category: "Health",
    example: "El diagnóstico tardó varios días en confirmarse.",
    usage: {
      grammar: "m.",
      note: "A diagnosis (medical, or of a problem/situation); verb: diagnosticar. 'un diagnóstico precoz' = early diagnosis.",
      collocations: ["un diagnóstico precoz", "confirmar el diagnóstico"],
    },
  },
  {
    word: "prevención", definition: "prevention", category: "Health",
    example: "La prevención es clave para evitar enfermedades.",
    usage: {
      grammar: "f.",
      note: "Prevention; verb prevenir; 'más vale prevenir que curar' = prevention is better than cure. Adjective: preventivo.",
      collocations: ["la prevención de", "medidas de prevención"],
    },
  },
  {
    word: "esperanza", definition: "hope", category: "Emotions",
    example: "Nunca perdió la esperanza de recuperarse.",
    synonyms: ["ilusión"],
    usage: {
      grammar: "f.",
      note: "Hope; 'tener/perder la esperanza'; 'esperanza de vida' = life expectancy. Related verb: esperar (to hope/wait/expect).",
      collocations: ["perder la esperanza", "tener esperanzas"],
    },
  },
  {
    word: "temor", definition: "fear, dread", category: "Emotions",
    example: "Habló de sus temores con total sinceridad.",
    synonyms: ["miedo"],
    usage: {
      grammar: "m.",
      note: "Fear/apprehension; more formal/reflective than miedo. 'por temor a' = for fear of. Verb: temer.",
      collocations: ["por temor a", "sus temores"],
    },
  },
  {
    word: "angustia", definition: "anguish, distress", category: "Emotions",
    example: "La espera le producía una gran angustia.",
    synonyms: ["ansiedad"],
    usage: {
      grammar: "f.",
      note: "Anguish/deep distress; ansiedad = anxiety (more clinical). 'sentir angustia'. Verb: angustiarse.",
      collocations: ["sentir angustia", "una profunda angustia"],
    },
  },
  {
    word: "alivio", definition: "relief", category: "Emotions",
    example: "Sentí un enorme alivio al recibir la noticia.",
    synonyms: ["consuelo"],
    usage: {
      grammar: "m.",
      note: "Relief (emotional or from pain); '¡qué alivio!' = what a relief! Verb: aliviar. consuelo = comfort/consolation.",
      collocations: ["sentir alivio", "un gran alivio"],
    },
  },
  {
    word: "asombro", definition: "amazement, astonishment", category: "Emotions",
    example: "Miró la obra con verdadero asombro.",
    synonyms: ["sorpresa"],
    usage: {
      grammar: "m.",
      note: "Amazement/astonishment (stronger than sorpresa); 'para asombro de todos'. Verb: asombrar; adjective: asombroso (amazing).",
      collocations: ["con asombro", "para asombro de todos"],
    },
  },
  {
    word: "orgullo", definition: "pride", category: "Emotions",
    example: "Habló de su país con evidente orgullo.",
    usage: {
      grammar: "m.",
      note: "Pride (both the good sense and arrogance, depending on context); 'herir el orgullo' = to wound one's pride. Adjective: orgulloso.",
      collocations: ["con orgullo", "herir el orgullo"],
    },
  },
  {
    word: "vergüenza", definition: "shame, embarrassment", category: "Emotions",
    example: "Le dio vergüenza hablar en público.",
    synonyms: ["bochorno"],
    usage: {
      grammar: "f.",
      note: "Shame or embarrassment; 'dar vergüenza' = to embarrass; '¡qué vergüenza!' = how embarrassing/shameful! bochorno = acute embarrassment.",
      collocations: ["dar vergüenza", "pasar vergüenza"],
    },
  },
  {
    word: "ánimo", definition: "spirits, encouragement", category: "Emotions",
    example: "Sus amigos le dieron ánimo en el momento difícil.",
    synonyms: ["aliento"],
    usage: {
      grammar: "m.",
      note: "One's spirits/mood, or encouragement; '¡ánimo!' = cheer up / you can do it!; 'estado de ánimo' = state of mind; 'dar ánimo' = to encourage.",
      collocations: ["dar ánimo", "estado de ánimo"],
    },
  },
  {
    word: "actitud", definition: "attitude", category: "Emotions",
    example: "Su actitud positiva contagia a todo el equipo.",
    synonyms: ["disposición"],
    usage: {
      grammar: "f.",
      note: "Attitude/disposition; 'una actitud positiva/negativa'. NOT 'aptitude' (that's aptitud — skill). disposición = willingness.",
      collocations: ["una actitud positiva", "cambiar de actitud"],
    },
  },
  {
    word: "carácter", definition: "character, personality", category: "Emotions",
    example: "Tiene un carácter fuerte pero noble.",
    synonyms: ["temperamento"],
    usage: {
      grammar: "m.; pl. caracteres (stress shifts)",
      note: "Character/personality ('tener carácter' = to have a strong personality); also a typographic character. Plural: caracteres.",
      collocations: ["un carácter fuerte", "tener carácter"],
    },
  },
  {
    word: "obra maestra", definition: "masterpiece", category: "Arts",
    example: "Esa novela está considerada una obra maestra.",
    usage: {
      grammar: "f.; pl. obras maestras",
      note: "A masterpiece (fixed phrase); the plural inflects both words: obras maestras. Built on obra (work of art).",
      collocations: ["una obra maestra", "considerada una obra maestra"],
    },
  },
  {
    word: "guion", definition: "script, screenplay; hyphen", category: "Arts",
    example: "El guion de la película recibió varios premios.",
    synonyms: ["libreto"],
    usage: {
      grammar: "m. (also spelled guión)",
      note: "A film/TV script, or a hyphen/dash (-). Person: guionista (scriptwriter). libreto = libretto (opera).",
      collocations: ["el guion de la película", "escribir un guion"],
    },
  },
  {
    word: "estreno", definition: "premiere, release", category: "Arts",
    example: "El estreno de la obra fue todo un acontecimiento.",
    usage: {
      grammar: "m.",
      note: "A premiere/opening/release (film, play), or first use of something new; verb estrenar ('estrenar zapatos' = to wear new shoes for the first time).",
      collocations: ["el estreno de la película", "el día del estreno"],
    },
  },
  {
    word: "crítica", definition: "review; criticism", category: "Arts",
    example: "La crítica elogió la actuación del protagonista.",
    synonyms: ["reseña"],
    usage: {
      grammar: "f.",
      note: "A review (of a film/book), criticism, or 'la crítica' = the critics collectively. reseña = a written review. Adjective/verb: crítico, criticar.",
      collocations: ["una buena crítica", "hacer una crítica"],
    },
  },
  {
    word: "patrimonio cultural", definition: "cultural heritage", category: "Culture",
    example: "La ciudad protege su patrimonio cultural.",
    usage: {
      grammar: "m.",
      note: "Cultural heritage (fixed phrase); 'Patrimonio de la Humanidad' = World Heritage. Built on patrimonio (assets/heritage).",
      collocations: ["el patrimonio cultural", "proteger el patrimonio"],
    },
  },
  {
    word: "fortalecer", definition: "to strengthen", category: "Politics",
    example: "El acuerdo busca fortalecer la cooperación entre ambos.",
    synonyms: ["reforzar", "robustecer"],
    usage: {
      grammar: "irregular: fortalezco",
      note: "To strengthen (ties, an economy, muscles, resolve); from fuerte. reforzar = to reinforce. Reflexive fortalecerse = to grow stronger.",
      examples: ["El ejercicio fortalece los músculos."],
      collocations: ["fortalecer los lazos", "fortalecer la economía"],
    },
  },
  {
    word: "garantizar", definition: "to guarantee, to ensure", category: "Law",
    example: "El contrato pretende garantizar los derechos del cliente.",
    synonyms: ["asegurar", "avalar"],
    usage: {
      grammar: "spelling: garanticé, garantice",
      note: "To guarantee/ensure (rights, quality, a result); noun: garantía (guarantee/warranty). avalar = to vouch for/back.",
      examples: ["La empresa garantizó la devolución del dinero."],
      collocations: ["garantizar los derechos", "garantizar la calidad"],
    },
  },
  {
    word: "perjudicar", definition: "to harm, to damage", category: "Health",
    example: "El ruido constante puede perjudicar la salud.",
    synonyms: ["dañar", "afectar"],
    usage: {
      grammar: "personal a with people; spelling: perjudiqué",
      note: "To harm/be bad for (health, interests, reputation); dañar is more physical damage. Adjective: perjudicial (harmful). Opposite: beneficiar.",
      examples: ["El retraso perjudicó a muchos clientes."],
      collocations: ["perjudicar la salud", "perjudicar los intereses"],
    },
  },
  {
    word: "sobrellevar", definition: "to cope with, to endure", category: "Emotions",
    example: "Aprendió a sobrellevar la presión del trabajo.",
    synonyms: ["soportar", "aguantar"],
    usage: {
      note: "To cope with / bear (an illness, pressure, grief) — endure it while carrying on; soportar/aguantar = to put up with/stand.",
      examples: ["Sobrellevó la enfermedad con entereza."],
      collocations: ["sobrellevar la presión", "sobrellevar una pérdida"],
    },
  },
  {
    word: "cotidiano", definition: "everyday, daily", category: "Daily Life",
    example: "El móvil se ha vuelto un objeto cotidiano.",
    synonyms: ["habitual", "diario"],
    usage: {
      note: "Everyday/routine ('la vida cotidiana' = everyday life); more formal than diario. habitual = usual/customary.",
      collocations: ["la vida cotidiana", "un problema cotidiano"],
    },
  },
  {
    word: "previsible", definition: "foreseeable, predictable", category: "Society",
    example: "El desenlace era totalmente previsible.",
    synonyms: ["esperable"],
    usage: {
      note: "Foreseeable/predictable (from prever); can be neutral or mildly negative ('demasiado previsible'). Opposite: imprevisible.",
      collocations: ["un final previsible", "totalmente previsible"],
    },
  },
  // ── Expansion batch (2026-12): everyday-useful B2 — phrasal verbs, connectors,
  // work/housing/money vocabulary and common false friends. APPEND ONLY: ids
  // are index-derived, so inserting above would shift users' saved progress.
  {
    word: "aclarar", definition: "to clarify, to clear up", category: "Daily Life",
    example: "Quiero aclarar un par de cosas antes de empezar.",
    synonyms: ["explicar", "precisar"],
    usage: {
      note: "To clear up a doubt or misunderstanding; also literal 'to rinse' (hair, clothes) and 'aclararse' = to get one's head around something.",
      examples: ["No me aclaro con este formulario."],
      collocations: ["aclarar una duda", "aclarar un malentendido"],
    },
  },
  {
    word: "acostumbrarse", definition: "to get used to", category: "Daily Life",
    example: "Me costó acostumbrarse al horario español.",
    synonyms: ["habituarse", "adaptarse"],
    usage: {
      grammar: "reflexive, + a",
      note: "'acostumbrarse a + noun/inf.' = to get used to; 'estar acostumbrado a' = to be used to. habituarse is more formal.",
      examples: ["Ya me he acostumbrado a cenar tarde."],
      collocations: ["acostumbrarse a algo", "estar acostumbrado a"],
    },
  },
  {
    word: "agradecer", definition: "to thank, to be grateful for", category: "Emotions",
    example: "Quiero agradecer vuestra ayuda durante la mudanza.",
    synonyms: ["dar las gracias"],
    usage: {
      grammar: "irregular: agradezco",
      note: "Takes the THING as direct object: 'te agradezco la ayuda' (not 'por'). Very common in emails: 'Le agradecería que...' = I'd be grateful if...",
      examples: ["Te agradezco mucho el detalle."],
      collocations: ["agradecer la ayuda", "le agradecería que"],
    },
  },
  {
    word: "aguantar", definition: "to put up with, to stand, to bear", category: "Emotions",
    example: "No puedo aguantar más este ruido.",
    synonyms: ["soportar", "tolerar"],
    usage: {
      note: "Colloquial and very frequent: to stand/put up with (a person, heat, pain); also to hold (a weight, one's breath). soportar is slightly more formal.",
      examples: ["Aguanta, que ya casi llegamos."],
      collocations: ["no aguantar más", "aguantar la respiración", "aguantar el calor"],
    },
  },
  {
    word: "apoyar", definition: "to support, to back; to lean", category: "Society",
    example: "Sus padres siempre la han querido apoyar en todo.",
    synonyms: ["respaldar", "ayudar"],
    usage: {
      note: "To support (a person, idea, cause) or physically lean/rest something ('apoyar la cabeza'). Noun: apoyo.",
      examples: ["Apoyó la bicicleta contra la pared."],
      collocations: ["apoyar una propuesta", "apoyar a alguien"],
    },
  },
  {
    word: "arriesgarse", definition: "to take a risk, to dare", category: "Business",
    example: "A veces hay que arriesgarse para crecer.",
    synonyms: ["atreverse", "aventurarse"],
    usage: {
      grammar: "reflexive, + a",
      note: "'arriesgarse a + inf.' = to risk doing; non-reflexive arriesgar = to put something at risk ('arriesgar la vida').",
      examples: ["Se arriesgó a perderlo todo."],
      collocations: ["arriesgarse a", "no querer arriesgarse"],
    },
  },
  {
    word: "aplazar", definition: "to postpone, to put off", category: "Business",
    example: "Tuvieron que aplazar la reunión hasta el lunes.",
    synonyms: ["posponer", "retrasar"],
    usage: {
      note: "To postpone to a later date (a meeting, exam, payment); posponer is a near-synonym. In Spain 'aplazar un pago' = defer a payment.",
      examples: ["Aplazaron el partido por la lluvia."],
      collocations: ["aplazar una reunión", "aplazar un pago"],
    },
  },
  {
    word: "atreverse", definition: "to dare", category: "Emotions",
    example: "Nunca llegó a atreverse a decirle la verdad.",
    synonyms: ["osar", "arriesgarse"],
    usage: {
      grammar: "reflexive, + a",
      note: "'atreverse a + inf.' = to dare to do; '¡no te atrevas!' = don't you dare. Adjective: atrevido (daring, cheeky).",
      examples: ["¿Te atreves a saltar?"],
      collocations: ["atreverse a hacer algo", "no atreverse"],
    },
  },
  {
    word: "estropearse", definition: "to break down, to go wrong, to spoil", category: "Daily Life",
    example: "El coche suele estropearse en invierno.",
    synonyms: ["averiarse", "romperse"],
    usage: {
      grammar: "reflexive",
      note: "Machines break down, food goes off, plans get ruined. Transitive estropear = to ruin ('estropear la sorpresa').",
      examples: ["Se nos estropeó la lavadora."],
      collocations: ["estropearse el coche", "estropear un plan"],
    },
  },
  {
    word: "cumplir", definition: "to fulfil, to carry out; to turn (an age)", category: "Daily Life",
    example: "Siempre intenta cumplir sus promesas.",
    synonyms: ["realizar", "acatar"],
    usage: {
      note: "To keep/fulfil (a promise, a rule, a deadline) and to turn an age ('cumplir 30 años'). 'cumplir con' = to meet (obligations).",
      examples: ["Mañana cumplo cuarenta años."],
      collocations: ["cumplir años", "cumplir una promesa", "cumplir con los requisitos"],
    },
  },
  {
    word: "darse cuenta", definition: "to realize, to notice", category: "Daily Life",
    example: "Tardó una semana en darse cuenta del error.",
    synonyms: ["percatarse", "notar"],
    usage: {
      grammar: "reflexive, + de",
      note: "THE everyday verb for 'to realize': 'darse cuenta de que...'. NOT realizar (= to carry out). percatarse is the formal equivalent.",
      examples: ["Me di cuenta de que había perdido las llaves."],
      collocations: ["darse cuenta de algo", "sin darse cuenta"],
    },
  },
  {
    word: "desconfiar", definition: "to distrust, to be suspicious of", category: "Emotions",
    example: "Es normal desconfiar de ofertas tan baratas.",
    synonyms: ["sospechar", "recelar"],
    usage: {
      grammar: "+ de; accent: desconfío",
      note: "'desconfiar de' = to distrust; opposite of confiar en. Adjective: desconfiado (wary).",
      examples: ["Desconfío de la gente que no mira a los ojos."],
      collocations: ["desconfiar de alguien"],
    },
  },
  {
    word: "despedir", definition: "to dismiss, to fire; to see off", category: "Business",
    example: "La empresa va a despedir a cincuenta trabajadores.",
    synonyms: ["echar", "cesar"],
    usage: {
      grammar: "e→i: despido",
      note: "Two senses: to fire someone, and to see someone off. 'despedirse (de)' = to say goodbye. Noun: despido (dismissal).",
      examples: ["Fuimos al aeropuerto a despedirla."],
      collocations: ["despedir a un empleado", "despedirse de alguien"],
    },
  },
  {
    word: "encargarse", definition: "to take charge of, to see to", category: "Business",
    example: "Marta va a encargarse de las reservas del hotel.",
    synonyms: ["ocuparse", "hacerse cargo"],
    usage: {
      grammar: "reflexive, + de",
      note: "'encargarse de algo' = to be responsible for / see to it. encargar (non-reflexive) = to order or commission something.",
      examples: ["Me encargo yo de la cena."],
      collocations: ["encargarse de algo", "encargar un pedido"],
    },
  },
  {
    word: "enterarse", definition: "to find out, to hear about", category: "Daily Life",
    example: "Fue la última en enterarse de la noticia.",
    synonyms: ["saber", "averiguar"],
    usage: {
      grammar: "reflexive, + de",
      note: "To find out / get to know (news, gossip); 'no me entero' (colloq.) = I don't get it. averiguar = to find out by investigating.",
      examples: ["Me enteré por la radio."],
      collocations: ["enterarse de algo", "no enterarse de nada"],
    },
  },
  {
    word: "equivocarse", definition: "to be wrong, to make a mistake", category: "Daily Life",
    example: "Todo el mundo puede equivocarse alguna vez.",
    synonyms: ["errar", "confundirse"],
    usage: {
      grammar: "reflexive",
      note: "To be mistaken / get it wrong; 'equivocarse de + noun' = to get the wrong X ('me equivoqué de tren').",
      examples: ["Perdona, me he equivocado de número."],
      collocations: ["equivocarse de", "si no me equivoco"],
    },
  },
  {
    word: "fijarse", definition: "to notice, to pay attention", category: "Daily Life",
    example: "Hay que fijarse bien en los detalles.",
    synonyms: ["observar", "notar"],
    usage: {
      grammar: "reflexive, + en",
      note: "'fijarse en' = to notice/look closely at; '¡fíjate!' = just imagine / look at that. fijar (non-reflexive) = to fix/set (a date).",
      examples: ["¿Te fijaste en su cara?"],
      collocations: ["fijarse en algo", "fíjate que"],
    },
  },
  {
    word: "involucrarse", definition: "to get involved", category: "Society",
    example: "Decidió involucrarse en la asociación de vecinos.",
    synonyms: ["implicarse", "participar"],
    usage: {
      grammar: "reflexive, + en",
      note: "To get (actively) involved in a cause or project; implicarse is near-identical. involucrar a alguien = to drag someone into something.",
      examples: ["No quiero involucrarte en esto."],
      collocations: ["involucrarse en un proyecto"],
    },
  },
  {
    word: "justificar", definition: "to justify", category: "Academic",
    example: "No hay nada que pueda justificar ese comportamiento.",
    synonyms: ["argumentar", "explicar"],
    usage: {
      note: "To justify or give grounds for; at work 'justificar una ausencia' = provide proof for an absence. Noun: justificante (written proof/receipt).",
      examples: ["Justificó su decisión con datos."],
      collocations: ["justificar una ausencia", "justificar una decisión"],
    },
  },
  {
    word: "lamentar", definition: "to regret, to be sorry about", category: "Emotions",
    example: "Vas a lamentar no haber reservado antes.",
    synonyms: ["sentir", "arrepentirse"],
    usage: {
      note: "Formal 'to be sorry/regret': 'lamento informarle que...'. In speech 'lo siento' is far more common. lamentarse = to complain/moan.",
      examples: ["Lamentamos las molestias."],
      collocations: ["lamentar las molestias", "lamentar una pérdida"],
    },
  },
  {
    word: "malgastar", definition: "to waste, to squander", category: "Finance",
    example: "No quiero malgastar el dinero en caprichos.",
    synonyms: ["derrochar", "desperdiciar"],
    usage: {
      note: "To waste (money, time, energy) on something not worth it; derrochar = to splash out; desperdiciar = to let go to waste (food, opportunity).",
      examples: ["Malgastó toda la tarde en el móvil."],
      collocations: ["malgastar el tiempo", "malgastar dinero"],
    },
  },
  {
    word: "negociar", definition: "to negotiate", category: "Business",
    example: "Intentaremos negociar un precio más bajo.",
    synonyms: ["pactar", "tratar"],
    usage: {
      note: "To negotiate (a price, salary, deal); also 'to trade/deal in'. Noun: negociación; a 'negocio' is a business.",
      examples: ["Negociaron durante horas."],
      collocations: ["negociar un acuerdo", "negociar el sueldo"],
    },
  },
  {
    word: "ocuparse", definition: "to deal with, to look after", category: "Daily Life",
    example: "Alguien tiene que ocuparse de los niños.",
    synonyms: ["encargarse", "atender"],
    usage: {
      grammar: "reflexive, + de",
      note: "'ocuparse de' = to deal with / look after; close to encargarse de. ocupar = to occupy/take up (space, time).",
      examples: ["Ya me ocupo yo del papeleo."],
      collocations: ["ocuparse de algo", "ocuparse de alguien"],
    },
  },
  {
    word: "opinar", definition: "to think, to have an opinion", category: "Society",
    example: "Me gustaría opinar sobre este tema.",
    synonyms: ["pensar", "considerar"],
    usage: {
      note: "'¿Qué opinas de...?' = what do you think of...?; 'opinar que' + indicative. Slightly more deliberate than pensar.",
      examples: ["Opino que deberíamos esperar."],
      collocations: ["opinar sobre algo", "¿qué opinas?"],
    },
  },
  {
    word: "posponer", definition: "to postpone", category: "Business",
    example: "Prefiero posponer la decisión una semana.",
    synonyms: ["aplazar", "retrasar"],
    usage: {
      grammar: "irregular like poner: pospuse",
      note: "To postpone; interchangeable with aplazar, slightly more formal. Conjugates exactly like poner.",
      examples: ["Pospusieron el viaje por la huelga."],
      collocations: ["posponer una cita", "posponer una decisión"],
    },
  },
  {
    word: "predecir", definition: "to predict, to forecast", category: "Science",
    example: "Es imposible predecir el resultado.",
    synonyms: ["pronosticar", "prever"],
    usage: {
      grammar: "irregular like decir: predigo",
      note: "To predict; prever = to foresee and plan for; pronosticar is used for weather/forecasts.",
      examples: ["Nadie predijo la crisis."],
      collocations: ["predecir el futuro", "difícil de predecir"],
    },
  },
  {
    word: "quejarse", definition: "to complain", category: "Emotions",
    example: "Siempre encuentra un motivo para quejarse.",
    synonyms: ["protestar", "lamentarse"],
    usage: {
      grammar: "reflexive, + de",
      note: "'quejarse de algo' = to complain about it (informally). For an official complaint use reclamar / poner una reclamación. Noun: queja.",
      examples: ["Se quejó del ruido a los vecinos."],
      collocations: ["quejarse de algo", "quejarse por todo"],
    },
  },
  {
    word: "recurrir", definition: "to resort to, to turn to; to appeal", category: "Law",
    example: "Tuvo que recurrir a un préstamo para pagar la matrícula.",
    synonyms: ["acudir", "apelar"],
    usage: {
      grammar: "+ a",
      note: "'recurrir a' = to resort to / turn to (help, a loan, violence); legally 'recurrir una sentencia' = to appeal a ruling.",
      examples: ["Recurrieron la multa."],
      collocations: ["recurrir a alguien", "recurrir una multa"],
    },
  },
  {
    word: "reclamar", definition: "to claim, to demand; to complain formally", category: "Law",
    example: "Puedes reclamar el dinero si el vuelo se retrasa.",
    synonyms: ["exigir", "pedir"],
    usage: {
      note: "To demand/claim what you're owed (a refund, rights) or lodge a formal complaint. Noun: reclamación ('hoja de reclamaciones').",
      examples: ["Reclamaron una subida salarial."],
      collocations: ["reclamar un reembolso", "poner una reclamación"],
    },
  },
  {
    word: "reconocer", definition: "to recognize; to admit", category: "Daily Life",
    example: "Hay que reconocer que tenía razón.",
    synonyms: ["admitir", "identificar"],
    usage: {
      grammar: "irregular: reconozco",
      note: "To recognize (a face) and — very commonly — to admit ('reconozco que me equivoqué'). Also to acknowledge (merit).",
      examples: ["No te reconocí con barba."],
      collocations: ["reconocer un error", "reconocer el mérito"],
    },
  },
  {
    word: "rechazar", definition: "to reject, to turn down", category: "Business",
    example: "Decidió rechazar la oferta de trabajo.",
    synonyms: ["denegar", "descartar"],
    usage: {
      note: "To reject/turn down (an offer, proposal, invitation, payment). Noun: rechazo. denegar = to deny officially (a visa, a request).",
      examples: ["El banco rechazó la tarjeta."],
      collocations: ["rechazar una oferta", "rechazar una propuesta"],
    },
  },
  {
    word: "relacionarse", definition: "to socialize, to interact; to be related", category: "Society",
    example: "Le cuesta relacionarse con gente nueva.",
    synonyms: ["tratar", "socializar"],
    usage: {
      grammar: "reflexive, + con",
      note: "To mix/interact with people; also 'to be linked to' ('se relaciona con el estrés'). relacionar = to connect two things.",
      examples: ["El insomnio se relaciona con la ansiedad."],
      collocations: ["relacionarse con los demás"],
    },
  },
  {
    word: "renunciar", definition: "to give up, to resign, to waive", category: "Business",
    example: "Prefirió renunciar a su puesto antes que mentir.",
    synonyms: ["dimitir", "abandonar"],
    usage: {
      grammar: "+ a",
      note: "'renunciar a' = to give up / renounce (a job, a right, a plan). dimitir = to resign specifically from a post (politics).",
      examples: ["Renunció a la herencia."],
      collocations: ["renunciar a un puesto", "renunciar a un derecho"],
    },
  },
  {
    word: "resolver", definition: "to solve, to resolve", category: "Daily Life",
    example: "Necesitamos resolver este problema cuanto antes.",
    synonyms: ["solucionar", "arreglar"],
    usage: {
      grammar: "o→ue; participle: resuelto",
      note: "To solve/resolve (problems, doubts, conflicts); solucionar is near-identical. Participle is irregular: resuelto.",
      examples: ["Ya está todo resuelto."],
      collocations: ["resolver un problema", "resolver una duda"],
    },
  },
  {
    word: "sospechar", definition: "to suspect", category: "Law",
    example: "Empezó a sospechar que algo no iba bien.",
    synonyms: ["desconfiar", "intuir"],
    usage: {
      note: "'sospechar que' = to suspect that; 'sospechar de alguien' = to suspect someone. Noun: sospecha; person: sospechoso.",
      examples: ["La policía sospecha del vecino."],
      collocations: ["sospechar de alguien", "sospechar algo"],
    },
  },
  {
    word: "tener en cuenta", definition: "to take into account, to bear in mind", category: "Daily Life",
    example: "Hay que tener en cuenta el coste del transporte.",
    synonyms: ["considerar"],
    usage: {
      note: "To bear in mind / take into account; 'teniendo en cuenta que...' = considering that... Extremely common in speech and writing.",
      examples: ["Ten en cuenta que cierran a las ocho."],
      collocations: ["tener en cuenta que", "teniendo en cuenta"],
    },
  },
  {
    word: "tratarse de", definition: "to be about, to be a matter of", category: "Academic",
    example: "En este caso parece tratarse de un simple error.",
    synonyms: ["ser cuestión de"],
    usage: {
      grammar: "impersonal: se trata de",
      note: "Impersonal: 'se trata de...' = it's about / it's a question of. Never has a personal subject — not 'el libro se trata de' (use 'el libro trata de').",
      examples: ["No se trata de dinero, se trata de respeto."],
      collocations: ["se trata de", "si se trata de"],
    },
  },
  {
    word: "valer la pena", definition: "to be worth it", category: "Daily Life",
    example: "Este esfuerzo va a valer la pena.",
    synonyms: ["merecer la pena", "compensar"],
    usage: {
      note: "To be worth it: 'vale la pena + inf.' = it's worth doing. In Spain 'merece la pena' is equally common.",
      examples: ["No vale la pena discutir."],
      collocations: ["vale la pena", "no vale la pena"],
    },
  },
  {
    word: "animar", definition: "to encourage, to cheer up", category: "Emotions",
    example: "Sus amigos intentaron animar al equipo antes del partido.",
    synonyms: ["alentar", "motivar"],
    usage: {
      note: "To cheer up or encourage ('animar a alguien a + inf.'); 'animarse' = to cheer up / decide to join in ('¿te animas?').",
      examples: ["¿Te animas a venir esta noche?"],
      collocations: ["animar a alguien a", "¡anímate!"],
    },
  },
  {
    word: "comprometerse", definition: "to commit oneself; to get engaged", category: "Society",
    example: "No quiere comprometerse a nada todavía.",
    synonyms: ["obligarse", "prometer"],
    usage: {
      grammar: "reflexive, + a / con",
      note: "'comprometerse a + inf.' = to commit to doing; 'comprometerse con alguien' = to get engaged. Adj. comprometido = committed/engaged.",
      examples: ["Se comprometieron en verano."],
      collocations: ["comprometerse a hacer algo", "comprometerse con una causa"],
    },
  },
  {
    word: "convencer", definition: "to convince, to persuade", category: "Society",
    example: "Me resulta difícil convencer a mi padre.",
    synonyms: ["persuadir"],
    usage: {
      grammar: "irregular: convenzo",
      note: "To convince; 'no me convence' = I'm not sold on it (of an idea, a dress). persuadir is more formal.",
      examples: ["Ese plan no me convence."],
      collocations: ["convencer a alguien de", "no acabar de convencer"],
    },
  },
  {
    word: "disculparse", definition: "to apologize", category: "Emotions",
    example: "Debería disculparse por lo que dijo.",
    synonyms: ["pedir perdón", "excusarse"],
    usage: {
      grammar: "reflexive, + por",
      note: "'disculparse por algo' = to apologize for it; 'disculpe' = excuse me (polite). pedir perdón is warmer/more personal.",
      examples: ["Se disculpó por el retraso."],
      collocations: ["disculparse por algo", "disculpe las molestias"],
    },
  },
  {
    word: "enfrentarse", definition: "to face, to confront", category: "Society",
    example: "Tendrá que enfrentarse a un rival muy duro.",
    synonyms: ["afrontar", "encarar"],
    usage: {
      grammar: "reflexive, + a",
      note: "'enfrentarse a' = to face/confront (a rival, a problem, a fine). afrontar is transitive and more about tackling a situation.",
      examples: ["Se enfrenta a una multa de 600 euros."],
      collocations: ["enfrentarse a un problema", "enfrentarse a alguien"],
    },
  },
  {
    word: "insistir", definition: "to insist", category: "Daily Life",
    example: "No hace falta insistir, ya lo he entendido.",
    synonyms: ["empeñarse", "porfiar"],
    usage: {
      grammar: "+ en",
      note: "'insistir en + noun/inf.' (NOT 'insistir que' in careful Spanish): 'insistió en pagar'. empeñarse = to be stubbornly set on.",
      examples: ["Insistió en pagar la cuenta."],
      collocations: ["insistir en algo"],
    },
  },
  {
    word: "mantener", definition: "to maintain, to keep; to support financially", category: "Daily Life",
    example: "Es importante mantener la calma.",
    synonyms: ["conservar", "sostener"],
    usage: {
      grammar: "irregular like tener: mantengo",
      note: "To keep (calm, contact, a position), to maintain (a machine) and to support financially ('mantener a una familia').",
      examples: ["Mantiene a toda su familia con un sueldo."],
      collocations: ["mantener la calma", "mantener el contacto"],
    },
  },
  {
    word: "adaptarse", definition: "to adapt, to adjust", category: "Society",
    example: "Los niños suelen adaptarse rápido a los cambios.",
    synonyms: ["acostumbrarse", "ajustarse"],
    usage: {
      grammar: "reflexive, + a",
      note: "'adaptarse a' = to adapt to (a place, change); 'adaptar' = to adapt something (a text, a film version). Noun: adaptación.",
      examples: ["Se adaptó enseguida al nuevo trabajo."],
      collocations: ["adaptarse a los cambios", "adaptarse al entorno"],
    },
  },
  {
    word: "acordarse", definition: "to remember", category: "Daily Life",
    example: "No consigo acordarme de su nombre.",
    synonyms: ["recordar"],
    usage: {
      grammar: "o→ue; reflexive, + de",
      note: "'acordarse de' = to remember (more colloquial than recordar, which takes a direct object: 'recuerdo su nombre').",
      examples: ["¿Te acuerdas de aquel verano?"],
      collocations: ["acordarse de algo", "si mal no me acuerdo"],
    },
  },
  {
    word: "agobiarse", definition: "to get overwhelmed, to feel stressed", category: "Emotions",
    example: "Intenta no agobiarse con tantos exámenes.",
    synonyms: ["estresarse", "angustiarse"],
    usage: {
      grammar: "reflexive",
      note: "Spain-colloquial staple: to feel overwhelmed/suffocated by pressure, crowds or heat. Adj. agobiado; noun agobio ('¡qué agobio!').",
      examples: ["No te agobies, hay tiempo."],
      collocations: ["agobiarse con algo", "¡qué agobio!"],
    },
  },
  {
    word: "desahogarse", definition: "to vent, to let off steam", category: "Emotions",
    example: "A veces solo necesitas desahogarse con un amigo.",
    synonyms: ["liberarse", "explayarse"],
    usage: {
      grammar: "reflexive",
      note: "To unburden oneself / vent emotions, often by talking or crying. Noun desahogo; 'vivir con desahogo' = to live comfortably (financially).",
      examples: ["Lloró hasta desahogarse."],
      collocations: ["desahogarse con alguien"],
    },
  },
  {
    word: "atender", definition: "to serve, to attend to, to pay attention", category: "Business",
    example: "El médico no puede atender a más pacientes hoy.",
    synonyms: ["ocuparse", "servir"],
    usage: {
      grammar: "e→ie: atiendo",
      note: "To serve/attend to (customers, patients, calls) or pay attention in class. NOT 'to attend an event' — that's asistir a.",
      examples: ["¿Le atienden ya?"],
      collocations: ["atender al cliente", "atender una llamada"],
    },
  },
  {
    word: "cobrar", definition: "to charge; to get paid", category: "Finance",
    example: "¿Cuánto te van a cobrar por la reparación?",
    synonyms: ["percibir", "recaudar"],
    usage: {
      note: "From the seller's side: to charge ('me cobraron 20 €'); from the worker's: to get paid ('cobro a final de mes'). '¿Me cobra?' = can I pay?",
      examples: ["Cobro el día uno de cada mes."],
      collocations: ["cobrar el sueldo", "cobrar de más"],
    },
  },
  {
    word: "contratar", definition: "to hire; to take out (a service)", category: "Business",
    example: "La tienda quiere contratar a dos dependientes.",
    synonyms: ["emplear", "fichar"],
    usage: {
      note: "To hire staff or contract a service ('contratar un seguro / la fibra'). Noun: contrato; contratación = hiring.",
      examples: ["Contratamos un seguro de viaje."],
      collocations: ["contratar a alguien", "contratar un seguro"],
    },
  },
  {
    word: "solicitar", definition: "to apply for, to request", category: "Business",
    example: "Puedes solicitar la beca hasta el viernes.",
    synonyms: ["pedir", "requerir"],
    usage: {
      note: "Formal 'to request/apply for' (a job, visa, grant, appointment). Noun: solicitud (application form). In speech, pedir.",
      examples: ["Solicitó un aplazamiento del pago."],
      collocations: ["solicitar un empleo", "solicitar información"],
    },
  },
  {
    word: "tramitar", definition: "to process, to handle (paperwork)", category: "Business",
    example: "Tardaron un mes en tramitar mi permiso de residencia.",
    synonyms: ["gestionar", "diligenciar"],
    usage: {
      note: "To process or go through the official steps for a document (visa, licence, claim). Noun: trámite. Everyday bureaucratic verb in Spain.",
      examples: ["Ya hemos tramitado la solicitud."],
      collocations: ["tramitar un permiso", "tramitar una baja"],
    },
  },
  {
    word: "dejar de", definition: "to stop (doing), to quit", category: "Daily Life",
    example: "Quiere dejar de fumar este año.",
    synonyms: ["abandonar", "cesar de"],
    usage: {
      grammar: "+ infinitive",
      note: "'dejar de + inf.' = to stop doing; 'no dejar de' = to keep on / not fail to ('no dejes de visitarlo').",
      examples: ["Por fin ha dejado de llover."],
      collocations: ["dejar de fumar", "no dejar de"],
    },
  },
  {
    word: "hacerse cargo", definition: "to take charge of, to take responsibility for", category: "Business",
    example: "¿Quién va a hacerse cargo del perro en verano?",
    synonyms: ["encargarse", "responsabilizarse"],
    usage: {
      grammar: "+ de",
      note: "'hacerse cargo de' = to take on responsibility for (a task, costs, a person); 'me hago cargo' also = I understand (your situation).",
      examples: ["La empresa se hace cargo de los gastos."],
      collocations: ["hacerse cargo de los gastos", "me hago cargo"],
    },
  },
  {
    word: "trámite", definition: "procedure, formality, paperwork step", category: "Business",
    example: "Solo falta un trámite para firmar el contrato.",
    synonyms: ["gestión", "diligencia"],
    usage: {
      grammar: "m.",
      note: "One bureaucratic step; plural 'los trámites' = the paperwork. 'de trámite' = routine/formality. Verb: tramitar.",
      collocations: ["hacer un trámite", "trámites burocráticos"],
    },
  },
  {
    word: "malentendido", definition: "misunderstanding", category: "Society",
    example: "Todo fue un malentendido sin importancia.",
    synonyms: ["confusión", "equívoco"],
    usage: {
      grammar: "m.",
      note: "A misunderstanding between people; 'aclarar un malentendido' = clear it up. equívoco is more formal.",
      collocations: ["aclarar un malentendido", "un simple malentendido"],
    },
  },
  {
    word: "queja", definition: "complaint", category: "Society",
    example: "Hemos recibido una queja de los vecinos.",
    synonyms: ["reclamación", "protesta"],
    usage: {
      grammar: "f.",
      note: "A complaint (informal or formal); reclamación is the official written one. Verb: quejarse.",
      collocations: ["presentar una queja", "motivo de queja"],
    },
  },
  {
    word: "propuesta", definition: "proposal, suggestion", category: "Business",
    example: "La propuesta fue aprobada por unanimidad.",
    synonyms: ["proposición", "oferta"],
    usage: {
      grammar: "f.",
      note: "A proposal/suggestion (business, political, romantic); from proponer. proposición is more formal/legal.",
      collocations: ["hacer una propuesta", "rechazar una propuesta"],
    },
  },
  {
    word: "aumento", definition: "increase, rise", category: "Finance",
    example: "Pidió un aumento de sueldo a su jefa.",
    synonyms: ["subida", "incremento"],
    usage: {
      grammar: "m.",
      note: "A rise/increase (in salary, prices, temperature); subida is the everyday equivalent, incremento the technical one.",
      collocations: ["aumento de sueldo", "en aumento"],
    },
  },
  {
    word: "nómina", definition: "payslip; payroll", category: "Finance",
    example: "Necesito mi última nómina para alquilar el piso.",
    synonyms: ["salario", "sueldo"],
    usage: {
      grammar: "f.",
      note: "The payslip (or the salary itself), and 'estar en nómina' = to be on the payroll. Landlords and banks ask for 'las tres últimas nóminas'.",
      collocations: ["cobrar la nómina", "estar en nómina"],
    },
  },
  {
    word: "jubilación", definition: "retirement; pension", category: "Finance",
    example: "Está ahorrando para la jubilación.",
    synonyms: ["retiro", "pensión"],
    usage: {
      grammar: "f.",
      note: "Retirement and also the pension itself. Verb jubilarse; person jubilado. 'jubilación anticipada' = early retirement.",
      collocations: ["jubilación anticipada", "plan de jubilación"],
    },
  },
  {
    word: "alquiler", definition: "rent; renting", category: "Finance",
    example: "El alquiler sube cada año en esta ciudad.",
    synonyms: ["arrendamiento", "renta"],
    usage: {
      grammar: "m.",
      note: "Both the act of renting and the monthly rent; 'de alquiler' = for rent/rented ('coche de alquiler'). Verb: alquilar.",
      collocations: ["pagar el alquiler", "piso de alquiler"],
    },
  },
  {
    word: "hipoteca", definition: "mortgage", category: "Finance",
    example: "Pidieron una hipoteca a treinta años.",
    synonyms: ["préstamo hipotecario"],
    usage: {
      grammar: "f.",
      note: "A mortgage; figuratively a long-term burden. Verb hipotecar (also = to compromise the future).",
      collocations: ["pagar la hipoteca", "pedir una hipoteca"],
    },
  },
  {
    word: "préstamo", definition: "loan", category: "Finance",
    example: "El banco le concedió un préstamo personal.",
    synonyms: ["crédito"],
    usage: {
      grammar: "m.",
      note: "A loan (of money or an object); 'pedir un préstamo' = take out a loan. crédito is a credit line. Verb: prestar.",
      collocations: ["pedir un préstamo", "conceder un préstamo"],
    },
  },
  {
    word: "beca", definition: "scholarship, grant; paid internship", category: "Education",
    example: "Consiguió una beca para estudiar en Italia.",
    synonyms: ["ayuda", "subvención"],
    usage: {
      grammar: "f.",
      note: "A study grant/scholarship; in Spain also a (low-paid) internship — a becario is an intern.",
      collocations: ["solicitar una beca", "beca Erasmus"],
    },
  },
  {
    word: "carrera", definition: "university degree; career; race", category: "Education",
    example: "Terminó la carrera de Derecho el año pasado.",
    synonyms: ["licenciatura", "trayectoria"],
    usage: {
      grammar: "f.",
      note: "Three senses: a degree course ('estudiar una carrera'), a professional career, and a race. Context decides.",
      collocations: ["hacer la carrera", "carrera profesional"],
    },
  },
  {
    word: "plantilla", definition: "staff, workforce; template; insole", category: "Business",
    example: "La plantilla está formada por cuarenta personas.",
    synonyms: ["personal", "equipo"],
    usage: {
      grammar: "f.",
      note: "In Spain: the workforce/staff and a sports squad; also a document template and a shoe insole.",
      collocations: ["reducir la plantilla", "estar en plantilla"],
    },
  },
  {
    word: "ascenso", definition: "promotion; ascent", category: "Business",
    example: "Después de cinco años le dieron un ascenso.",
    synonyms: ["promoción", "subida"],
    usage: {
      grammar: "m.",
      note: "A promotion at work, a team's promotion to a higher league, or a climb. Verb: ascender. Opposite: descenso.",
      collocations: ["conseguir un ascenso", "ascenso a primera"],
    },
  },
  {
    word: "jornada", definition: "working day; day (of an event)", category: "Business",
    example: "Trabaja a jornada completa desde enero.",
    synonyms: ["día", "turno"],
    usage: {
      grammar: "f.",
      note: "The working day/hours ('jornada completa / media jornada' = full/part time) and one day of a conference or league round.",
      collocations: ["jornada completa", "media jornada", "jornada laboral"],
    },
  },
  {
    word: "desempleo", definition: "unemployment", category: "Society",
    example: "El desempleo juvenil sigue siendo muy alto.",
    synonyms: ["paro"],
    usage: {
      grammar: "m.",
      note: "Unemployment (formal/statistical); in everyday Spain 'el paro' ('estar en paro' = to be unemployed).",
      collocations: ["tasa de desempleo", "prestación por desempleo"],
    },
  },
  {
    word: "ambiente", definition: "atmosphere, mood; environment", category: "Society",
    example: "En la oficina hay muy buen ambiente.",
    synonyms: ["clima", "atmósfera"],
    usage: {
      grammar: "m.",
      note: "The feel of a place or group ('buen ambiente' = good vibe); 'medio ambiente' = the natural environment.",
      collocations: ["buen ambiente", "ambiente de trabajo"],
    },
  },
  {
    word: "entorno", definition: "surroundings, environment, setting", category: "Society",
    example: "Creció en un entorno rural muy tranquilo.",
    synonyms: ["medio", "contexto"],
    usage: {
      grammar: "m.",
      note: "The surroundings/context someone lives in (social, family, work, digital); 'en el entorno de' = around (a figure).",
      collocations: ["entorno familiar", "entorno laboral"],
    },
  },
  {
    word: "recuerdo", definition: "memory; souvenir", category: "Emotions",
    example: "Guardo un recuerdo precioso de aquel viaje.",
    synonyms: ["memoria", "souvenir"],
    usage: {
      grammar: "m.",
      note: "A specific memory (memoria = the faculty of memory) and a souvenir; 'recuerdos a tu madre' = say hi to your mother.",
      collocations: ["buenos recuerdos", "dar recuerdos a"],
    },
  },
  {
    word: "rato", definition: "a while, a short time", category: "Daily Life",
    example: "Espérame un rato, ahora vuelvo.",
    synonyms: ["momento", "tiempo"],
    usage: {
      grammar: "m.",
      note: "An indefinite stretch of time: 'un rato' = a while; 'a ratos' = at times; 'ratos libres' = free time; 'pasar un buen rato' = have a good time.",
      collocations: ["un buen rato", "a ratos", "ratos libres"],
    },
  },
  {
    word: "lío", definition: "mess, trouble, muddle", category: "Daily Life",
    example: "Se ha armado un lío enorme con las reservas.",
    synonyms: ["follón", "desorden", "embrollo"],
    usage: {
      grammar: "m.",
      note: "Colloquial: a mess/confusion or trouble ('meterse en un lío'); also an affair. 'hacerse un lío' = to get mixed up.",
      collocations: ["meterse en un lío", "hacerse un lío"],
    },
  },
  {
    word: "hecho", definition: "fact; event", category: "Academic",
    example: "El hecho de que no llame me preocupa.",
    synonyms: ["dato", "suceso"],
    usage: {
      grammar: "m.",
      note: "A fact/event; 'el hecho de que' + subjunctive = the fact that. Also the participle of hacer. 'de hecho' = in fact.",
      collocations: ["el hecho de que", "los hechos"],
    },
  },
  {
    word: "rasgo", definition: "trait, feature", category: "Society",
    example: "La paciencia es su rasgo más admirable.",
    synonyms: ["característica", "facción"],
    usage: {
      grammar: "m.",
      note: "A feature/trait (of personality, a face, a style). 'a grandes rasgos' = broadly speaking.",
      collocations: ["rasgo de carácter", "rasgos físicos"],
    },
  },
  {
    word: "apoyo", definition: "support, backing", category: "Society",
    example: "Agradezco mucho tu apoyo en estos meses.",
    synonyms: ["respaldo", "ayuda"],
    usage: {
      grammar: "m.",
      note: "Emotional, political or practical support; 'en apoyo de' = in support of. Verb: apoyar.",
      collocations: ["dar apoyo", "contar con el apoyo de"],
    },
  },
  {
    word: "confianza", definition: "trust, confidence", category: "Emotions",
    example: "Tengo plena confianza en mi equipo.",
    synonyms: ["fe", "seguridad"],
    usage: {
      grammar: "f.",
      note: "Trust in others and self-confidence ('confianza en uno mismo'); 'de confianza' = trustworthy; 'tener confianza con' = be close to.",
      collocations: ["confianza en sí mismo", "persona de confianza"],
    },
  },
  {
    word: "culpa", definition: "fault, blame; guilt", category: "Emotions",
    example: "No fue culpa tuya, no te preocupes.",
    synonyms: ["responsabilidad", "culpabilidad"],
    usage: {
      grammar: "f.",
      note: "'tener la culpa' = to be to blame; 'echar la culpa a' = to blame someone; 'por culpa de' = because of (negative).",
      collocations: ["tener la culpa", "echar la culpa", "por culpa de"],
    },
  },
  {
    word: "imprevisto", definition: "unexpected event, hitch", category: "Daily Life",
    example: "Surgió un imprevisto y no pude venir.",
    synonyms: ["contratiempo", "percance"],
    usage: {
      grammar: "m. (also adj.)",
      note: "Something unforeseen that disrupts plans — the standard excuse: 'me ha surgido un imprevisto'. As adj.: unforeseen.",
      collocations: ["surgir un imprevisto", "gastos imprevistos"],
    },
  },
  {
    word: "requisito", definition: "requirement, prerequisite", category: "Business",
    example: "Hablar inglés es un requisito para el puesto.",
    synonyms: ["condición", "exigencia"],
    usage: {
      grammar: "m.",
      note: "A formal requirement (for a job, visa, course); 'cumplir los requisitos' = to meet the requirements.",
      collocations: ["cumplir los requisitos", "requisito previo"],
    },
  },
  {
    word: "inconveniente", definition: "drawback, problem, objection", category: "Daily Life",
    example: "El único inconveniente es que está lejos.",
    synonyms: ["desventaja", "pega"],
    usage: {
      grammar: "m. (also adj.)",
      note: "A drawback; 'no tengo inconveniente en...' = I don't mind... Polite and very common in requests.",
      collocations: ["no hay inconveniente", "tener inconveniente en"],
    },
  },
  {
    word: "sede", definition: "headquarters, seat, venue", category: "Business",
    example: "La sede de la empresa está en Madrid.",
    synonyms: ["central", "oficina principal"],
    usage: {
      grammar: "f.",
      note: "Headquarters of an organisation, seat of government, or host venue ('sede de los Juegos'). 'sede social' = registered office.",
      collocations: ["sede central", "sede social"],
    },
  },
  {
    word: "reto", definition: "challenge", category: "Business",
    example: "Aprender chino fue un gran reto para mí.",
    synonyms: ["desafío"],
    usage: {
      grammar: "m.",
      note: "A challenge to rise to; slightly more everyday than desafío. 'plantear un reto' = to pose a challenge. Verb: retar (to dare).",
      collocations: ["un gran reto", "afrontar un reto"],
    },
  },
  {
    word: "meta", definition: "goal, aim; finish line", category: "Daily Life",
    example: "Su meta es correr una maratón este año.",
    synonyms: ["objetivo", "fin"],
    usage: {
      grammar: "f.",
      note: "A personal goal/aim and the finish line of a race; objetivo is more neutral/business-like.",
      collocations: ["alcanzar una meta", "fijarse una meta"],
    },
  },
  {
    word: "obstáculo", definition: "obstacle", category: "Daily Life",
    example: "La burocracia es el mayor obstáculo.",
    synonyms: ["impedimento", "barrera"],
    usage: {
      grammar: "m.",
      note: "A physical or figurative obstacle; 'poner obstáculos' = to put obstacles in the way.",
      collocations: ["superar un obstáculo", "poner obstáculos"],
    },
  },
  {
    word: "vivienda", definition: "housing, dwelling", category: "Society",
    example: "El precio de la vivienda no para de subir.",
    synonyms: ["casa", "hogar"],
    usage: {
      grammar: "f.",
      note: "Formal/collective word for housing or a home (news, contracts); casa/piso in everyday speech. 'vivienda protegida' = social housing.",
      collocations: ["acceso a la vivienda", "vivienda habitual"],
    },
  },
  {
    word: "inquilino", definition: "tenant", category: "Law",
    example: "El inquilino debe avisar con un mes de antelación.",
    synonyms: ["arrendatario"],
    usage: {
      note: "A tenant/renter; the landlord is el casero (colloq.) or el propietario/arrendador. Feminine: inquilina.",
      collocations: ["derechos del inquilino"],
    },
  },
  {
    word: "trayecto", definition: "journey, route, trip", category: "Travel",
    example: "El trayecto en tren dura dos horas.",
    synonyms: ["recorrido", "viaje"],
    usage: {
      grammar: "m.",
      note: "The stretch travelled between two points (a commute, a bus route); viaje is the whole trip.",
      collocations: ["durante el trayecto", "trayecto de ida"],
    },
  },
  {
    word: "atasco", definition: "traffic jam; blockage", category: "Travel",
    example: "Llegué tarde por un atasco en la autopista.",
    synonyms: ["embotellamiento", "tráfico"],
    usage: {
      grammar: "m.",
      note: "A traffic jam (Spain); also a blockage in a pipe. Verb: atascarse (to get stuck/blocked).",
      collocations: ["quedarse en un atasco", "hora punta"],
    },
  },
  {
    word: "prejuicio", definition: "prejudice", category: "Society",
    example: "Hay que luchar contra cualquier prejuicio racial.",
    synonyms: ["estereotipo", "parcialidad"],
    usage: {
      grammar: "m.",
      note: "A preconceived (usually negative) judgement. False friend alert: perjuicio = harm/damage.",
      collocations: ["tener prejuicios", "sin prejuicios"],
    },
  },
  {
    word: "agotado", definition: "exhausted; sold out", category: "Health",
    example: "Llegué a casa completamente agotado.",
    synonyms: ["exhausto", "rendido"],
    usage: {
      note: "Of people: worn out; of products/tickets: sold out ('entradas agotadas'). From agotar (to use up).",
      collocations: ["estar agotado", "entradas agotadas"],
    },
  },
  {
    word: "harto", definition: "fed up, sick of", category: "Emotions",
    example: "Estoy harto de tanto ruido.",
    synonyms: ["cansado", "hastiado"],
    usage: {
      grammar: "+ de",
      note: "'estar harto de' = to be fed up with; 'hartarse de' = to get fed up / gorge on. Strong and very common in speech.",
      collocations: ["estar harto de", "hasta el moño (colloq.)"],
    },
  },
  {
    word: "dispuesto", definition: "willing, ready; arranged", category: "Emotions",
    example: "Está dispuesto a ayudar en lo que haga falta.",
    synonyms: ["preparado", "decidido"],
    usage: {
      grammar: "+ a",
      note: "'estar dispuesto a + inf.' = to be willing to; also 'arranged/laid out' (participle of disponer).",
      collocations: ["estar dispuesto a", "poco dispuesto"],
    },
  },
  {
    word: "capaz", definition: "capable, able", category: "Business",
    example: "Es capaz de hablar cinco idiomas.",
    synonyms: ["hábil", "competente"],
    usage: {
      grammar: "plural: capaces",
      note: "'ser capaz de + inf.' = to be able to; '¡es capaz de...!' can mean 'he's quite capable of (something bad)'. Colloq. 'capaz que...' (LatAm) = maybe.",
      collocations: ["ser capaz de"],
    },
  },
  {
    word: "eficaz", definition: "effective", category: "Business",
    example: "Es un remedio muy eficaz contra el dolor.",
    synonyms: ["efectivo", "útil"],
    usage: {
      grammar: "plural: eficaces",
      note: "Produces the intended effect; eficiente = achieves it without wasting resources. A medicine is eficaz, a worker can be both.",
      collocations: ["medida eficaz", "tratamiento eficaz"],
    },
  },
  {
    word: "grave", definition: "serious, grave", category: "Health",
    example: "Fue un accidente bastante grave.",
    synonyms: ["serio", "importante"],
    usage: {
      note: "Serious (an illness, error, situation); 'estar grave' = to be seriously ill. Also 'low' of a voice/sound.",
      collocations: ["herido grave", "error grave"],
    },
  },
  {
    word: "actual", definition: "current, present-day", category: "Society",
    example: "La situación actual es muy distinta.",
    synonyms: ["presente", "vigente"],
    usage: {
      note: "False friend: means current/present, NOT 'actual'. 'actually' = en realidad; 'actualmente' = currently.",
      collocations: ["en la actualidad", "situación actual"],
    },
  },
  {
    word: "sensible", definition: "sensitive", category: "Emotions",
    example: "Es una persona muy sensible a las críticas.",
    synonyms: ["susceptible", "delicado"],
    usage: {
      note: "False friend: means sensitive, NOT 'sensible' (= sensato). 'piel sensible' = sensitive skin.",
      collocations: ["sensible a", "piel sensible"],
    },
  },
  {
    word: "molesto", definition: "annoyed; annoying, bothersome", category: "Emotions",
    example: "Estaba molesto porque nadie le avisó.",
    synonyms: ["enfadado", "incómodo"],
    usage: {
      note: "With estar: annoyed/upset; with ser: annoying or uncomfortable ('un ruido molesto'). Milder than enfadado. Verb: molestar.",
      collocations: ["estar molesto con", "un ruido molesto"],
    },
  },
  {
    word: "decepcionado", definition: "disappointed", category: "Emotions",
    example: "Me siento decepcionado con el resultado.",
    synonyms: ["desilusionado", "defraudado"],
    usage: {
      note: "Disappointed (false-friend trap: NOT 'deceived' = engañado). Verb decepcionar; noun decepción.",
      collocations: ["sentirse decepcionado", "decepcionado con"],
    },
  },
  {
    word: "exigente", definition: "demanding", category: "Business",
    example: "Tiene un jefe muy exigente.",
    synonyms: ["estricto", "riguroso"],
    usage: {
      note: "Demanding (person, job, customer); positive or negative depending on context. From exigir.",
      collocations: ["un cliente exigente", "exigente consigo mismo"],
    },
  },
  {
    word: "comprensivo", definition: "understanding, sympathetic", category: "Emotions",
    example: "Mi profesora fue muy comprensiva conmigo.",
    synonyms: ["tolerante", "empático"],
    usage: {
      note: "Understanding/sympathetic towards others. False friend: NOT 'comprehensive' (= exhaustivo/completo).",
      collocations: ["ser comprensivo con"],
    },
  },
  {
    word: "coherente", definition: "consistent, coherent", category: "Academic",
    example: "Su discurso no es coherente con sus actos.",
    synonyms: ["consecuente", "lógico"],
    usage: {
      note: "Logically consistent, or acting in line with one's words ('ser coherente'). Opposite: incoherente.",
      collocations: ["coherente con", "una postura coherente"],
    },
  },
  {
    word: "ajeno", definition: "someone else's; unaware of, alien to", category: "Society",
    example: "No te metas en asuntos ajenos.",
    synonyms: ["extraño", "de otro"],
    usage: {
      note: "Belonging to others ('lo ajeno'); 'ajeno a' = unaware of / unconnected to ('ajeno al peligro'). 'vergüenza ajena' = second-hand embarrassment.",
      collocations: ["vergüenza ajena", "ajeno a"],
    },
  },
  {
    word: "llamativo", definition: "striking, eye-catching, flashy", category: "Arts",
    example: "Llevaba un vestido muy llamativo.",
    synonyms: ["vistoso", "chillón"],
    usage: {
      note: "Catches attention (colours, clothes, a headline, a fact); 'resulta llamativo que' = it's striking that.",
      collocations: ["colores llamativos", "resulta llamativo"],
    },
  },
  {
    word: "escaso", definition: "scarce, limited, meagre", category: "Environment",
    example: "El agua es un recurso escaso en la región.",
    synonyms: ["insuficiente", "poco"],
    usage: {
      note: "Scarce/limited; before a noun 'escasos recursos' = limited means; 'andar escaso de' = to be short of. Noun: escasez.",
      collocations: ["escasos recursos", "andar escaso de"],
    },
  },
  {
    word: "complejo", definition: "complex; (noun) complex, facility", category: "Academic",
    example: "Es un tema más complejo de lo que parece.",
    synonyms: ["complicado", "difícil"],
    usage: {
      note: "Adj.: complex/intricate. Noun: a hang-up ('tener complejo de...') or a facility ('complejo deportivo').",
      collocations: ["un tema complejo", "tener complejos"],
    },
  },
  {
    word: "evidente", definition: "obvious, evident", category: "Academic",
    example: "Era evidente que estaba nervioso.",
    synonyms: ["obvio", "claro"],
    usage: {
      note: "Obvious; 'es evidente que' + indicative. 'poner en evidencia' = to expose / show up someone.",
      collocations: ["es evidente que", "poner en evidencia"],
    },
  },
  {
    word: "razonable", definition: "reasonable", category: "Daily Life",
    example: "Me parece un precio razonable.",
    synonyms: ["sensato", "justo"],
    usage: {
      note: "Reasonable (price, request, person). From razón; sensato = sensible.",
      collocations: ["precio razonable", "plazo razonable"],
    },
  },
  {
    word: "disponible", definition: "available", category: "Business",
    example: "El producto ya está disponible en tiendas.",
    synonyms: ["libre", "accesible"],
    usage: {
      note: "Available (products, people, time). Noun: disponibilidad ('disponibilidad inmediata' in job ads).",
      collocations: ["estar disponible", "disponibilidad inmediata"],
    },
  },
  {
    word: "provisional", definition: "temporary, provisional", category: "Business",
    example: "Nos han dado una solución provisional.",
    synonyms: ["temporal", "transitorio"],
    usage: {
      note: "Temporary until something definitive arrives ('carné provisional', 'lista provisional'). Opposite: definitivo.",
      collocations: ["de forma provisional", "solución provisional"],
    },
  },
  {
    word: "eficiente", definition: "efficient", category: "Business",
    example: "Necesitamos un sistema más eficiente.",
    synonyms: ["productivo", "eficaz"],
    usage: {
      note: "Gets results without wasting time/resources; eficaz only means it works. Noun: eficiencia ('eficiencia energética').",
      collocations: ["eficiente energéticamente", "uso eficiente"],
    },
  },
  {
    word: "fiable", definition: "reliable, trustworthy", category: "Technology",
    example: "No es una fuente muy fiable.",
    synonyms: ["seguro", "confiable"],
    usage: {
      note: "Reliable (sources, machines, people); confiable is the LatAm-preferred equivalent. Noun: fiabilidad.",
      collocations: ["fuente fiable", "poco fiable"],
    },
  },
  {
    word: "sin embargo", definition: "however, nevertheless", category: "Academic",
    example: "Estudió mucho; sin embargo, suspendió.",
    synonyms: ["no obstante", "aun así"],
    usage: {
      note: "The standard 'however', usually set off by commas/semicolon. More formal than pero; no obstante is more formal still.",
      collocations: ["; sin embargo,"],
    },
  },
  {
    word: "además", definition: "besides, furthermore, also", category: "Academic",
    example: "Es barato y, además, está cerca.",
    synonyms: ["también", "asimismo"],
    usage: {
      note: "Adds a further point; 'además de + noun/inf.' = as well as / apart from ('además de caro, es feo').",
      collocations: ["además de", "y además"],
    },
  },
  {
    word: "en cambio", definition: "on the other hand, whereas", category: "Academic",
    example: "A él le encanta el mar; a mí, en cambio, me gusta la montaña.",
    synonyms: ["por el contrario", "mientras que"],
    usage: {
      note: "Contrasts two people/things; softer than sin embargo (no surprise implied). 'a cambio (de)' = in exchange (for) — different!",
      collocations: ["en cambio", "a cambio de"],
    },
  },
  {
    word: "de hecho", definition: "in fact, actually", category: "Academic",
    example: "No es caro; de hecho, es bastante barato.",
    synonyms: ["en realidad", "efectivamente"],
    usage: {
      note: "Reinforces or corrects with a fact — the natural translation of 'actually' in many contexts.",
      collocations: ["de hecho,"],
    },
  },
  {
    word: "a pesar de", definition: "despite, in spite of", category: "Academic",
    example: "Salimos a pesar de la lluvia.",
    synonyms: ["pese a", "aunque"],
    usage: {
      note: "'a pesar de + noun/inf.'; 'a pesar de que' + indicative (fact) or subjunctive (concession). pese a is more formal.",
      collocations: ["a pesar de todo", "a pesar de que"],
    },
  },
  {
    word: "por lo tanto", definition: "therefore, so", category: "Academic",
    example: "Ha llovido mucho; por lo tanto, el partido se cancela.",
    synonyms: ["por consiguiente", "así que"],
    usage: {
      note: "Introduces a logical consequence; more formal than así que, less than por consiguiente. Also 'por tanto'.",
      collocations: ["por lo tanto,"],
    },
  },
  {
    word: "aun así", definition: "even so, still", category: "Academic",
    example: "Estaba cansado y, aun así, siguió trabajando.",
    synonyms: ["sin embargo", "con todo"],
    usage: {
      note: "Even so / nonetheless, after mentioning an obstacle. 'aun' without accent = even; 'aún' with accent = still/yet.",
      collocations: ["y aun así"],
    },
  },
  {
    word: "en cuanto", definition: "as soon as; as for", category: "Daily Life",
    example: "Te llamo en cuanto llegue a casa.",
    synonyms: ["tan pronto como", "nada más"],
    usage: {
      grammar: "+ subjunctive (future)",
      note: "'en cuanto' + subjunctive = as soon as (future); 'en cuanto a' = as for / regarding ('en cuanto al precio...').",
      collocations: ["en cuanto pueda", "en cuanto a"],
    },
  },
  {
    word: "a menudo", definition: "often", category: "Daily Life",
    example: "Nos vemos a menudo los fines de semana.",
    synonyms: ["con frecuencia", "frecuentemente"],
    usage: {
      note: "Often — sounds natural and slightly more elegant than 'muchas veces'. Never 'a menuda'.",
      collocations: ["muy a menudo"],
    },
  },
  {
    word: "en realidad", definition: "actually, in reality", category: "Daily Life",
    example: "En realidad no me apetece salir.",
    synonyms: ["realmente", "de hecho"],
    usage: {
      note: "The go-to for 'actually' when correcting an impression ('actualmente' = currently — a classic false friend).",
      collocations: ["en realidad,"],
    },
  },
  {
    word: "incluso", definition: "even, including", category: "Daily Life",
    example: "Trabaja incluso los domingos.",
    synonyms: ["hasta", "aun"],
    usage: {
      note: "'even' for something surprising ('incluso él lo sabía'); 'ni siquiera' = not even. hasta is a colloquial equivalent.",
      collocations: ["incluso si", "e incluso"],
    },
  },
  {
    word: "a medida que", definition: "as (gradually), as … progressively", category: "Academic",
    example: "A medida que pasa el tiempo, todo mejora.",
    synonyms: ["conforme", "según"],
    usage: {
      note: "Two things progressing together: 'a medida que crece, ...'. Present/past = indicative; future = subjunctive. 'a medida' = custom-made.",
      collocations: ["a medida que avanza"],
    },
  },
  {
    word: "medir", definition: "to measure; to weigh (words)", category: "Science",
    example: "Hay que medir bien cada palabra en una entrevista.",
    synonyms: ["calcular", "evaluar"],
    usage: {
      grammar: "e→i: mido",
      note: "To measure (size, height: '¿cuánto mides?'); 'medir las palabras' = to choose words carefully; 'medirse con' = to take on (a rival).",
      examples: ["Mide casi dos metros."],
      collocations: ["medir las palabras", "medir el impacto"],
    },
  },
  {
    word: "probar", definition: "to try, to taste; to try on; to prove", category: "Daily Life",
    example: "¿Puedo probar el vino antes de pedirlo?",
    synonyms: ["intentar", "degustar"],
    usage: {
      grammar: "o→ue: pruebo",
      note: "To try/taste (food), test (a product); 'probarse' = to try on clothes; also to prove (a fact). 'probar a + inf.' = to try doing.",
      examples: ["Me probé tres pantalones."],
      collocations: ["probar suerte", "probarse ropa"],
    },
  },
  {
    word: "molestar", definition: "to bother, to disturb", category: "Daily Life",
    example: "Perdona, no quería molestar.",
    synonyms: ["fastidiar", "incomodar"],
    usage: {
      note: "To bother/annoy; works like gustar ('me molesta el humo'). 'No molestar' = Do not disturb; '¿le molesta si...?' = do you mind if...?",
      examples: ["¿Te molesta si abro la ventana?"],
      collocations: ["no molestar", "¿te molesta si...?"],
    },
  },
  {
    word: "echar", definition: "to throw; to throw out; to pour", category: "Daily Life",
    example: "Lo van a echar del bar si sigue gritando.",
    synonyms: ["tirar", "expulsar"],
    usage: {
      note: "Hugely polysemic: throw, kick out, pour, post ('echar una carta'), sack. 'echar una mano' = give a hand; 'echar de menos' = to miss.",
      examples: ["¿Me echas una mano con la mudanza?"],
      collocations: ["echar una mano", "echar un vistazo", "echar la culpa"],
    },
  },
  {
    word: "ponerse", definition: "to become (temporarily); to put on", category: "Emotions",
    example: "Suele ponerse nervioso antes de hablar en público.",
    synonyms: ["volverse", "quedarse"],
    usage: {
      grammar: "irregular: me pongo, me puse",
      note: "Sudden/temporary change of state: 'ponerse rojo / triste / enfermo'. Also to put on clothes and 'ponerse a + inf.' = to start doing.",
      examples: ["Se puso a llorar."],
      collocations: ["ponerse nervioso", "ponerse a + inf."],
    },
  },
  {
    word: "volverse", definition: "to become (lasting change); to turn around", category: "Society",
    example: "Con la fama puede volverse muy arrogante.",
    synonyms: ["convertirse", "hacerse"],
    usage: {
      grammar: "o→ue; reflexive",
      note: "A deeper, often involuntary change of character: 'volverse loco / egoísta'. ponerse = temporary; hacerse = through effort.",
      examples: ["Se ha vuelto muy desconfiado."],
      collocations: ["volverse loco"],
    },
  },
  {
    word: "quedarse", definition: "to stay; to end up; to keep", category: "Daily Life",
    example: "Esta noche prefiere quedarse en casa.",
    synonyms: ["permanecer"],
    usage: {
      grammar: "reflexive",
      note: "To stay; to end up in a state ('quedarse sin batería / dormido'); 'quedarse con' = to keep. Different from quedar (to meet up).",
      examples: ["Me quedé sin batería."],
      collocations: ["quedarse sin", "quedarse con algo", "quedarse dormido"],
    },
  },
  {
    word: "fracasar", definition: "to fail", category: "Business",
    example: "Nadie quiere fracasar en su primer negocio.",
    synonyms: ["frustrarse", "malograrse"],
    usage: {
      note: "To fail (a plan, project, person). Not for exams — that's suspender. Noun: fracaso.",
      examples: ["El proyecto fracasó por falta de fondos."],
      collocations: ["fracasar en el intento"],
    },
  },
  {
    word: "comportamiento", definition: "behaviour, conduct", category: "Society",
    example: "Su comportamiento en la reunión fue impecable.",
    synonyms: ["conducta", "actitud"],
    usage: {
      grammar: "m.",
      note: "Behaviour of people, animals or systems; conducta is more formal/moral. Verb: comportarse.",
      collocations: ["mal comportamiento", "comportamiento del mercado"],
    },
  },
];
