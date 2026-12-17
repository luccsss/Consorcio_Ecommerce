/** MOCK de cliente, pedidos y direcciones (Fase 1: solo para diseñar la UI). */
export const demoUser = { name: "Cliente Demo", email: "cliente@ejemplo.com", phone: "999888777" };

export type OrderStatus = "PAID" | "PICKUP_PENDING" | "SHIPPED" | "DELIVERED";

export interface DemoOrder {
  code: string;
  date: string;
  status: OrderStatus;
  /** Moneda y total tal como se cobró */
  currency: "PEN" | "USD";
  total: number;
  delivery: "Domicilio (Lima)" | "Lugar de trabajo (Lima)" | "Recojo en provincia";
  document: "Boleta" | "Factura";
  items: string[];
}

export const statusLabel: Record<OrderStatus, string> = {
  PAID: "Pagado",
  PICKUP_PENDING: "Coordinar recojo por WhatsApp",
  SHIPPED: "En camino",
  DELIVERED: "Entregado",
};

export const demoOrders: DemoOrder[] = [
  { code: "CIP-482913", date: "12 dic 2026", status: "SHIPPED", currency: "PEN", total: 368, delivery: "Domicilio (Lima)", document: "Boleta", items: ["1 × Gray. Anatomía para estudiantes", "1 × Mouse inalámbrico Precision"] },
  { code: "CIP-471205", date: "28 nov 2026", status: "PICKUP_PENDING", currency: "PEN", total: 640, delivery: "Recojo en provincia", document: "Factura", items: ["1 × Combo Periodoncia: Carranza + Lindhe"] },
  { code: "CIP-455871", date: "03 nov 2026", status: "DELIVERED", currency: "USD", total: 89, delivery: "Lugar de trabajo (Lima)", document: "Boleta", items: ["1 × Harrison. Principios de Medicina Interna"] },
];

export interface DemoAddress {
  id: string;
  label: "Casa" | "Trabajo";
  line: string;
  place: string;
  reference?: string;
}

export const demoAddresses: DemoAddress[] = [
  { id: "ad1", label: "Casa", line: "Av. Ejemplo 123", place: "San Miguel, Lima, Lima", reference: "Frente al parque" },
  { id: "ad2", label: "Trabajo", line: "Calle Demo 456, Of. 302", place: "San Isidro, Lima, Lima", reference: "Consultorio 302" },
];
