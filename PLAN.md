# PLAN — Ecommerce Consorcio Imperio Perú

## Decisiones confirmadas
- **País:** Perú. **Monedas:** soles (PEN) y dólares (USD), con selector en el header. **Pasarela:** Stripe.
- **Libros:** solo físicos (sin versión digital).
- **Publicidad:** venta directa **y** por cotización; cada producto indica su modalidad.
- **Marca:** Consorcio Imperio Perú.
- **Idioma:** solo español.
- **Logo:** `design-assets/logo-imperio-peru.png` (horizontal, emblema + texto negro, fondo blanco). Se usará en header (fondo blanco) y se generará una versión para fondos oscuros/azules (o se coloca sobre una píldora blanca en el footer).
- **Envíos:**
  - **Lima:** envío **gratis** a domicilio o a lugar de trabajo (dirección etiquetada Casa / Trabajo, con referencia).
  - **Provincias:** no hay envío; el cliente **recoge en un punto de recojo** que se coordina **por WhatsApp**. Igual debe registrar su dirección (departamento/provincia/distrito) para que internamente se asigne el centro de recojo más cercano.
  - El checkout detecta Lima vs. provincia por el ubigeo de la dirección: Lima → "Envío gratis"; provincia → "Recojo en punto a coordinar por WhatsApp" (botón/enlace a WhatsApp con el N.º de pedido) y sin costo de envío.
- **Tipo de cambio:** manual, definido desde el admin (valor único USD→PEN con fecha de actualización). Los productos pueden registrarse en **PEN o USD** desde el admin; el precio se muestra convertido según la moneda elegida por el cliente.
- **Comprobante:** la boleta/factura se emite internamente (fuera del sistema). En el checkout el cliente solo indica **Boleta** o **Factura**; si elige factura, ingresa **RUC y razón social**.

### Paleta de marca
| Token | Nombre | Hex | Uso |
|---|---|---|---|
| `primary` | Azul médico | `#074B9F` | CTAs, links, header, footer |
| `secondary` | Celeste corporativo | `#60BDF4` | Acentos, hover, badges, iconos |
| `accent-soft` | Celeste claro | `#B2EEF7` | Chips, resaltados, bordes suaves |
| `foreground` | Negro institucional | `#000000` | Texto principal |
| `background` | Blanco | `#FFFFFF` | Fondo base |
| `surface` | Blanco azulado | `#E2F8FC` | Fondos de sección, tarjetas |

Nota de accesibilidad: el celeste `#60BDF4` no tiene contraste suficiente con texto blanco; usarlo solo como acento, y texto blanco únicamente sobre el azul médico. Para ofertas/descuento añadiremos un color funcional (rojo) fuera de la paleta.

Tienda online con 4 categorías: **Medicina** y **Odontología** (libros), **Tecnología** (PC, laptops, monitores, teclados, mouse…) y **Publicidad** (gigantografías, imprenta, afiches…).

**Stack:** Next.js (App Router) · TypeScript · Tailwind + shadcn/ui · PostgreSQL · Prisma
**Referencia visual:** captura "Nuvio" (home de tienda tech: header con buscador y chips, hero con banner doble, categorías en carrusel, ofertas del día, banner con countdown, new arrivals, más vendidos, marcas, newsletter, footer oscuro). Estilo limpio, tarjetas redondeadas; se conserva el layout pero con la paleta azul/celeste de la marca (no el naranja).

> **Regla de la Fase 1:** solo UI. Sin Prisma, sin API, sin auth, sin pagos. Datos 100 % mock en archivos locales.

---

## Fase 0 — Setup (½ día)

1. `create-next-app` (TypeScript, Tailwind, App Router, ESLint, alias `@/`).
2. `shadcn init` y agregar componentes base: `button, input, badge, card, carousel, navigation-menu, sheet, dropdown-menu, tabs, accordion, select, checkbox, slider, skeleton, separator, breadcrumb, pagination, dialog, sonner, avatar, toggle-group`.
3. Fuentes (`next/font`): una sans moderna (Inter / Plus Jakarta Sans).
4. Tokens de diseño en `globals.css` (CSS variables de shadcn): paleta, radios, sombras.
5. Estructura de carpetas:
   ```
   src/
     app/
       (store)/            # layout público: header + footer
         page.tsx          # Home
         tienda/page.tsx   # Listado (todos los productos)
         categoria/[slug]/page.tsx
         producto/[slug]/page.tsx
         carrito/page.tsx
         checkout/page.tsx
         buscar/page.tsx
         ofertas/page.tsx
         cuenta/...        # login, registro, pedidos (solo UI)
         contacto/ nosotros/ faq/
       (admin)/admin/...   # Fase 3 (UI de panel)
     components/
       ui/                 # shadcn
       layout/             # Header, Footer, MegaMenu, MobileNav, AnnouncementBar
       home/               # Hero, CategoryCarousel, DealsGrid, PromoBanner, Countdown, NewArrivals, BrandsStrip, Newsletter
       product/            # ProductCard, ProductGallery, PriceTag, Rating, QuantityInput, SpecsTable, ProductBadges
       catalog/            # FilterSidebar, SortSelect, ActiveFilters, ProductGrid
       cart/               # CartDrawer, CartItem, OrderSummary
     lib/                  # utils, formatters (moneda), constantes
     mocks/                # categories.ts, products.ts, brands.ts, banners.ts
     types/                # tipos TS (espejo futuro del schema Prisma)
   ```
