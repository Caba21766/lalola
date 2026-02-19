'use client';

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function Trayectoria() {
  return (
    <section className="relative bg-[#020617] py-36 overflow-hidden">

      {/* Fondo institucional */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.18),transparent_60%)]" />

      <div className="relative max-w-6xl mx-auto px-6">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-28">

          {/* Título con degradé BLANCO → AZUL */}
          

          <Image
            src="/foto2.png"   // poné tu imagen en /public/titulos/trayectoria.png
            alt="Trayectoria"
            width={700}
            height={180}
            className="mx-auto h-auto w-[260px] sm:w-[420px] xl:w-[520px]"
            priority
          />

          {/* Subrayado institucional */}
          <div className="mt-6 flex justify-center">
            <span
              className="relative h-[3px] w-28 rounded-full
                         bg-gradient-to-r from-white to-blue-500"
            >
              <span
                className="absolute inset-0 blur-md opacity-60
                           bg-gradient-to-r from-white to-blue-500"
              />
            </span>
          </div>

          {/* Bajada opcional (sutil, institucional) */}
          <p className="mt-10 max-w-2xl mx-auto text-slate-300 text-lg leading-relaxed font-medium">
            Nuestro proyecto...!!!
          </p>
        </div>

        {/* ================= CARDS ================= 
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14">

          <StatCard
            icon={<BriefcaseIcon />}
            label="Experiencia"
            value={30}
            suffix="+"
            footer="Años de trayectoria"
          />

          <StatCard
            icon={<UsersIcon />}
            label="Alumnos egresados"
            value={15400}
            prefix="+"
            footer="en nuestras ofertas educativas"
          />

        </div>*/}
      </div>
    </section>
  );
}

/* ================= CARD ================= */

function StatCard({ icon, label, value, prefix = "", suffix = "", footer }) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          animateCount();
        }
      },
      { threshold: 0.4 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  const animateCount = () => {
    const duration = 2200;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  return (
    <div
      ref={ref}
      className="
        relative rounded-3xl
        bg-gradient-to-br from-[#0b1220] to-[#020617]
        border border-blue-500/20
        p-16 text-center
        transition-all duration-300
        hover:-translate-y-2 hover:border-blue-400/40
        shadow-2xl
      "
    >
      {/* Glow */}
      <div
        className="
          absolute inset-0 rounded-3xl opacity-0
          hover:opacity-100 transition
          bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.25),transparent_65%)]
        "
      />

      <div className="relative flex flex-col items-center gap-8">

        {/* Icono */}
        <div className="text-blue-500">
          {icon}
        </div>

        {/* Label */}
        <span className="text-xs tracking-[0.35em] uppercase text-slate-300">
          {label}
        </span>

        {/* Número */}
        <div className="text-5xl sm:text-6xl font-extrabold text-white">
          {prefix}{count.toLocaleString()}{suffix}
        </div>

        {/* Footer */}
        <p className="text-slate-400 text-sm uppercase tracking-wider">
          {footer}
        </p>
      </div>
    </div>
  );
}

/* ================= ICONOS ================= */

function BriefcaseIcon() {
  return (
    <svg width="52" height="52" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="6" y="14" width="40" height="28" rx="3" />
      <path d="M18 14V10h16v4" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg width="52" height="52" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="18" cy="20" r="6" />
      <circle cx="34" cy="20" r="6" />
      <path d="M8 40c0-6 20-6 20 0M24 40c0-6 20-6 20 0" />
    </svg>
  );
}
