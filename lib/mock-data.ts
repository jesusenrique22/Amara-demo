/* ====================================================
   AMARA STUDIO — Mock Data & Types
   ==================================================== */

import { getClinicLocationLabel } from "@/lib/clinics";

/* ---------- Types ---------- */

export type AppointmentType = "online" | "presencial";
export type AppointmentStatus = "confirmada" | "pendiente" | "completada" | "cancelada";

export interface Appointment {
  id: string;
  service: string;
  professional: string;
  date: string;
  time: string;
  type: AppointmentType;
  clinicId?: string;
  location?: string;
  status: AppointmentStatus;
}

/* ---------- Staff (Amara Studio) ---------- */

export const stylistProfessional = {
  name: "Lic. Valeria Alarcón",
  instagram: "@valeria.makeup.hair",
};

export const aestheticDoctor = {
  name: "Dra. Carolina Rivas",
  initials: "CR",
  email: "dra.rivas@amara.studio",
  specialty: "Especialista en Láser & Piel",
  instagram: "@dra.carolinarivas.laser",
};

/* ---------- Patient ---------- */

export const patient = {
  name: "María González",
  initials: "MG",
  email: "maria.gonzalez@amara.studio",
  doctor: aestheticDoctor.name,
  primaryClinicId: "amara",
  memberSince: "Mar 2024",
  age: 34,
  phone: "+58 412 555-0198",
};

/* ---------- Specialist (for portal) ---------- */

export const doctorUser = {
  name: aestheticDoctor.name,
  initials: aestheticDoctor.initials,
  email: aestheticDoctor.email,
  specialty: aestheticDoctor.specialty,
  instagram: aestheticDoctor.instagram,
};

/* ---------- Appointments ---------- */

export const upcomingAppointment: Appointment = {
  id: "apt-001",
  service: "Sesión 7: Depilación Láser Alma Soprano (Cuerpo Completo)",
  professional: aestheticDoctor.name,
  date: "28 Jun 2026",
  time: "10:30 AM",
  type: "presencial",
  clinicId: "amara",
  location: "Cabina 1 · Amara Studio",
  status: "confirmada",
};

export const appointments = {
  upcoming: [
    upcomingAppointment,
    {
      id: "apt-002",
      service: "Ritual Capilar Kérastase + Secado",
      professional: stylistProfessional.name,
      date: "15 Jul 2026",
      time: "4:00 PM",
      type: "presencial" as AppointmentType,
      clinicId: "amara",
      location: getClinicLocationLabel("amara"),
      status: "pendiente" as AppointmentStatus,
    },
  ] as Appointment[],
  history: [
    {
      id: "apt-h1",
      service: "Diseño & Perfilado de Cejas con Hilo",
      professional: "Lic. Ana Torres",
      date: "12 Dic 2025",
      time: "11:00 AM",
      type: "presencial" as AppointmentType,
      status: "completada" as AppointmentStatus,
    },
    {
      id: "apt-h2",
      service: "Sesión 6: Depilación Láser Soprano",
      professional: aestheticDoctor.name,
      date: "3 Nov 2025",
      time: "9:00 AM",
      type: "presencial" as AppointmentType,
      status: "completada" as AppointmentStatus,
    },
    {
      id: "apt-h3",
      service: "Maquillaje Social Premium",
      professional: stylistProfessional.name,
      date: "5 Sep 2025",
      time: "2:00 PM",
      type: "presencial" as AppointmentType,
      status: "completada" as AppointmentStatus,
    },
  ] as Appointment[],
};

/* ---------- Services & Professionals ---------- */

export const services = [
  { id: "s1", name: "Sesión Depilación Láser Alma Soprano", duration: "45 min", price: "$40" },
  { id: "s2", name: "Depilación Láser Cuerpo Completo", duration: "90 min", price: "$95" },
  { id: "s3", name: "Ritual Capilar Kérastase + Secado", duration: "60 min", price: "$45" },
  { id: "s4", name: "Lifting de Pestañas + Cejas con Hilo", duration: "45 min", price: "$35" },
  { id: "s5", name: "Maquillaje Social Premium", duration: "60 min", price: "$45" },
  { id: "s6", name: "Control y Evaluación de Piel", duration: "15 min", price: "$15" },
];

