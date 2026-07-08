/* ====================================================
   TERRACOTA — Estética & Spa · Maracaibo
   ==================================================== */

export interface ClinicService {
  id: string;
  label: string;
  description: string;
  tag?: string;
}

export interface Clinic {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  handle: string;
  category: string;
  accent: string;
  accentMuted: string;
  description: string;
  services: ClinicService[];
  address: string;
  city: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  linktree?: string;
  hours: string;
  initials: string;
  portalEmailDomain: string;
}

export const luma: Clinic = {
  id: "luma",
  slug: "luma",
  name: "Luma Studio",
  tagline: "Depilación Láser & Estética · Maracaibo",
  handle: "@lumastudio.ve",
  category: "Salud/belleza",
  accent: "#E2DFD2",
  accentMuted: "rgba(226, 223, 210, 0.12)",
  description:
    "Centro de depilación láser de última generación en Maracaibo con tecnología Alma Soprano y Láser Candela. También ofrecemos servicios premium de cabello, uñas, cejas y maquillaje.",
  services: [
    {
      id: "s1",
      label: "Depilación láser",
      description: "Tecnología láser de última generación Alma Soprano y Láser Candela para una piel suave y libre de vello.",
      tag: "Popular",
    },
    {
      id: "s2",
      label: "Estilismo capilar",
      description: "Cortes, peinados, coloración y tratamientos de hidratación profunda para consentir tu cabello.",
    },
    {
      id: "s3",
      label: "Cejas y pestañas",
      description: "Diseño de cejas, visajismo, depilación con hilo, laminado y extensiones de pestañas.",
      tag: "Destacado",
    },
    {
      id: "s4",
      label: "Nail spa",
      description: "Manicura y pedicura premium, sistemas de gel, acrílico y esmaltado semipermanente de alta calidad.",
    },
    {
      id: "s5",
      label: "Maquillaje profesional",
      description: "Maquillaje social, de novia y editorial diseñado para resaltar tu belleza natural.",
      tag: "En tendencia",
    },
    {
      id: "s6",
      label: "Cuidado facial & piel",
      description: "Tratamientos de hidratación, exfoliación y preparación de la piel pre y post depilación láser.",
    },
  ],
  address: "C.C Plaza 75, primer piso, local 26",
  city: "Maracaibo, Venezuela",
  phone: "+58 424 555-7526",
  whatsapp: "https://wa.me/584245557526",
  instagram: "https://instagram.com/lumastudio.ve",
  linktree: "https://linktr.ee/lumastudio",
  hours: "Lunes a sábado · 9:00 AM – 6:00 PM",
  initials: "LU",
  portalEmailDomain: "luma.studio",
};

export const amara = luma; // Alias legacy
export const terracota = luma; // Alias para compatibilidad de importaciones
export const clinics = [luma];
export const defaultClinic = luma;

export function getClinicBySlug(slug: string): Clinic | undefined {
  return slug === luma.slug || slug === "terracota" || slug === "amara" ? luma : undefined;
}

export function getClinicById(id: string): Clinic | undefined {
  return id === luma.id || id === "terracota" || id === "amara" ? luma : undefined;
}

export function getClinicLocationLabel(_clinicId?: string): string {
  return `${luma.name} · ${luma.address}`;
}

export const experiencePillars = [
  {
    title: "Láser de última generación",
    desc: "Plataformas Alma Soprano y Láser Candela. Resultados seguros, indoloros y eficientes en todo tipo de piel.",
  },
  {
    title: "Estética y Belleza Integral",
    desc: "Un solo espacio premium para cuidar tu piel, estilizar tu cabello, embellecer tus uñas y perfilar tu mirada.",
  },
  {
    title: "Atención y confort premium",
    desc: "Protocolos personalizados en una atmósfera relajante, sofisticada y con atención al más mínimo detalle.",
  },
];

export const promotions = [
  {
    id: "p1",
    title: "Laser Diamond Cuerpo Completo",
    desc: "8 sesiones de depilación láser en axilas, bikini completo, piernas y bozo con financiamiento.",
    tag: "Popular",
  },
  {
    id: "p2",
    title: "Combo cejas + pestañas",
    desc: "Diseño y depilación de cejas con hilo + lifting de pestañas para una mirada perfecta.",
    tag: "Destacado",
  },
  {
    id: "p3",
    title: "Ritual capilar + secado",
    desc: "Tratamiento de hidratación profunda y regeneración de hebra capilar + secado profesional.",
  },
];

export const activeTreatments = [
  { id: "t1", name: "Depilación láser Soprano", progress: 50, sessions: "3 de 6 sesiones", next: "15 Jul" },
  { id: "t2", name: "Tratamiento capilar nutritivo", progress: 100, sessions: "Completado", next: null },
  { id: "t3", name: "Diseño y laminado de cejas", progress: 25, sessions: "1 de 4 sesiones", next: "28 Jun" },
];
