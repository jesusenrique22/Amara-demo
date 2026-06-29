"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  LogOut,
  MessageSquare,
  Send,
  Users,
  Video,
  MapPin,
  ChevronRight,
  Zap,
  TrendingUp,
  Star,
  X,
} from "lucide-react";
import { AmaraLogo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import {
  doctorUser,
  doctorPatients,
  doctorTodayAppointments,
  type Appointment,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

type Tab = "dashboard" | "patients" | "agenda";

const ZONES_DETAIL = [
  { zone: "Axilas",        sesiones: 6, total: 8, pct: 82 },
  { zone: "Bozo/Facial",  sesiones: 4, total: 6, pct: 65 },
  { zone: "Media Pierna", sesiones: 3, total: 8, pct: 45 },
];

function useSharedAppointments(): Appointment[] {
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    if (typeof window === "undefined") return doctorTodayAppointments;
    try {
      const stored = localStorage.getItem("amara_appointments");
      return stored ? JSON.parse(stored) : doctorTodayAppointments;
    } catch {
      return doctorTodayAppointments;
    }
  });

  useEffect(() => {
    function refresh() {
      try {
        const stored = localStorage.getItem("amara_appointments");
        if (stored) setAppointments(JSON.parse(stored));
      } catch {}
    }

    // Listen for same-window changes dispatched by patient portal
    window.addEventListener("amara_appointments_changed", refresh);
    // Listen for cross-tab changes
    window.addEventListener("storage", (e) => {
      if (e.key === "amara_appointments") refresh();
    });

    return () => {
      window.removeEventListener("amara_appointments_changed", refresh);
    };
  }, []);

  return appointments;
}