6. Cumplir desde el inicio: mobile-first, accesibilidad (contraste AA, foco visible), `next/image`.

## Fase 1 — Diseño de UI (el foco inicial)

### 1.1 Sistema de diseño
- **Paleta:** la de marca (ver arriba) mapeada a las variables CSS de shadcn; footer en azul médico. Verde/rojo solo para stock/descuento.
- **Moneda:** componente `Price` con selector PEN/USD; cada producto mock tiene su `baseCurrency` (PEN o USD) y se convierte con un tipo de cambio mock en Fase 1.
- **Logo:** header con el logo horizontal; favicon a partir del emblema (globo + ángel).
- **Tipografía:** escala H1–H6, cuerpo, caption/precio.
- **Componentes propios:** `ProductCard` (con variantes: oferta, nuevo, agotado), `SectionHeader` ("título + Ver todo →"), `PromoBanner`, `CountdownTimer`, `CategoryCard`, `BrandLogo`.
- Estados: hover, focus, disabled, loading (skeletons), vacío, error.

### 1.2 Categorías y subcategorías (4 categorías principales)
Las **subcategorías son editables desde el administrador** (crear, renombrar, reordenar, activar/desactivar, mover). Por eso la UI nunca las escribe a mano: las lee siempre desde `getCategories()` / `getCategory()` (`src/mocks/categories.ts` hoy; Prisma en la Fase 3).

| Categoría | Tipo | Subcategorías iniciales |
|---|---|---|
| **Medicina** (libros) | `BOOK` | Anatomía, Anestesiología, Cardiología, Cirugía, Cirugía Plástica y Reconstructiva, Cirugía Vascular, Cuidados Intensivos, Dermatología, Endocrinología, Enfermería, Fisioterapia, Gastroenterología, Ginecología y Obstetricia, Laboratorio Clínico, Neonatología, Medicina Estética, Medicina General, Medicina Interna, Microbiología, Nefrología, Neumología, Neurocirugía, Neurología, Oftalmología, Oncología, Ortopedia y Traumatología, Otorrinolaringología, Patología, Pediatría, Psiquiatría y Psicología, Radiología e Imagenología, Reumatología, Urología |
| **Odontología** (libros) | `BOOK` | Cirugía Oral y Maxilofacial, Rehabilitación Oral, Estética Dental, Implantología, Laboratorio Dental, Oclusión, Endodoncia, Odontología General, Odontopediatría, Ortodoncia y Ortopedia Maxilar, Patología Bucal, Periodoncia, Prostodoncia, Radiología Dental, Estética Orofacial |
| **Tecnología** | `TECH` | Gamer, Computadoras de escritorio, Laptops, All In One, Teclados y Mouse, Monitores, Impresoras, Audífonos |
| **Publicidad** | `AD` | Afiches, Accesorios, Imprenta, Gigantografías, Impresión a Color |

Notas de diseño:
- Medicina tiene 33 subcategorías: el megamenú usa 3 columnas; en móvil, acordeón.
- Las 4 categorías principales son fijas por tipo de producto (`BOOK`/`TECH`/`AD`), que define la ficha y los filtros; solo las subcategorías (y su orden/visibilidad) son editables. Si más adelante se quieren categorías principales editables, el modelo ya lo permite (`Category.parentId`).
- Un producto pertenece a una categoría principal y a una subcategoría (opcionalmente varias en el futuro).
- En la Fase 3 el admin debe avisar antes de borrar una subcategoría con productos (reasignar o desactivar).

