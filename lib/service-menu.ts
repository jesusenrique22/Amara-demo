/* ====================================================
   AMARA STUDIO — Menú de Servicios (brochure)
   ==================================================== */

export interface MenuItem {
  name: string;
  price?: string;
  detail?: string;
}

export interface MenuCategory {
  id: string;
  group: "laser" | "cabello" | "unas" | "cejas" | "makeup";
  title: string;
  subtitle?: string;
  note?: string;
  items: MenuItem[];
}

export const menuGroups = [
  { id: "laser", label: "Depilación Láser" },
  { id: "cabello", label: "Cabello & Peinado" },
  { id: "unas", label: "Nail Spa" },
  { id: "cejas", label: "Cejas & Pestañas" },
  { id: "makeup", label: "Maquillaje" },
] as const;

export const serviceMenu: MenuCategory[] = [
  {
    id: "depilacion-laser",
    group: "laser",
    title: "Depilación Láser Premium",
    subtitle: "Plataformas Alma Soprano & Láser Candela",
    note: "Nuestra tecnología es segura, indolora y eficaz para todo tipo de pieles. Contamos con planes de financiamiento.",
    items: [
      {
        name: "Promo DIAMOND — Axilas, pierna completa, bikini completo + interglúteo, bozo y pie",
        price: "8 cuotas de 72$",
        detail: "Paquete completo de 8 sesiones diseñado para una depilación total con tecnología combinada.",
      },
      {
        name: "Cuerpo Completo (Full Body)",
        price: "8 cuotas de 95$",
        detail: "Incluye todas las zonas corporales y faciales en 8 sesiones personalizadas.",
      },
      { name: "Zonas Pequeñas (Bozo, mentón, patillas o axilas)", price: "15$ / sesión" },
      { name: "Zonas Medianas (Media pierna, brazos o bikini corto)", price: "35$ / sesión" },
      { name: "Zonas Grandes (Piernas completas, espalda o pecho completo)", price: "60$ / sesión" },
    ],
  },
  {
    id: "estilismo-cabello",
    group: "cabello",
    title: "Estilismo & Salud Capilar",
    subtitle: "Tratamientos de alta peluquería",
    items: [
      { name: "Corte de Cabello Dama (Incluye lavado premium)", price: "25$" },
      { name: "Secado & Planchado Editorial", price: "15$ - 30$", detail: "El costo varía según el largo y volumen de la hebra capilar." },
      { name: "Ritual Hidratante Kérastase", price: "45$", detail: "Tratamiento de nutrición profunda personalizado para aportar brillo y suavidad extrema." },
      { name: "Células Madre Capilares (Regeneración)", price: "60$", detail: "Tratamiento anti-frizz y reconstructor para cabellos maltratados químicamente." },
      { name: "Balayage / Highlight Premium", price: "desde 120$", detail: "Técnica de decoloración artística que respeta la salud del cabello. Incluye matización y estilizado." },
    ],
  },
  {
    id: "nail-spa",
    group: "unas",
    title: "Nail Spa & Manicura",
    subtitle: "Cuidado sofisticado para tus manos y pies",
    items: [
      { name: "Manicura Rusa + Esmaltado Semipermanente", price: "20$" },
      { name: "Pedicura Clínica Premium + Exfoliación", price: "25$", detail: "Limpieza profunda de pies con exfoliante orgánico, hidratación y esmaltado." },
      { name: "Sistema de Uñas Soft Gel", price: "35$", detail: "Extensión de uñas con tips de gel ultra delgados y esmaltado de larga duración." },
      { name: "Acrílico Esculpido (Nivel Artístico)", price: "desde 45$" },
      { name: "Retiro de Sistema + Manicura Básica", price: "12$" },
    ],
  },
  {
    id: "cejas-pestanas",
    group: "cejas",
    title: "Diseño de Mirada",
    subtitle: "Perfilado y realce natural",
    items: [
      { name: "Diseño & Perfilado de Cejas con Hilo Orgánico", price: "12$" },
      { name: "Tinte de Cejas con Henna (Efecto sombreado)", price: "8$" },
      { name: "Laminado de Cejas (Brow Lamination)", price: "25$", detail: "Perfilado, fijación de vello y nutrición para cejas más pobladas y peinadas." },
      { name: "Lifting de Pestañas + Queratina + Tinte", price: "30$", detail: "Curvatura natural de tus pestañas que dura de 6 a 8 semanas." },
      { name: "Extensiones de Pestañas Pelo a Pelo (Clásicas)", price: "40$" },
      { name: "Extensiones de Pestañas Volumen Ruso", price: "55$" },
    ],
  },
  {
    id: "maquillaje-profesional",
    group: "makeup",
    title: "Maquillaje Profesional",
    subtitle: "Técnicas de tendencia de alta duración",
    items: [
      { name: "Maquillaje Social Premium", price: "45$", detail: "Incluye preparación de piel con productos de alta gama y pestañas corridas." },
      { name: "Maquillaje de Novias / Quinceañeras", price: "80$", detail: "Maquillaje de larga duración, pestañas individuales y fijador de alta resistencia. Incluye prueba previa." },
      { name: "Maquillaje Express / Glow Skin", price: "30$", detail: "Makeup sutil para el día a día que realza la intensidad de tu mirada y la luz de tu rostro." },
    ],
  },
];

export function getMenuByGroup(group: MenuCategory["group"]) {
  return serviceMenu.filter((cat) => cat.group === group);
}

export const menuStats = {
  categories: serviceMenu.length,
  treatments: serviceMenu.reduce((acc, cat) => acc + cat.items.length, 0),
};