export const professionals = [
  { id: "p1", name: aestheticDoctor.name, specialty: aestheticDoctor.specialty, instagram: aestheticDoctor.instagram, clinicIds: ["amara"] },
  { id: "p2", name: stylistProfessional.name, specialty: "Estilismo & Makeup", instagram: stylistProfessional.instagram, clinicIds: ["amara"] },
  { id: "p3", name: "Lic. Ana Torres", specialty: "Brows & Nails Expert", instagram: "@anatorres.nails", clinicIds: ["amara"] },
];

/* ---------- Laser Progress Evolution Metrics ---------- */
// peso -> Folículos (%), grasa -> Grosor hebra (%), musculo -> Hidratación (%), cintura -> Área vello (%)

export const evolutionMetrics = [
  { month: "Jul", peso: 90, grasa: 85, musculo: 40, cintura: 88 },
  { month: "Ago", peso: 78, grasa: 72, musculo: 45, cintura: 76 },
  { month: "Sep", peso: 65, grasa: 60, musculo: 48, cintura: 64 },
  { month: "Oct", peso: 52, grasa: 50, musculo: 54, cintura: 52 },
  { month: "Nov", peso: 42, grasa: 41, musculo: 58, cintura: 40 },
  { month: "Dic", peso: 33, grasa: 32, musculo: 62, cintura: 32 },
  { month: "Ene", peso: 25, grasa: 26, musculo: 68, cintura: 24 },
  { month: "Feb", peso: 20, grasa: 20, musculo: 72, cintura: 18 },
  { month: "Mar", peso: 16, grasa: 15, musculo: 76, cintura: 14 },
  { month: "Abr", peso: 12, grasa: 12, musculo: 79, cintura: 10 },
  { month: "May", peso: 10, grasa: 10, musculo: 82, cintura: 8 },
  { month: "Jun", peso: 8, grasa: 8, musculo: 85, cintura: 5 },
];

export const treatmentTimeline = [
  { id: "t1", date: "Jun 2026", label: "Hoy", title: "Control de efectividad y densidad del vello", category: "Láser" },
  { id: "t2", date: "Dic 2025", label: "Hace 6 meses", title: "Ritual capilar regenerador post-químico", category: "Capilar" },
  { id: "t3", date: "Sep 2025", label: "Hace 9 meses", title: "Sesión inicial de diseño de mirada y pestañas", category: "Diseño" },
  { id: "t4", date: "Jul 2025", label: "Hace 11 meses", title: "Sesión 2: Depilación Láser Soprano", category: "Láser" },
  { id: "t5", date: "Jun 2025", label: "Hace 1 año", title: "Evaluación inicial de fototipo y prueba de vello", category: "Inicio" },
];

/* ---------- Skincare & Hair Daily Routine Steps ---------- */

export const dailyMeals = [
  { id: "m1", time: "07:30", name: "Limpieza", description: "Lavar el rostro con Gel Limpiador Facial suave", kcal: 5, status: "cumplida" as const },
  { id: "m2", time: "08:00", name: "Hidratación", description: "Aplicar crema hidratante / Ácido Hialurónico", kcal: 5, status: "cumplida" as const },
  { id: "m3", time: "10:30", name: "Protección Solar", description: "Aplicar Protector Solar Gel SPF 50+ (Post-Láser)", kcal: 10, status: "pendiente" as const },
  { id: "m4", time: "14:30", name: "Reaplicar Solar", description: "Segunda aplicación de Protector Solar SPF 50+", kcal: 10, status: "pendiente" as const },
  { id: "m5", time: "21:30", name: "Cuidado Nocturno", description: "Doble limpieza + Aceite de Pestañas & Cejas", kcal: 10, status: "pendiente" as const },
];

/* ---------- Chat Channels ---------- */

export const chatChannels = [
  { id: "concierge", name: "Amara Concierge", subtitle: "Atención y Citas", lastMessage: "Su cita del 28 Jun está confirmada ✓", time: "09:15", unread: 0 },
  { id: "medical", name: "Especialista de Piel", subtitle: aestheticDoctor.name, lastMessage: "Recuerde aplicar protector solar c/4 horas", time: "Ayer", unread: 2 },
];