Atributos específicos por rubro (afectan filtros y ficha):
- **Libros (solo físicos):** el admin carga la **ficha técnica** — Marca, SKU, Año de publicación, Número de páginas, Número de tomos, Edición — y el **Índice** (una línea por capítulo/sección, editable). Además autor en el subtítulo.
- **Sin reseñas ni calificaciones:** el sitio no tiene estrellas, reseñas ni valoraciones por producto.
- **Publicidad:** material, medidas, cantidad mínima, personalización (subir arte). Cada producto es `DIRECT` (agregar al carrito), `QUOTE` (solo "Cotizar") o `BOTH`.
- **Tecnología:** marca, especificaciones (CPU, RAM, tamaño, resolución…), garantía.

### 1.3 Páginas a diseñar (orden de entrega)
1. **Layout global:** announcement bar, header (logo, buscador, chips de rubros, carrito, cuenta), mega-menú, menú móvil (Sheet), footer oscuro con newsletter y medios de pago.
2. **Home** (basada en la referencia):
   - Hero: **slider horizontal de banners administrable** (imagen o banner de texto, enlace, orden, activo/inactivo; autoplay con pausa).
   - "Ofertas del día" (grid de 4 `ProductCard`).
   - Banner promocional con countdown.
   - Libros destacados (Medicina / Odontología con tabs).
   - Combos (productos marcados como combo).
   - Novedades (carrusel).
   - Más vendidos.
   - Marcas/editoriales aliadas (Elsevier, Panamericana, McGraw-Hill, Dell, Logitech, etc. — mock/placeholder).
   - Newsletter.
3. **Listado de categoría / tienda:** breadcrumb, sidebar de filtros (precio, marca, rubro-específicos), orden, grid/lista, paginación, drawer de filtros en móvil.
4. **Detalle de producto:** galería, precio/descuento, stock, cantidad, agregar al carrito, tabs (descripción / ficha técnica / índice [solo libros] / envíos), productos relacionados. Variante libro y variante tech; variante publicidad con selector de medidas + "Cotizar".
5. **Carrito:** drawer lateral + página completa, resumen de orden, cupón (UI).
6. **Checkout** (UI en pasos): datos y comprobante (Boleta / Factura con RUC y razón social) → dirección (con ubigeo) y entrega (Lima: gratis a domicilio o trabajo; provincia: recojo coordinado por WhatsApp) → pago (UI estilo Stripe) → confirmación (con enlace a WhatsApp si es provincia).
7. **Búsqueda:** resultados + estado vacío.
8. **Cuenta:** login/registro, mis pedidos, direcciones, favoritos.
9. **Páginas informativas:** contacto, nosotros, FAQ, envíos y devoluciones, 404.

### 1.4 Entregables de la fase
- Todas las páginas anteriores navegables con datos mock.
- Responsive verificado en 360 / 768 / 1280 px.
- Revisión de accesibilidad básica (teclado, contraste, alt text).
- Estado del carrito solo en cliente (Zustand/Context + localStorage) para validar el flujo visual.

**Criterio de salida:** el usuario aprueba el diseño de Home, Listado, Detalle, Carrito y Checkout.

## Fase 2 — Modelo de datos (Prisma + PostgreSQL)

Solo después de aprobar la UI. Esquema propuesto:

- `User`, `Address` (etiqueta HOME/WORK, ubigeo, referencia), `Role` (CUSTOMER / ADMIN)
- `ExchangeRate` (USD→PEN manual, con fecha y autor) y `Product.baseCurrency` (PEN | USD)
- `Order`: `deliveryType` (HOME_LIMA | WORK_LIMA | PICKUP_PROVINCE), `pickupPointId` (asignado internamente), `documentType` (BOLETA | FACTURA), `ruc`, `businessName`, moneda y tipo de cambio usados al momento de la compra
- `PickupPoint` (centros de recojo internos)
- `Category` (jerárquica: `parentId`; `slug`, `name`, `kind`, `sortOrder`, `isActive`) — **las subcategorías se crean/editan/ordenan desde el admin**; `Brand`
- `Product` (`type`: BOOK | AD_PRODUCT | TECH), `slug`, `price`, `compareAtPrice`, `stock`, `sku`, `isActive`, `images`
- Extensiones por tipo: `BookDetail` (año, nº de páginas, nº de tomos, edición, índice) — la marca es `Product.brand` y el SKU es `Product.sku`, común a todos los productos, `TechSpec` (clave/valor), `AdOption` (material, medidas, mínimo)
- `ProductVariant` (si aplica)
- `Cart`, `CartItem`, `Order`, `OrderItem`, `Payment`, `Shipment`
- `Wishlist`, `Coupon`, `QuoteRequest` (cotizaciones de publicidad)
- Índices: `slug`, `categoryId`, búsqueda de texto (`tsvector`/trigram).

