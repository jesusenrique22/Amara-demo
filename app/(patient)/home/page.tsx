"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Heart,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Star,
} from "lucide-react";
import { usePatient } from "@/lib/patient-context";
import { BeforeAfterSlider } from "@/components/evolution/before-after-slider";
import { products } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Buenos días";
  if (h < 19) return "Buenas tardes";
  return "Buenas noches";
}

const quickLinks = [
  { href: "/citas", icon: Calendar, label: "Citas" },
  { href: "/chat", icon: MessageCircle, label: "Chat" },
  { href: "/nutricion", icon: Heart, label: "Cuidado" },
  { href: "/evolution", icon: Sparkles, label: "Progreso" },
  { href: "/boutique", icon: ShoppingBag, label: "Boutique" },
];

const sessions = [
  { label: "Ses 1", date: "10 Feb", done: true },
  { label: "Ses 2", date: "10 Mar", done: true },
  { label: "Ses 3", date: "10 Abr", done: true },
  { label: "Ses 4", date: "10 May", done: true },
  { label: "Ses 5", date: "10 Jun", done: true },
  { label: "Ses 6", date: "10 Jul", done: true },
  { label: "Ses 7", date: "10 Ago", done: false, next: true },
  { label: "Ses 8", date: "10 Sep", done: false },
];

const dailyTips = [
  "Aplica gel de Aloe Vera puro en la zona tratada cada 12 h las primeras 48 h.",
  "Evita el sol directo 72 h después de cada sesión y usa SPF 50+ todos los días.",
  "No exfolies la zona tratada por 5 días post-sesión para evitar irritación.",
  "Hidrata bien para potenciar los resultados · ≥2 litros de agua al día.",
];

