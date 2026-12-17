import type { Category, Subcategory } from "@/types";

/**
 * MOCK. Las categorías y subcategorías serán editables desde el administrador
 * (crear, renombrar, ordenar, activar/desactivar). La UI debe leerlas SIEMPRE
 * mediante getCategories() / getCategory() para poder cambiar la fuente a Prisma
 * sin tocar los componentes.
 */

function slugify(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const sub = (names: string[]): Subcategory[] =>
  names.map((name) => ({ slug: slugify(name), name }));

const data: Category[] = [
  {
    slug: "medicina",
    name: "Medicina",
    description: "Libros de medicina por especialidad",
    kind: "BOOK",
    subcategories: sub([
      "Anatomía", "Anestesiología", "Cardiología", "Cirugía",
      "Cirugía Plástica y Reconstructiva", "Cirugía Vascular", "Cuidados Intensivos",
      "Dermatología", "Endocrinología", "Enfermería", "Fisioterapia", "Gastroenterología",
      "Ginecología y Obstetricia", "Laboratorio Clínico", "Neonatología", "Medicina Estética",
      "Medicina General", "Medicina Interna", "Microbiología", "Nefrología", "Neumología",
      "Neurocirugía", "Neurología", "Oftalmología", "Oncología", "Ortopedia y Traumatología",
      "Otorrinolaringología", "Patología", "Pediatría", "Psiquiatría y Psicología",
      "Radiología e Imagenología", "Reumatología", "Urología",
    ]),
  },
  {
    slug: "odontologia",
    name: "Odontología",
    description: "Libros de odontología por especialidad",
    kind: "BOOK",
    subcategories: sub([
      "Cirugía Oral y Maxilofacial", "Rehabilitación Oral", "Estética Dental", "Implantología",
      "Laboratorio Dental", "Oclusión", "Endodoncia", "Odontología General", "Odontopediatría",
      "Ortodoncia y Ortopedia Maxilar", "Patología Bucal", "Periodoncia", "Prostodoncia",
      "Radiología Dental", "Estética Orofacial",
    ]),
  },
  {
    slug: "tecnologia",
    name: "Tecnología",
    description: "PC, laptops, monitores y periféricos",
    kind: "TECH",
    subcategories: sub([
      "Gamer", "Computadoras de escritorio", "Laptops", "All In One",
      "Teclados y Mouse", "Monitores", "Impresoras", "Audífonos",
    ]),
  },
  {
    slug: "publicidad",
    name: "Publicidad",
    description: "Gigantografías, impresos y accesorios",
    kind: "AD",
    subcategories: sub(["Afiches", "Accesorios", "Imprenta", "Gigantografías", "Impresión a Color"]),
  },
];

export function getCategories(): Category[] {
  return data;
}

export function getCategory(slug: string): Category | undefined {
  return data.find((c) => c.slug === slug);
}

export function getSubcategoryName(rubro: string, sub: string) {
  return getCategory(rubro)?.subcategories.find((s) => s.slug === sub)?.name ?? sub;
}
