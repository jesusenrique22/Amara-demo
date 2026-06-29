"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, ShieldCheck, Sparkles } from "lucide-react";
import { AmaraLogo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { amara as clinic } from "@/lib/clinics";
import { aestheticDoctor } from "@/lib/mock-data";
import { useTheme } from "@/lib/theme-context";

type Role = "patient" | "doctor";

const DEMO_CREDENTIALS = {
  patient: { email: "maria.gonzalez@amara.studio", password: "amara2026" },
  doctor:  { email: aestheticDoctor.email, password: "amara2026" },
};

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const roleParam = searchParams.get("role");
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [role, setRole] = useState<Role>(roleParam === "doctor" ? "doctor" : "patient");
  const [email, setEmail] = useState(DEMO_CREDENTIALS.patient.email);
  const [password, setPassword] = useState("amara2026");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  function switchRole(r: Role) {
    setRole(r);
    setEmail(DEMO_CREDENTIALS[r].email);
    setPassword("amara2026");
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((res) => setTimeout(res, 900));
    router.push(role === "doctor" ? "/doctor" : "/home");
  }

  return (
    <div className="relative flex min-h-dvh flex-col md:flex-row overflow-hidden bg-background">
      
      {/* ── PANEL IZQUIERDO (Editorial - Solo Desktop/Tablet) ── */}
      <div className="relative hidden md:flex md:w-[45%] flex-col justify-between overflow-hidden bg-stone-900 p-12 text-white">
        {/* Background Image with warm overlay */}
        <div className="absolute inset-0">
          <Image
            src="/gallery-makeup2.png"
            alt="Amara Studio Editorial"
            fill
            className="object-cover object-center filter brightness-[0.65]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#302e2d] via-[#302e2d]/40 to-black/20" />
        </div>

        {/* Header content */}
        <div className="relative z-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur-md transition-all hover:bg-white/20 active:scale-[0.98]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Volver al inicio
          </Link>
        </div>

        {/* Branding Slogan */}
        <div className="relative z-10 max-w-[340px] space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-gold backdrop-blur-sm">
            <Sparkles className="h-3 w-3" />
            Experiencia Única
          </span>
          <h2 className="font-display text-[2.5rem] font-black leading-tight text-white">
            Tu piel suave,
            <br />
            <span className="italic font-normal text-gold">libre & radiante</span>
            <br />
            siempre.
          </h2>
          <p className="text-xs text-white/70 leading-relaxed">
            {clinic.description}
          </p>
        </div>

        {/* Footer text */}
        <div className="relative z-10 text-[10px] text-white/40 tracking-wider">
          © 2026 AMARA STUDIO · CC PLAZA 75
        </div>
      </div>

      {/* ── PANEL DERECHO (Formulario de Login) ── */}
      <div className="relative flex flex-1 flex-col justify-between">
        
        {/* Back Link on Mobile Only */}
        <header className="relative z-20 flex items-center justify-between border-b border-border/60 bg-background/90 px-5 py-3.5 backdrop-blur-md md:border-b-0 md:bg-transparent">
          <Link
            href="/"
            className="flex md:hidden h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-4 text-xs font-bold uppercase tracking-wider text-muted shadow-sm transition-all hover:border-gold/40 hover:text-charcoal active:scale-[0.98]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Inicio
          </Link>
          <div className="ml-auto flex items-center gap-3">
            <ThemeToggle compact className="h-9 w-9 shrink-0 rounded-full bg-surface shadow-sm" />
          </div>
        </header>

        {/* Form Container */}
        <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-8 md:py-16">
          <div className="w-full max-w-[400px]">
            {/* Glassmorphism Card */}
            <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-surface/75 p-6 sm:p-8 shadow-xl backdrop-blur-md">
              
              <div className="mb-6 text-center">
                <div className="mb-5 flex justify-center">
                  <AmaraLogo size="md" variant={isDark ? "dark" : "light"} />
                </div>
                <h1 className="font-display text-2xl font-black text-charcoal">
                  Portal Privado
                </h1>
                <p className="mt-1.5 text-xs text-muted leading-relaxed">
                  Ingresa tus credenciales para acceder a tu historial.
                </p>
              </div>

              {/* Role Switcher */}
              <div className="mb-6 flex rounded-2xl border border-border bg-background-dark/45 p-1">
                {(["patient", "doctor"] as Role[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => switchRole(r)}
                    className={`flex-1 rounded-xl py-2 text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
                      role === r
                        ? "border border-border bg-surface text-charcoal shadow-sm"
                        : "text-muted hover:text-charcoal"
                    }`}
                  >
                    {r === "patient" ? "Paciente" : "Especialista"}
                  </button>
                ))}
              </div>

              {/* Auto Demo Helper Badge */}
              <div className="mb-5 rounded-2xl border border-gold/20 bg-gold-subtle/40 p-3.5">
                <div className="mb-1 flex items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
                  </span>
                  <p className="text-[9px] font-bold uppercase tracking-widest text-gold-dark">
                    Credenciales Demo
                  </p>
                </div>
                <p className="text-xs font-mono text-charcoal truncate">{DEMO_CREDENTIALS[role].email}</p>
                <p className="mt-0.5 text-[10px] text-muted font-mono">Clave: amara2026</p>
              </div>

              {/* Form fields */}
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="mb-1 block text-[9px] font-bold uppercase tracking-widest text-muted">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background-dark/30 px-4 py-2.5 text-sm text-charcoal outline-none transition-all focus:border-gold/60 focus:bg-surface focus:ring-4 focus:ring-gold/5"
                    required
                  />
                </div>

                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <label className="block text-[9px] font-bold uppercase tracking-widest text-muted">
                      Contraseña
                    </label>
                    <button
                      type="button"
                      className="text-[9px] font-bold text-gold-dark uppercase tracking-wide hover:opacity-85"
                    >
                      ¿Olvidó clave?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-xl border border-border bg-background-dark/30 px-4 py-2.5 pr-11 text-sm text-charcoal outline-none transition-all focus:border-gold/60 focus:bg-surface focus:ring-4 focus:ring-gold/5"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted transition-colors hover:text-charcoal"
                      tabIndex={-1}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="group relative mt-2 flex w-full items-center justify-center overflow-hidden rounded-xl bg-gold py-3 text-sm font-bold text-white transition-all active:scale-[0.98] hover:brightness-105 disabled:opacity-70 shadow-md shadow-gold/10"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Iniciando...
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5">
                      Ingresar al Portal
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  )}
                </button>
              </form>

              {/* Encryption Footer Icons */}
              <div className="mt-6 flex items-center justify-center gap-4 border-t border-border pt-4 text-center">
                <div className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-muted">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold" />
                  SSL
                </div>
                <div className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-muted">
                  <Lock className="h-3.5 w-3.5 text-gold" />
                  Cifrado
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Small footer text */}
        <p className="pb-4 text-center text-xs text-muted md:pb-6">
          ¿No posee cuenta?{" "}
          <span className="cursor-pointer font-bold text-gold-dark hover:underline">
            Solicítela en recepción
          </span>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-background" />}>
      <LoginForm />
    </Suspense>
  );
}