Entregable: `schema.prisma`, migraciones, `seed.ts` (reemplaza los mocks).

## Fase 3 — Backend y lógica
1. Capa de datos: Server Components + Server Actions / Route Handlers con Prisma.
2. Auth (Auth.js) con roles.
3. Catálogo real: filtros, orden, paginación, búsqueda.
4. Carrito persistente, checkout, órdenes.
5. Pagos con Stripe (Checkout/Payment Intents, webhooks, cobro en PEN o USD).
6. Cotizaciones de publicidad (formulario → email/panel).
7. Panel admin (UI + CRUD productos, **categorías y subcategorías**, pedidos, cotizaciones, stock, tipo de cambio).
8. Emails transaccionales, SEO (metadata, sitemap, JSON-LD de Product/Book).

## Fase 4 — Calidad y lanzamiento
- Tests (Vitest + Playwright para el flujo compra).
- Performance (Lighthouse, caché/ISR, imágenes).
- Seguridad (validación con Zod, rate limiting, CSRF, headers).
- Deploy (Vercel + Postgres gestionado: Neon/Supabase), variables de entorno, backups.
- Analítica y monitoreo de errores.

---

## Datos de la empresa (confirmados)
- **WhatsApp:** 941 558 501 (`https://wa.me/51941558501`)
- **Correo:** consorcioimperioperu@gmail.com
- **Ubicación:** Calle Luis Miroquesada 193, Oficina 101, San Miguel, Lima, Perú
- **Zona de envío gratis:** Lima Metropolitana y Callao (el resto del país = recojo coordinado por WhatsApp)

## Decisiones pendientes
1. Redes sociales y horario de atención (placeholders en Fase 1).
2. Mensaje predefinido de WhatsApp para coordinar el recojo (propongo: "Hola, quiero coordinar el recojo de mi pedido N.º XXXX").

## Avance
- [x] Fase 0: setup (Next.js, shadcn, tema de marca, fuentes, logo).
- [x] Layout global (anuncio, header, megamenú, menú móvil, footer, WhatsApp flotante) y Home.
- [x] Listado: `/categoria/[slug]`, `/tienda`, `/ofertas`, `/buscar` con filtros (subcategoría, marca, precio, ofertas, stock), orden, chips activos, paginación y estado vacío. Estado de filtros en la URL.
- [x] Detalle: `/producto/[slug]` con galería, precio por moneda, compra/cotización según modalidad, opciones de publicidad, tabs, formulario de cotización y relacionados.
- [x] Carrito (panel lateral + `/carrito`, persistente en el navegador) y checkout por pasos (`/checkout`): datos, boleta/factura con RUC, dirección con departamento/provincia/distrito, envío gratis Lima Metropolitana y Callao vs. recojo por WhatsApp, pago (maqueta de Stripe) y confirmación.
- [x] Ajustes: sin "Cotizar publicidad" en header/footer (la cotización se pide desde el producto de publicidad con el botón "Cotizar"); vista `/combos`; slider horizontal de banners (2 banners reales: nuevos ingresos y promociones de regalo); logo con fondo transparente y versión blanca para el footer; teléfono "Pedidos al +51941558501" en la barra superior; sin sección "Compra por categoría"; megamenú de ancho completo con todas las subcategorías; sin sección de categorías populares.
- [x] Cuenta del cliente (UI con datos de ejemplo): login/registro, mis pedidos, direcciones, favoritos y mis datos. Páginas informativas: envíos y recojo, nosotros, contacto, FAQ, términos, privacidad, libro de reclamaciones; página 404.
- [ ] Panel de administración (UI).

## Próximo paso inmediato
Fin de la UI de la tienda. Siguiente: UI del panel de administración (`/admin`): dashboard, productos (ficha técnica, índice, combos, moneda base), categorías y subcategorías, banners del slider, pedidos, cotizaciones y tipo de cambio.

## Administrable desde el panel (resumen)
- **Banners del slider:** subir imagen, enlace, orden, activo/inactivo (o banner de texto con degradado).
- **Categorías y subcategorías:** crear, renombrar, reordenar, activar/desactivar.
- **Productos:** datos generales, moneda base (PEN/USD), modalidad de venta de publicidad (directa/cotización/ambas), ficha técnica e índice (libros), marcar como **combo** y elegir los productos que incluye.
- **Tipo de cambio USD→PEN** manual.
- **Pedidos** (con punto de recojo asignado para provincias) y **cotizaciones**.
