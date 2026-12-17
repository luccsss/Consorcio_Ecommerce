import type { Banner } from "@/types";

/** MOCK. El admin podrá crear, ordenar, activar/desactivar y eliminar banners. */
const banners: Banner[] = [
  {
    id: "bn1",
    image: "/banners/nuevos-ingresos-2025-2026.png",
    alt: "Encuentra los nuevos ingresos 2025 - 2026 de libros de medicina",
    href: "/tienda?orden=nuevos",
    order: 1,
    active: true,
  },
  {
    id: "bn2",
    image: "/banners/promociones-regalo.png",
    alt: "Promociones de regalo por la compra de cualquier libro o combo de libros médicos",
    href: "/combos",
    order: 2,
    active: true,
  },
];

export function getActiveBanners(): Banner[] {
  return banners.filter((b) => b.active).sort((a, b) => a.order - b.order);
}