export default function HomePage() {
  const { patient, upcomingAppointments, totalUnread, cartCount } = usePatient();

  const tip = dailyTips[new Date().getDate() % dailyTips.length];
  const completedSessions = sessions.filter((s) => s.done).length;
  const totalSessionsCount = sessions.length;
  const pct = Math.round((completedSessions / totalSessionsCount) * 100);

  const recommendedProducts = products.filter((p) => p.recommended).slice(0, 2);

  return (
    <div className="animate-fade-up space-y-6 px-5 pb-8 pt-4">

      {/* ── Editorial Header ── */}
      <div className="relative flex items-center justify-between">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-gold">
            {getGreeting()}
          </p>
          <h1 className="mt-1 font-display text-3xl font-black leading-tight text-charcoal">
            {patient.name.split(" ")[0]}
            <span className="italic font-normal text-gold">.</span>
          </h1>
          <p className="mt-0.5 text-xs text-muted">
            Bienvenida a tu espacio en <span className="font-semibold text-gold-dark">Amara Studio</span>
          </p>
        </div>
        <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gold-subtle">
          <Sparkles className="h-4 w-4 text-gold-dark" />
        </div>
      </div>

      {/* ── Progress Treatment Card ── */}
      <div className="relative overflow-hidden rounded-[2rem] border border-gold/15 bg-surface p-5 shadow-sm">
        <div className="absolute right-0 top-0 -mr-6 -mt-6 h-28 w-28 rounded-full bg-gold-subtle/30 blur-2xl pointer-events-none" />

        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3 flex-1 min-w-0">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-gold-subtle px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider text-gold-dark">
                Control Depilación Láser
              </span>
              <p className="font-display text-lg font-bold text-charcoal leading-tight mt-1">
                Zonas en Tratamiento
              </p>
            </div>

            <div className="space-y-2">
              {[
                { zone: "Axilas", current: 6, total: 8, pct: 82 },
                { zone: "Bozo / Facial", current: 4, total: 6, pct: 65 },
                { zone: "Media Pierna", current: 3, total: 8, pct: 45 },
              ].map((item) => (
                <div key={item.zone} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-charcoal">{item.zone}</span>
                    <span className="text-muted">{item.current}/{item.total} ses. ({item.pct}%)</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
                    <div
                      className="h-full rounded-full bg-gold transition-all duration-500"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-16 w-16 shrink-0 mt-1">
            <svg className="h-16 w-16 -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="16" fill="none" stroke="var(--border)" strokeWidth="2.5" />
              <circle
                cx="18" cy="18" r="16" fill="none"
                stroke="var(--gold)" strokeWidth="2.5"
                strokeDasharray={`${(64 / 100) * 100.5} 100.5`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-sm font-bold text-charcoal leading-none">64%</span>
              <span className="text-[6px] text-muted uppercase font-semibold">Promedio</span>
            </span>
          </div>
        </div>

        <Link href="/evolution">
          <button className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-gold/10 bg-gold-subtle py-2.5 text-xs font-bold text-gold-dark transition-all hover:bg-gold-subtle/80 active:scale-[0.98]">
            Ver ficha clínica detallada
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </Link>
      </div>

      {/* ── Session History Chips ── */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-muted">
            Historial de sesiones
          </p>
          <span className="text-[10px] font-semibold text-gold-dark">
            {completedSessions} / {totalSessionsCount} completadas
          </span>
        </div>
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {sessions.map((s) => (
            <div
              key={s.label}
              className={`flex min-w-[62px] shrink-0 flex-col items-center gap-1 rounded-xl border px-2 py-2.5 transition-all ${
                s.done
                  ? "border-botanical/20 bg-botanical-subtle"
                  : s.next
                  ? "border-gold/30 bg-gold-subtle shadow-sm ring-1 ring-gold/20"
                  : "border-border bg-surface-muted"
              }`}
            >
              {s.done ? (
                <CheckCircle2 className="h-4 w-4 text-botanical" />
              ) : s.next ? (
                <Clock className="h-4 w-4 text-gold-dark animate-pulse" />
              ) : (
                <div className="h-4 w-4 rounded-full border-2 border-border" />
              )}
              <span className={`text-[9px] font-bold ${s.done ? "text-botanical" : s.next ? "text-gold-dark" : "text-muted"}`}>
                {s.label}
              </span>
              <span className="text-[8px] text-muted leading-none">{s.date}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Daily Tip from Specialist ── */}
      <div>
        <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.25em] text-muted">
          Consejo del día
        </p>
        <div className="relative overflow-hidden rounded-[2rem] border border-gold/15 bg-surface p-4 shadow-sm">
          <div className="absolute right-0 top-0 -mr-4 -mt-4 h-20 w-20 rounded-full bg-gold-subtle/40 blur-xl pointer-events-none" />
          <div className="flex items-start gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-gold/15">
              <Image src="/dr-jenni.jpg" alt={patient.doctor} fill className="object-cover object-top" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 mb-1">
                <p className="text-xs font-bold text-charcoal leading-none">{patient.doctor}</p>
                <span className="flex items-center gap-0.5 rounded-full bg-gold-subtle px-1.5 py-0.5 text-[8px] font-bold text-gold-dark">
                  <Star className="h-2.5 w-2.5" />
                  Tip
                </span>
              </div>
              <p className="text-[11px] text-muted leading-relaxed italic">
                &ldquo;{tip}&rdquo;
              </p>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <Link href="/chat" className="flex-1">
              <button className="flex w-full items-center justify-center gap-1 rounded-xl border border-border bg-surface-muted py-2 text-xs font-bold text-charcoal transition-colors hover:bg-gold-subtle active:scale-[0.98]">
                <MessageCircle className="h-3.5 w-3.5 text-gold-dark" />
                Consultar
              </button>
            </Link>
            <Link href="/citas" className="flex-1">
              <button className="flex w-full items-center justify-center gap-1 rounded-xl bg-gold py-2 text-xs font-bold text-white transition-all hover:brightness-105 active:scale-[0.98]">
                <Calendar className="h-3.5 w-3.5" />
                Agendar sesión
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* ── Before / After ── */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-muted">Evolución de tratamiento</p>
          <span className="text-[10px] font-semibold text-gold-dark">Sesión 6 vs Inicial</span>
        </div>
        <BeforeAfterSlider
          beforeLabel="Antes · Feb 2026"
          afterLabel="Hoy · Sesión 6"
          beforeImage="/gallery-before-legs.jpg"
          afterImage="/gallery-after-legs.jpg"
        />
      </div>

      {/* ── Recommended Products mini-preview ── */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-muted">Recomendado para ti</p>
          <Link href="/boutique" className="text-[10px] font-semibold text-gold-dark hover:underline flex items-center gap-0.5">
            Ver todo <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-1">
          {recommendedProducts.map((p) => (
            <div
              key={p.id}
              className="min-w-[180px] shrink-0 rounded-2xl border border-border bg-surface p-3 shadow-sm hover:border-gold/30 transition-all"
            >
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-gold-subtle">
                <ShoppingBag className="h-4 w-4 text-gold-dark" />
              </div>
              <p className="text-[11px] font-bold text-charcoal leading-snug line-clamp-2">{p.name}</p>
              <p className="mt-0.5 text-[9px] text-muted">{p.category}</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-xs font-black text-gold-dark">{formatCurrency(p.price)}</span>
                <Link href="/boutique">
                  <button className="rounded-lg bg-gold-subtle px-2 py-1 text-[9px] font-bold text-gold-dark hover:bg-gold hover:text-white transition-all">
                    Ver
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer message */}
      <div className="rounded-[2rem] bg-gold-subtle border border-gold/15 px-4 py-3.5 text-center">
        <p className="text-[10px] text-muted">
          Piel suave y libre de vello · <span className="font-semibold text-gold-dark">Amara Studio</span> CC Plaza 75
        </p>
      </div>
    </div>
  );
}
