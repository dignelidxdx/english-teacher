export interface Service {
  readonly number: string
  readonly title: string
  readonly description: string
  readonly detail: string
  readonly icon: string
}

export interface LearningPrinciple {
  readonly title: string
  readonly description: string
}

export interface LearningGoal {
  readonly title: string
  readonly description: string
  readonly icon: string
}

export interface FrequentlyAskedQuestion {
  readonly question: string
  readonly answer: string
}

export const brand = {
  name: 'Inglés con Vero',
  eyebrow: 'CLASES ONLINE · A1—B2',
  headline: 'Tu próximo objetivo también puede hablar inglés.',
  introduction:
    'Clases y mentorías personalizadas para que avances con un propósito claro, practiques desde el primer día y ganes confianza a tu ritmo.',
}

export const learningPrinciples: readonly LearningPrinciple[] = [
  {
    title: 'Primero, hablamos',
    description: 'Empezamos conversando sobre lo que necesitas decir, sin esperar a saber todas las reglas.',
  },
  {
    title: 'Conversaciones a tu medida',
    description: 'Cada práctica se personaliza para acercarte al objetivo que quieres alcanzar.',
  },
  {
    title: 'Correcciones que suman',
    description: 'Recibes observaciones valiosas y enfocadas en tu crecimiento, paso a paso.',
  },
  {
    title: 'Construimos desde ahí',
    description: 'Sumamos vocabulario, phrasal verbs, tiempos verbales y gramática según lo que necesitas.',
  },
]

export const services: readonly Service[] = [
  {
    number: '01',
    title: 'Clases uno a uno',
    description: 'Un espacio personal para trabajar el inglés desde tu nivel y tus objetivos.',
    detail: 'A1—B2 · Online',
    icon: 'person',
  },
  {
    number: '02',
    title: 'Mentorías de inglés',
    description: 'Acompañamiento para darle dirección a tu aprendizaje y practicar con confianza.',
    detail: 'Personalizadas · Online',
    icon: '✳',
  },
  {
    number: '03',
    title: 'Entrevistas de trabajo',
    description: 'Preparación enfocada en presentar tu experiencia y expresarte en inglés.',
    detail: 'Objetivo profesional · Online',
    icon: 'briefcase',
  },
]

export const learningGoals: readonly LearningGoal[] = [
  { title: 'Viajar', description: 'Comunícate en inglés con más confianza durante tus viajes.', icon: '✈' },
  { title: 'Crecer en tu trabajo', description: 'Fortalece tu inglés para avanzar profesionalmente.', icon: '↗' },
  { title: 'Disfrutar en inglés', description: 'Disfruta de tus películas, series y canciones favoritas en inglés.', icon: '♫' },
  { title: 'Hablar con confianza', description: 'Animarte a participar en conversaciones reales.', icon: '“ ”' },
]

export const frequentlyAskedQuestions: readonly FrequentlyAskedQuestion[] = [
  {
    question: '¿Qué niveles puedo trabajar?',
    answer: 'La propuesta está pensada para niveles A1 a B2. Las clases se ajustan a tu punto de partida y a lo que quieras lograr.',
  },
  {
    question: '¿Las clases son online?',
    answer: 'Sí. Las clases y mentorías son online, así puedes aprender desde donde estés.',
  },
  {
    question: '¿Puedo enfocarme en un objetivo específico?',
    answer: 'Sí. La propuesta incluye clases personalizadas y objetivos como viajar, mejorar tu inglés para el trabajo o ganar confianza al conversar.',
  },
  {
    question: '¿Ofreces preparación para entrevistas laborales?',
    answer: 'Sí. Hay asesorías enfocadas en practicar inglés para entrevistas de trabajo.',
  },
  {
    question: '¿Cómo consulto los horarios disponibles?',
    answer: 'La agenda online se publicará aquí cuando esté configurada. Mientras tanto, puedes escribirme por WhatsApp para consultar horarios.',
  },
]
