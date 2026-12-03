// Datos de la sesión. Panamá usa UTC-5 todo el año (sin horario de verano).
export const EVENT = {
  title: "RCP Solo Compresiones",
  startsAt: "2026-12-12T13:00:00-05:00",
  // Fin calculado a partir de la duración anunciada de dos horas (solo se usa en el archivo de calendario).
  endsAt: "2026-12-12T15:00:00-05:00",
  dateLabel: "Sábado 12 de diciembre de 2026",
  timeLabel: "13:00",
  zoneLabel: "hora de Panamá",
  panamaTime: "13:00",
} as const
