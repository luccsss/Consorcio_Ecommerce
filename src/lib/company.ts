export const COMPANY = {
  name: "Consorcio Imperio Perú",
  legalName: "Consorcio Imperio Perú S.A.C.",
  email: "consorcioimperioperu@gmail.com",
  whatsappDisplay: "941 558 501",
  whatsappNumber: "51941558501",
  address: "Calle Luis Miroquesada 193, Oficina 101, San Miguel, Lima, Perú",
  freeShippingZone: "Lima Metropolitana y Callao",
} as const;

export function whatsappLink(message = "Hola, quiero hacer una consulta.") {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
