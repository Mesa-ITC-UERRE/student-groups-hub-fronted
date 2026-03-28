"use client";

import {
  ArrowRight,
  BookOpen,
  Calendar,
  Eye,
  EyeOff,
  Sparkles,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const highlights = [
  {
    icon: Users,
    title: "120+ Grupos",
    description: "Encuentra tu comunidad entre más de cien grupos activos.",
  },
  {
    icon: Calendar,
    title: "Eventos Semanales",
    description: "Hackathons, conciertos, talleres y más cada semana.",
  },
  {
    icon: BookOpen,
    title: "Crece con Otros",
    description: "Conecta con estudiantes que comparten tus intereses.",
  },
];

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* ── Left Panel: Branding ── */}
      <div className="relative isolate hidden flex-col bg-gradient-to-br from-[#4C1D95] via-[#7C3AED] to-[#8B5CF6] justify-between overflow-hidden lg:flex lg:w-[55%]">
        {/* Decorative elements */}
        <div
          className="absolute -left-32 -top-32 size-96 rounded-full bg-violet-400/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-40 -right-40 size-80 rounded-full bg-amber-400/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute left-1/2 top-1/3 size-64 rounded-full bg-white/5 blur-[100px]"
          aria-hidden="true"
        />

        {/* Floating dots */}
        <div
          className="absolute left-[15%] top-[20%] size-2 rounded-full bg-amber-400/60"
          aria-hidden="true"
        />
        <div
          className="absolute right-[25%] top-[40%] size-1.5 rounded-full bg-white/30"
          aria-hidden="true"
        />
        <div
          className="absolute left-[40%] bottom-[30%] size-2.5 rounded-full bg-violet-400/50"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-1 flex-col justify-between p-12 xl:p-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <span className="font-heading text-lg font-extrabold text-white">
                U
              </span>
            </div>
            <div>
              <p className="font-heading text-sm font-bold text-white">
                Student Groups Hub
              </p>
              <p className="text-[10px] font-medium uppercase tracking-widest text-white/50">
                Universidad Regiomontana
              </p>
            </div>
          </Link>

          {/* Main message */}
          <div className="my-auto max-w-lg py-12">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/80 backdrop-blur-sm">
              <Sparkles className="size-3.5" />
              Bienvenido a tu comunidad
            </div>

            <h1 className="animate-fade-up delay-100 mt-8 font-heading text-4xl font-extrabold leading-[1.1] text-white xl:text-5xl">
              Donde cada
              <br />
              estudiante
              <span className="mt-1 block text-amber-300">
                encuentra su lugar.
              </span>
            </h1>

            <p className="animate-fade-up delay-200 mt-6 max-w-sm text-base leading-relaxed text-white/60">
              Únete a la red de grupos estudiantiles más grande de U-ERRE y
              transforma tu experiencia universitaria.
            </p>

            {/* Feature highlights */}
            <div className="animate-fade-up delay-300 mt-10 flex flex-col gap-5">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
                      <Icon className="size-5 text-white/80" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-sm text-white/50">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom quote */}
          <div className="animate-fade-up delay-500">
            <blockquote className="border-l-2 border-amber-400/40 pl-4">
              <p className="text-sm italic text-white/50">
                &ldquo;Gracias a Student Groups Hub encontré mi equipo de
                robótica y ahora competimos juntos a nivel nacional.&rdquo;
              </p>
              <footer className="mt-2 text-xs font-medium text-white/40">
                — María Alejandra, Ing. Mecatrónica
              </footer>
            </blockquote>
          </div>
        </div>
      </div>

      {/* ── Right Panel: Form ── */}
      <div className="flex flex-1 flex-col justify-center bg-white px-6 py-12 sm:px-12 lg:px-16 xl:px-24">
        {/* Mobile logo */}
        <div className="mb-10 lg:hidden">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-lg bg-violet-700">
              <span className="font-heading text-sm font-extrabold text-white">
                U
              </span>
            </div>
            <span className="font-heading text-sm font-bold text-zinc-900">
              Student Groups Hub
            </span>
          </Link>
        </div>

        <div className="mx-auto w-full max-w-[400px]">
          {/* Header */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-zinc-900 sm:text-3xl">
              {isSignUp ? "Crea tu cuenta" : "Bienvenido de vuelta"}
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              {isSignUp
                ? "Regístrate para unirte a grupos y eventos."
                : "Inicia sesión para continuar en tu comunidad."}
            </p>
          </div>

          {/* Form */}
          <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
            {isSignUp && (
              <div className="space-y-1.5">
                <Label
                  htmlFor="name"
                  className="text-xs font-semibold uppercase tracking-wider text-zinc-700"
                >
                  Nombre completo
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Tu nombre"
                  className="h-11 rounded-xl border-border bg-zinc-50/50 px-4 text-sm placeholder:text-zinc-300 focus-visible:border-violet-600 focus-visible:ring-violet-600/20"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <Label
                htmlFor="email"
                className="text-xs font-semibold uppercase tracking-wider text-zinc-700"
              >
                Correo institucional
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="tu.nombre@u-erre.mx"
                className="h-11 rounded-xl border-border bg-zinc-50/50 px-4 text-sm placeholder:text-zinc-300 focus-visible:border-violet-600 focus-visible:ring-violet-600/20"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="password"
                  className="text-xs font-semibold uppercase tracking-wider text-zinc-700"
                >
                  Contraseña
                </Label>
                {!isSignUp && (
                  <Link
                    href="#"
                    className="text-xs font-medium text-violet-700 hover:text-violet-700-dark"
                  >
                    ¿Olvidaste tu contraseña?
                  </Link>
                )}
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="h-11 rounded-xl border-border bg-zinc-50/50 px-4 pr-11 text-sm placeholder:text-zinc-300 focus-visible:border-violet-600 focus-visible:ring-violet-600/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 transition-colors hover:text-zinc-900"
                  aria-label={
                    showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                  }
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="h-11 w-full rounded-xl bg-violet-700 font-heading text-sm font-bold shadow-[0_4px_14px_rgba(91,33,182,0.3)] transition-all hover:bg-violet-800 hover:shadow-[0_8px_24px_rgba(91,33,182,0.25)]"
            >
              {isSignUp ? "Crear Cuenta" : "Iniciar Sesión"}
              <ArrowRight className="ml-1 size-4" />
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-7">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-3 text-xs text-zinc-400">
                o continúa con
              </span>
            </div>
          </div>

          {/* Social login */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="h-11 rounded-xl border-border text-sm font-medium text-zinc-700 hover:bg-zinc-50/80"
            >
              <svg
                className="mr-2 size-4"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Google
            </Button>
            <Button
              variant="outline"
              className="h-11 rounded-xl border-border text-sm font-medium text-zinc-700 hover:bg-zinc-50/80"
            >
              <svg
                className="mr-2 size-4"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.18 0-.36-.02-.53-.06-.01-.07-.02-.15-.02-.23 0-1.09.52-2.23 1.22-3.04.76-.87 2.01-1.55 2.99-1.55.06 0 .12.01.18.02.02.07.04.14.04.21zm2.64 16.99c-.18.38-.39.76-.64 1.14-.38.58-.87 1.16-1.54 1.16-.57 0-.97-.37-1.61-.37-.66 0-1.09.38-1.63.38-.6 0-1.06-.54-1.48-1.12-.87-1.19-1.55-3.04-1.55-4.78 0-2.81 1.83-4.3 3.62-4.3.68 0 1.25.44 1.69.44.39 0 1.03-.47 1.81-.47.29 0 1.33.03 2.02.97-1.27.78-2.15 2.71-.69 4.95z" />
              </svg>
              Apple
            </Button>
          </div>

          {/* Switch mode */}
          <p className="mt-8 text-center text-sm text-zinc-400">
            {isSignUp ? "¿Ya tienes cuenta?" : "¿No tienes cuenta?"}{" "}
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="font-semibold text-violet-700 hover:text-violet-700-dark"
            >
              {isSignUp ? "Inicia sesión" : "Regístrate"}
            </button>
          </p>

          {/* Back to home */}
          <div className="mt-6 text-center">
            <Link
              href="/"
              className="text-xs text-zinc-400 transition-colors hover:text-zinc-900"
            >
              ← Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
