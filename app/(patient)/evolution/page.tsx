import { PageHeader } from "@/components/layout/page-header";
import { BeforeAfterSlider } from "@/components/evolution/before-after-slider";
import { MetricChart } from "@/components/evolution/metric-chart";
import { TreatmentTimeline } from "@/components/evolution/treatment-timeline";
import { Zap, Shield, Info } from "lucide-react";

export default function EvolutionPage() {
  return (
    <div className="animate-fade-up pb-8">
      <PageHeader
        title="Mi Progreso"
        subtitle="Control de sesiones y evolución del tratamiento"
      />

      <div className="space-y-5 px-4">

        {/* ── Quick stats ── */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Sesiones",    value: "6/8",   icon: "⚡", sub: "Completadas" },
            { label: "Reducción",   value: "72%",   icon: "📉", sub: "De densidad" },
            { label: "Eficacia",    value: "Alta",  icon: "🎯", sub: "Alma Soprano" },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-surface p-3 text-center shadow-sm">
              <span className="text-xl">{s.icon}</span>
              <p className="mt-1 font-display text-lg font-black text-charcoal leading-none">{s.value}</p>
              <p className="text-[9px] text-muted mt-0.5">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* ── Metric Chart (density/area/thickness over time) ── */}
        <div>
          <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.3em] text-muted">
            Evolución del vello
          </p>
          <MetricChart />
        </div>

        {/* ── Before / After (laser legs photos) ── */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-muted">
              Comparativa fotográfica
            </p>
            <span className="flex items-center gap-1 rounded-full bg-botanical-light px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-botanical">
              <Shield className="h-3 w-3" /> Privado
            </span>
          </div>

          <BeforeAfterSlider
            beforeLabel="Antes · Feb 2026"
            afterLabel="Sesión 6 · Jun 2026"
            beforeImage="/gallery-before-legs.jpg"
            afterImage="/gallery-after-legs.jpg"
          />

          <div className="mt-3 flex items-start gap-2 rounded-xl bg-surface-muted p-3 border border-border">
            <Info className="h-4 w-4 shrink-0 text-gold mt-0.5" />
            <p className="text-[10px] leading-relaxed text-muted">
              Imágenes confidenciales de seguimiento. Visibles solo para ti y tu especialista en Amara Studio.
            </p>
          </div>
        </div>

        {/* ── Treatment Timeline ── */}
        <div>
          <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.3em] text-muted">
            Línea de tiempo
          </p>
          <TreatmentTimeline />
        </div>

      </div>
    </div>
  );
}