export default function DoctorPage() {
  const [tab, setTab] = useState<Tab>("dashboard");
  const [noteTarget, setNoteTarget] = useState<string | null>(null);
  const [noteText, setNoteText] = useState("");
  const [sentNotes, setSentNotes] = useState<string[]>([]);
  const [expandedPatient, setExpandedPatient] = useState<string | null>(null);

  const sharedAppointments = useSharedAppointments();

  // Merge mock today appointments with any patient-booked ones
  const allAppointments = [
    ...doctorTodayAppointments,
    ...sharedAppointments.filter(
      (a) => !doctorTodayAppointments.find((d) => d.id === a.id)
    ),
  ];

  function sendNote(patientId: string) {
    if (!noteText.trim()) return;
    setSentNotes((prev) => [...prev, patientId]);
    setNoteText("");
    setNoteTarget(null);
  }

  const totalUnread = doctorPatients.reduce((acc, p) => acc + p.unreadMessages, 0);
  const confirmedToday = allAppointments.filter((a) => a.status === "confirmada").length;
  const estimatedRevenue = allAppointments.length * 35; // avg $35/session

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      {/* ── Header ── */}
      <header className="border-b border-border bg-surface px-5 pt-12 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded-2xl border border-border shadow-sm">
              <Image
                src="/dr-carlos.jpg"
                alt={doctorUser.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-semibold text-charcoal text-sm">{doctorUser.name}</p>
              <p className="text-xs text-muted">{doctorUser.specialty}</p>
              <p className="text-xs text-gold-dark">{doctorUser.instagram}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-surface-muted border border-border">
              <Bell className="h-4.5 w-4.5 text-charcoal" />
              {totalUnread > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[9px] font-bold text-white">
                  {totalUnread}
                </span>
              )}
            </div>
            <Link href="/login">
              <button className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-muted border border-border transition-colors hover:bg-red-500/10">
                <LogOut className="h-4 w-4 text-muted hover:text-danger" />
              </button>
            </Link>
          </div>
        </div>

        {/* Tab bar */}
        <div className="mt-4 flex gap-1 rounded-xl border border-border bg-background-dark p-1">
          {(["dashboard", "patients", "agenda"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-all",
                tab === t
                  ? "bg-white text-charcoal shadow-sm"
                  : "text-muted hover:text-charcoal"
              )}
            >
              {t === "dashboard" && <CheckCircle2 className="h-3.5 w-3.5" />}
              {t === "patients"  && <Users className="h-3.5 w-3.5" />}
              {t === "agenda"    && <Calendar className="h-3.5 w-3.5" />}
              {t === "dashboard" ? "Panel" : t === "patients" ? "Pacientes" : "Agenda"}
            </button>
          ))}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto pb-10">

        {/* ─── DASHBOARD ─── */}
        {tab === "dashboard" && (
          <div className="space-y-5 px-5 py-5 animate-fade-up">

            {/* Stats row — 4 cards */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Citas hoy",        value: allAppointments.length, icon: Calendar,     color: "text-brand-blue",  bg: "bg-brand-blue-light" },
                { label: "Confirmadas",       value: confirmedToday,          icon: CheckCircle2, color: "text-botanical",  bg: "bg-botanical-subtle" },
                { label: "Mensajes nuevos",   value: totalUnread,              icon: MessageSquare, color: "text-gold-dark", bg: "bg-gold-subtle" },
                { label: "Ingreso estimado",  value: `$${estimatedRevenue}`,   icon: TrendingUp,  color: "text-charcoal",   bg: "bg-stone-100" },
              ].map(({ label, value, icon: Icon, color, bg }) => (
                <div key={label} className={cn("rounded-2xl border border-border bg-surface p-3 shadow-sm flex items-center gap-3")}>
                  <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", bg)}>
                    <Icon className={cn("h-4.5 w-4.5", color)} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-display text-xl font-bold text-charcoal leading-none">{value}</p>
                    <p className="text-[10px] text-muted leading-tight mt-0.5">{label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* NEW appointments from patient portal */}
            {sharedAppointments.filter(
              (a) => !doctorTodayAppointments.find((d) => d.id === a.id)
            ).length > 0 && (
              <div className="rounded-2xl border border-gold/30 bg-gold-subtle p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="h-4 w-4 text-gold-dark" />
                  <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
                    Nueva(s) cita(s) agendadas
                  </p>
                </div>
                {sharedAppointments
                  .filter((a) => !doctorTodayAppointments.find((d) => d.id === a.id))
                  .map((apt) => (
                    <div key={apt.id} className="rounded-xl border border-gold/20 bg-white/60 p-3 mb-2 last:mb-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold text-charcoal text-sm">{apt.service}</p>
                          <p className="text-xs text-muted">{apt.professional}</p>
                          <div className="mt-1 flex gap-2 text-[10px] text-muted">
                            <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{apt.date}</span>
                            <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{apt.time}</span>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full bg-botanical-light px-2 py-0.5 text-[9px] font-bold uppercase text-botanical">
                          nueva
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {/* Today's appointments */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-muted">
                  Agenda de hoy
                </h3>
                <button onClick={() => setTab("agenda")} className="text-xs font-medium text-gold-dark">
                  Ver todo →
                </button>
              </div>
              <div className="space-y-2">
                {doctorTodayAppointments.map((apt) => (
                  <div key={apt.id} className="flex items-center gap-3 rounded-xl border border-border bg-surface px-3 py-3 shadow-sm">
                    <div className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                      apt.type === "online" ? "bg-brand-blue-light" : "bg-stone-100"
                    )}>
                      {apt.type === "online"
                        ? <Video className="h-4 w-4 text-brand-blue" />
                        : <MapPin className="h-4 w-4 text-charcoal" />
                      }
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-charcoal text-sm truncate">{apt.service}</p>
                      <p className="text-xs text-muted">{apt.time} · {apt.type === "online" ? "Telemedicina" : "Presencial"}</p>
                    </div>
                    <span className={cn(
                      "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase",
                      apt.status === "confirmada" ? "bg-botanical-light text-botanical" : "bg-gold-light text-gold-dark"
                    )}>
                      {apt.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Patients needing attention */}
            <div>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">
                Requieren atención
              </h3>
              <div className="space-y-2">
                {doctorPatients
                  .filter((p) => p.unreadMessages > 0)
                  .map((p) => (
                    <div key={p.id} className="flex items-center gap-3 rounded-xl border border-gold/20 bg-gold-subtle p-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full gold-gradient text-sm font-bold text-white">
                        {p.initials}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-charcoal text-sm">{p.name}</p>
                        <p className="text-xs text-muted">{p.treatment}</p>
                      </div>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[9px] font-bold text-white">
                        {p.unreadMessages}
                      </span>
                    </div>
                  ))}
                {doctorPatients.every((p) => p.unreadMessages === 0) && (
                  <p className="text-center text-xs text-muted py-4">✅ Sin mensajes pendientes</p>
                )}
              </div>
            </div>

            {/* Quick note */}
            <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">
                Enviar nota a paciente
              </h3>
              <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2 mb-3">
                {doctorPatients.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setNoteTarget(p.id)}
                    className={cn(
                      "shrink-0 rounded-xl border px-3 py-2 text-xs transition-all",
                      noteTarget === p.id
                        ? "border-gold bg-gold-subtle font-semibold text-gold-dark"
                        : "border-border bg-surface-muted text-muted"
                    )}
                  >
                    {p.name.split(" ")[0]}
                  </button>
                ))}
              </div>
              {noteTarget && (
                <div className="flex gap-2">
                  <input
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Escriba una nota o recomendación..."
                    className="flex-1 rounded-xl border border-border bg-surface-muted px-3 py-2 text-sm outline-none focus:border-gold/60 focus:bg-surface"
                    onKeyDown={(e) => e.key === "Enter" && sendNote(noteTarget)}
                  />
                  <button
                    onClick={() => sendNote(noteTarget)}
                    disabled={!noteText.trim()}
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all",
                      noteText.trim() ? "bg-gold text-white" : "bg-surface-muted text-muted border border-border"
                    )}
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              )}
              {sentNotes.length > 0 && (
                <p className="mt-2 text-xs text-botanical">
                  ✓ {sentNotes.length} nota(s) enviada(s) hoy
                </p>
              )}
            </div>
          </div>
        )}

        {/* ─── PATIENTS ─── */}
        {tab === "patients" && (
          <div className="space-y-3 px-5 py-5 animate-fade-up">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted">
                {doctorPatients.length} pacientes activos
              </h3>
            </div>
            {doctorPatients.map((p) => (
              <div key={p.id} className="rounded-2xl border border-border bg-surface shadow-sm overflow-hidden">
                <button
                  className="w-full p-4 text-left"
                  onClick={() => setExpandedPatient(expandedPatient === p.id ? null : p.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full gold-gradient text-sm font-bold text-white">
                      {p.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-charcoal text-sm">{p.name}</p>
                        <span className={cn(
                          "rounded-full px-2 py-0.5 text-[9px] font-bold uppercase",
                          p.status === "activa" ? "bg-botanical-light text-botanical" : "bg-gold-light text-gold-dark"
                        )}>
                          {p.status}
                        </span>
                      </div>
                      <p className="text-xs text-muted">{p.treatment}</p>
                      <div className="mt-1 flex items-center gap-3 text-[10px] text-muted">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> Última: {p.lastVisit}
                        </span>
                        {p.nextAppointment && (
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" /> Próxima: {p.nextAppointment}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {p.unreadMessages > 0 && (
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[9px] font-bold text-white">
                          {p.unreadMessages}
                        </span>
                      )}
                      <ChevronRight className={cn("h-4 w-4 text-muted transition-transform", expandedPatient === p.id && "rotate-90")} />
                    </div>
                  </div>
                </button>

                {/* Expanded patient detail */}
                {expandedPatient === p.id && (
                  <div className="border-t border-border bg-stone-50/70 p-4 space-y-3 animate-fade-up">
                    <p className="text-[9px] font-bold uppercase tracking-widest text-muted">Zonas en tratamiento</p>
                    {ZONES_DETAIL.map((z) => (
                      <div key={z.zone} className="space-y-1">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold text-charcoal">{z.zone}</span>
                          <span className="text-muted">{z.sesiones}/{z.total} ses. · {z.pct}%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-stone-200">
                          <div className="h-full rounded-full bg-gold" style={{ width: `${z.pct}%` }} />
                        </div>
                      </div>
                    ))}

                    <div className="rounded-xl border border-gold/15 bg-gold-subtle p-3">
                      <div className="flex items-center gap-1 mb-1">
                        <Star className="h-3 w-3 text-gold-dark" />
                        <p className="text-[9px] font-bold uppercase tracking-widest text-gold-dark">Última recomendación</p>
                      </div>
                      <p className="text-xs text-charcoal italic leading-relaxed">
                        &ldquo;Aplicar SPF 50+ todos los días post-sesión. Zona axilar respondiendo muy bien al tratamiento.&rdquo;
                      </p>
                    </div>

                    <button className="w-full rounded-xl border border-border bg-white py-2 text-xs font-bold text-charcoal transition-colors hover:bg-gold-subtle hover:border-gold/30">
                      Agregar recomendación
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* ─── AGENDA ─── */}
        {tab === "agenda" && (
          <div className="space-y-4 px-5 py-5 animate-fade-up">
            <div className="rounded-2xl border border-brand-blue-light bg-brand-blue-light/30 px-4 py-3">
              <p className="text-xs font-semibold text-brand-blue">📅 Hoy · {new Date().toLocaleDateString("es-VE", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
              <p className="text-xs text-muted mt-0.5">{allAppointments.length} citas programadas</p>
            </div>

            {/* Patient-booked appointments banner if any */}
            {sharedAppointments.filter((a) => !doctorTodayAppointments.find((d) => d.id === a.id)).length > 0 && (
              <div className="flex items-center gap-2 rounded-xl border border-gold/30 bg-gold-subtle px-3 py-2">
                <Zap className="h-3.5 w-3.5 text-gold-dark shrink-0" />
                <p className="text-xs text-gold-dark font-semibold">
                  {sharedAppointments.filter((a) => !doctorTodayAppointments.find((d) => d.id === a.id)).length} cita(s) nuevas agendadas por paciente
                </p>
              </div>
            )}

            {allAppointments.map((apt, i) => {
              const isNew = !doctorTodayAppointments.find((d) => d.id === apt.id);
              return (
                <div key={apt.id} className="flex gap-3 animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                  {/* Time */}
                  <div className="w-16 shrink-0 text-right">
                    <p className="text-xs font-semibold text-charcoal">{apt.time?.split(" ")[0]}</p>
                    <p className="text-[10px] text-muted">{apt.time?.split(" ")[1]}</p>
                  </div>
                  {/* Dot connector */}
                  <div className="flex flex-col items-center">
                    <div className={cn(
                      "h-3 w-3 rounded-full border-2 mt-0.5",
                      isNew ? "border-gold bg-gold animate-pulse" :
                      apt.status === "confirmada" ? "border-botanical bg-botanical" : "border-gold bg-gold"
                    )} />
                    {i < allAppointments.length - 1 && (
                      <div className="flex-1 w-px bg-stone-200 my-1" />
                    )}
                  </div>
                  {/* Card */}
                  <div className={cn("flex-1 rounded-xl border bg-surface p-3 shadow-sm mb-2", isNew ? "border-gold/30 bg-gold-subtle/30" : "border-border")}>
                    {isNew && (
                      <span className="mb-1.5 inline-flex items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-[8px] font-bold uppercase text-white">
                        <Zap className="h-2.5 w-2.5" /> Nueva
                      </span>
                    )}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-charcoal text-sm leading-tight">{apt.service}</p>
                        {isNew && apt.professional && (
                          <p className="text-xs text-muted">{apt.professional}</p>
                        )}
                        <div className="mt-1 flex items-center gap-1.5">
                          {apt.type === "online"
                            ? <Video className="h-3 w-3 text-brand-blue" />
                            : <MapPin className="h-3 w-3 text-muted" />
                          }
                          <span className="text-xs text-muted">
                            {apt.type === "online" ? "Telemedicina" : apt.location || "Presencial · Local 26"}
                          </span>
                        </div>
                      </div>
                      <span className={cn(
                        "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase",
                        apt.status === "confirmada" ? "bg-botanical-light text-botanical" : "bg-gold-light text-gold-dark"
                      )}>
                        {apt.status}
                      </span>
                    </div>
                    {apt.status === "confirmada" && (
                      <Button size="sm" className="mt-2 w-full bg-charcoal text-white hover:bg-charcoal-light">
                        {apt.type === "online" ? "Iniciar videollamada" : "Marcar como atendida"}
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-border bg-white/95 px-5 py-3 backdrop-blur-sm">
        <div className="flex items-center justify-center gap-2">
          <AmaraLogo size="sm" showText={false} />
          <p className="text-xs text-muted">Portal Especialista · Amara Studio · v1.0</p>
        </div>
      </div>
    </div>
  );
}
