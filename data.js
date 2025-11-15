// =======================
// DATOS DE EJEMPLO
// =======================

// Pares biomagnéticos de ejemplo (puedes ampliarlos)
const BM_PAIRS = [
  {
    id: "higado-duodeno",
    name: "Hígado – Duodeno",
    systems: ["digestivo"],
    description:
      "Par de ejemplo asociado al sistema digestivo según el enfoque del biomagnetismo.",
    symptoms: ["malestar digestivo", "acidez", "pesadez estomacal"],
    diseases: ["Molestias digestivas (visión general)"],
    pathogens: ["Patógeno digestivo X"],
  },
  {
    id: "estomago-piloro",
    name: "Estómago – Píloro",
    systems: ["digestivo"],
    description:
      "Par de demostración vinculado al estómago. Se usa aquí solo con fines educativos.",
    symptoms: ["acidez", "reflujo", "sensación de ardor"],
    diseases: ["Incomodidad gástrica"],
    pathogens: ["Patógeno digestivo Y"],
  },
  {
    id: "suprarrenal-suprarrenal",
    name: "Suprarrenal – Suprarrenal",
    systems: ["endocrino", "estres"],
    description:
      "Par de ejemplo asociado a manejo de estrés y sistema endocrino.",
    symptoms: ["cansancio", "estrés", "agotamiento"],
    diseases: ["Estrés crónico (visión general)"],
    pathogens: ["Patógeno sistémico A"],
  },
  {
    id: "occipital-occipital",
    name: "Occipital – Occipital",
    systems: ["nervioso"],
    description:
      "Par de demostración asociado al sistema nervioso en sentido amplio.",
    symptoms: ["dolor de cabeza", "tensión"],
    diseases: ["Cefalea inespecífica"],
    pathogens: ["Patógeno neurológico B"],
  },
];

// Enfermedades de ejemplo
const BM_DISEASES = [
  {
    id: "molestias-digestivas",
    name: "Molestias digestivas (general)",
    description:
      "Sensación de incomodidad, pesadez o acidez estomacal después de comer. Descripción general y no diagnóstica.",
    systems: ["digestivo"],
    relatedPairs: ["higado-duodeno", "estomago-piloro"],
  },
  {
    id: "estres-general",
    name: "Estrés general",
    description:
      "Sensación sostenida de tensión física o mental. Requiere abordaje integral y, en casos intensos, apoyo profesional.",
    systems: ["estres", "endocrino"],
    relatedPairs: ["suprarrenal-suprarrenal"],
  },
];

// Síntomas de ejemplo
const BM_SYMPTOMS = [
  {
    id: "dolor-cabeza",
    name: "Dolor de cabeza",
    description: "Molestia o presión en la cabeza de causa inespecífica.",
    relatedPairs: ["occipital-occipital"],
    relatedDiseases: [],
  },
  {
    id: "acidez",
    name: "Acidez",
    description:
      "Sensación de ardor en el pecho o garganta, asociada a reflujo o irritación gástrica.",
    relatedPairs: ["estomago-piloro", "higado-duodeno"],
    relatedDiseases: ["molestias-digestivas"],
  },
];

// Sistemas del cuerpo para vista anatómica (texto simple)
const BM_SYSTEMS = [
  {
    id: "digestivo",
    name: "Sistema digestivo",
    description:
      "Incluye órganos como estómago, hígado, intestino delgado y grueso. Se relaciona con la digestión y absorción de nutrientes.",
    relatedPairs: ["higado-duodeno", "estomago-piloro"],
  },
  {
    id: "endocrino",
    name: "Sistema endocrino",
    description:
      "Red de glándulas que producen hormonas, incluyendo tiroides, suprarrenales, páncreas, ovarios y testículos.",
    relatedPairs: ["suprarrenal-suprarrenal"],
  },
  {
    id: "estres",
    name: "Estrés / regulación",
    description:
      "Conectado con la respuesta al estrés, equilibrio hormonal y descanso.",
    relatedPairs: ["suprarrenal-suprarrenal"],
  },
  {
    id: "nervioso",
    name: "Sistema nervioso",
    description:
      "Comprende cerebro, médula espinal y nervios periféricos. Se relaciona con el control y coordinación del cuerpo.",
    relatedPairs: ["occipital-occipital"],
  },
];

// Reglas de recomendaciones generales basadas en sistemas más repetidos
const BM_REC_RULES = [
  {
    id: "rec_digestivo",
    systemTag: "digestivo",
    minOccurrences: 3,
    timeWindowDays: 30,
    title: "Cuidados generales para tu digestión",
    tips: [
      "Comer con calma y masticar bien los alimentos.",
      "Evitar el exceso de frituras y productos ultraprocesados.",
      "Mantener una buena hidratación a lo largo del día.",
      "No acostarse inmediatamente después de comer.",
    ],
    medicalWarning:
      "Si presentas dolor intenso, vómitos persistentes, sangre en heces u otros síntomas preocupantes, acude a un profesional de la salud.",
  },
  {
    id: "rec_estres",
    systemTag: "estres",
    minOccurrences: 3,
    timeWindowDays: 30,
    title: "Cuidar tu sistema nervioso y el estrés",
    tips: [
      "Intentar mantener horarios regulares de sueño y descanso.",
      "Reducir el uso de pantallas, especialmente antes de dormir.",
      "Practicar respiraciones profundas o ejercicios de relajación diariamente.",
      "Incorporar actividad física suave varias veces por semana.",
    ],
    medicalWarning:
      "Si sientes ansiedad intensa, tristeza profunda o síntomas que interfieran con tu vida diaria, busca apoyo profesional.",
  },
  {
    id: "rec_endocrino",
    systemTag: "endocrino",
    minOccurrences: 3,
    timeWindowDays: 30,
    title: "Apoyos generales para tu equilibrio hormonal",
    tips: [
      "PriorizAR dormir suficientes horas con horarios relativamente fijos.",
      "Evitar automedicarse hormonas o suplementos sin supervisión profesional.",
      "Mantener una alimentación variada, con frutas, verduras y alimentos integrales.",
      "Realizar controles médicos periódicos si ya existe diagnóstico endocrino.",
    ],
    medicalWarning:
      "Ante cambios bruscos de peso, cansancio extremo u otros síntomas preocupantes, consulta con un profesional de la salud.",
  },
];

// Biblioteca / videos dummy
const BM_MEDIA = [
  {
    id: "video-intro",
    type: "video",
    title: "Introducción general al biomagnetismo (enfoque educativo)",
    url: "https://www.youtube.com/", // reemplaza por links reales
  },
  {
    id: "articulo-bases",
    type: "articulo",
    title: "Bases teóricas del uso de imanes en terapias alternativas",
    url: "#",
  },
];
