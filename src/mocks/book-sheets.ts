import type { BookSheet } from "@/types";

/**
 * MOCK: datos de ejemplo de ficha técnica e índice (no verificados con el libro real).
 * En producción el admin los carga por cada libro (ficha técnica + índice).
 */
const anatomyIndex = [
  "Capítulo 1. Introducción a la anatomía",
  "Capítulo 2. Dorso",
  "Capítulo 3. Tórax",
  "Capítulo 4. Abdomen",
  "Capítulo 5. Pelvis y periné",
  "Capítulo 6. Miembro superior",
  "Capítulo 7. Miembro inferior",
  "Capítulo 8. Cabeza y cuello",
  "Capítulo 9. Neuroanatomía",
];
const perioIndex = [
  "Sección 1. Anatomía, biología y microbiología periodontal",
  "Sección 2. Clasificación y epidemiología de las enfermedades periodontales",
  "Sección 3. Etiopatogenia",
  "Sección 4. Diagnóstico y pronóstico",
  "Sección 5. Terapia periodontal no quirúrgica",
  "Sección 6. Terapia quirúrgica",
  "Sección 7. Periodoncia e implantes",
  "Sección 8. Mantenimiento",
];

export const bookSheets: Record<string, BookSheet> = {
  b1: { year: 2023, pages: 1152, volumes: 1, edition: "5.ª edición", index: anatomyIndex },
  b2: {
    year: 2021, pages: 1136, volumes: 1, edition: "14.ª edición",
    index: [
      "Unidad I. Introducción a la fisiología: la célula y la fisiología general",
      "Unidad II. Fisiología de la membrana, el nervio y el músculo",
      "Unidad III. El corazón",
      "Unidad IV. La circulación",
      "Unidad V. Los líquidos corporales y los riñones",
      "Unidad VI. Células sanguíneas, inmunidad y coagulación",
      "Unidad VII. Respiración",
      "Unidad VIII. Fisiología de la aviación, el espacio y el buceo",
      "Unidad IX. El sistema nervioso",
      "Unidad X. Fisiología gastrointestinal",
      "Unidad XI. Metabolismo y regulación de la temperatura",
      "Unidad XII. Endocrinología y reproducción",
    ],
  },
  b3: {
    year: 2022, pages: 4200, volumes: 2, edition: "21.ª edición",
    index: [
      "Parte 1. Introducción a la medicina clínica",
      "Parte 2. Cardinales de las enfermedades",
      "Parte 3. Principios de la medicina interna",
      "Parte 4. Oncología y hematología",
      "Parte 5. Enfermedades infecciosas",
      "Parte 6. Trastornos del aparato cardiovascular",
      "Parte 7. Trastornos del aparato respiratorio",
      "Parte 8. Trastornos renales y de las vías urinarias",
      "Parte 9. Trastornos del aparato digestivo",
      "Parte 10. Trastornos del sistema nervioso",
    ],
  },
  b4: { year: 2023, pages: 640, volumes: 1, edition: "8.ª edición", index: anatomyIndex },
  b5: {
    year: 2019, pages: 1440, volumes: 1, edition: "13.ª edición",
    index: [
      "Sección I. Principios generales",
      "Sección II. Neurofarmacología",
      "Sección III. Modulación de la función cardiovascular",
      "Sección IV. Inflamación, inmunomodulación y hematopoyesis",
      "Sección V. Hormonas y antagonistas hormonales",
      "Sección VI. Farmacoterapia de las enfermedades infecciosas",
      "Sección VII. Farmacoterapia del cáncer",
    ],
  },
  b6: { year: 2019, pages: 944, volumes: 1, edition: "13.ª edición", index: perioIndex },
  b7: {
    year: 2021, pages: 976, volumes: 1, edition: "12.ª edición",
    index: [
      "Capítulo 1. Anatomía y morfología del sistema de conductos radiculares",
      "Capítulo 2. Diagnóstico endodóntico",
      "Capítulo 3. Dolor orofacial",
      "Capítulo 4. Anestesia local en endodoncia",
      "Capítulo 5. Acceso, limpieza y conformación",
      "Capítulo 6. Obturación",
      "Capítulo 7. Retratamiento",
      "Capítulo 8. Cirugía perirradicular",
      "Capítulo 9. Traumatismos dentales",
    ],
  },
  b8: {
    year: 2017, pages: 1008, volumes: 1, edition: "6.ª edición",
    index: [
      "Capítulo 1. Crecimiento y desarrollo craneofacial",
      "Capítulo 2. Etiología de las maloclusiones",
      "Capítulo 3. Diagnóstico y plan de tratamiento",
      "Capítulo 4. Cefalometría",
      "Capítulo 5. Biomecánica ortodóntica",
      "Capítulo 6. Aparatología fija",
      "Capítulo 7. Alineadores transparentes",
      "Capítulo 8. Contención y recidiva",
    ],
  },
  b9: { year: 2017, pages: 2200, volumes: 2, edition: "6.ª edición", index: perioIndex },
};