export const chatMessages: Record<string, { id: string; from: "user" | "agent" | "doctor"; text: string; time: string }[]> = {
  concierge: [
    { id: "c1", from: "agent", text: "Buenos días, María. ¿En qué podemos ayudarle hoy en Amara Studio?", time: "09:10" },
    { id: "c2", from: "user", text: "Quisiera confirmar mi cita de depilación láser", time: "09:12" },
    { id: "c3", from: "agent", text: "Su cita del 28 Jun está confirmada ✓ Le esperamos a las 10:30 AM en el local 26.", time: "09:15" },
  ],
  medical: [
    { id: "m1", from: "doctor", text: "María, revisé las fotos de control de ayer. ¡La inflamación bajó por completo! La piel se ve excelente. 🌟", time: "18:40" },
    { id: "m2", from: "user", text: "¡Qué bueno, doctora! ¿Puedo hacerme el secado de cabello el viernes sin problema?", time: "18:52" },
    { id: "m3", from: "doctor", text: "Sí, sin problema. Solo recuerde aplicar su protector solar c/4 horas para proteger la zona del bozo.", time: "19:05" },
  ],
};

/* ---------- Boutique Products ---------- */

export const products = [
  { id: "prod-1", name: "Gel Calmante Post-Láser (Aloe + Bisabolol)", brand: "Amara Essentials", price: 18, category: "Post-Láser", recommended: true, image: "/product-gel.jpg" },
  { id: "prod-2", name: "SPF 50+ Gel Transparente · Uso Diario", brand: "Amara Essentials", price: 28, category: "Protección", recommended: true, image: "/product-spf.jpg" },
  { id: "prod-3", name: "Sérum Vitamina C + Niacinamida 10%", brand: "Amara Essentials", price: 45, category: "Skincare", recommended: false, image: "/product-vitc.jpg" },
  { id: "prod-4", name: "Tratamiento Keraplant · Cabello Dañado", brand: "Amara Essentials", price: 35, category: "Hair Care", recommended: true, image: "/product-keraplant.jpg" },
  { id: "prod-5", name: "Paquete 8 Sesiones Láser · Zona Pequeña", brand: "Amara Paquetes", price: 280, category: "Paquetes Láser", recommended: true, image: "/product-laser-pkg.jpg" },
  { id: "prod-6", name: "Combo Cejas + Bozo · Hilo + Tinte", brand: "Amara Belleza", price: 22, category: "Paquetes Belleza", recommended: false, image: "/product-brow-pkg.jpg" },
];

export const orders = [
  { id: "ord-001", date: "10 Jun 2026", total: 73, items: 2, status: "Entregado" },
  { id: "ord-002", date: "22 May 2026", total: 45, items: 1, status: "Entregado" },
];

/* ---------- Doctor Portal — Patients List ---------- */

export const doctorPatients = [
  { id: "dp1", name: "María González", initials: "MG", lastVisit: "12 Jun 2026", nextAppointment: "28 Jun 2026", treatment: "Depilación Láser", unreadMessages: 2, status: "activa" },
  { id: "dp2", name: "Sofía Rodríguez", initials: "SR", lastVisit: "08 Jun 2026", nextAppointment: "02 Jul 2026", treatment: "Ritual Capilar", unreadMessages: 0, status: "activa" },
  { id: "dp3", name: "Carmen Montoya", initials: "CM", lastVisit: "01 Jun 2026", nextAppointment: "18 Jul 2026", treatment: "Láser Candela", unreadMessages: 1, status: "activa" },
  { id: "dp4", name: "Isabella Ríos", initials: "IR", lastVisit: "25 May 2026", nextAppointment: null, treatment: "Laminado de cejas", unreadMessages: 0, status: "pendiente" },
];

export const doctorTodayAppointments: Appointment[] = [
  { id: "da-1", service: "Evaluación Láser Bozo + Axilas", professional: aestheticDoctor.name, date: "27 Jun 2026", time: "09:00 AM", type: "presencial", status: "confirmada" },
  { id: "da-2", service: "Depilación Láser Cuerpo Completo", professional: aestheticDoctor.name, date: "27 Jun 2026", time: "11:30 AM", type: "presencial", status: "confirmada" },
  { id: "da-3", service: "Lifting de Pestañas + Cejas", professional: "Lic. Ana Torres", date: "27 Jun 2026", time: "02:00 PM", type: "presencial", status: "pendiente" },
  { id: "da-4", service: "Ritual Capilar Kérastase", professional: stylistProfessional.name, date: "27 Jun 2026", time: "04:30 PM", type: "presencial", status: "pendiente" },
];
