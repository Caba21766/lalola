'use client';

import { useCallback, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import CardNetflix from '@/components/CardNetflix';

const HERO_IMAGES = ['/hero/frente13.png', '/hero/frente11.png', '/hero/frente12.png'];

function Slide({ src, className = '', inClass = '', priority = false }) {
  return (
    <div className={['absolute inset-0', className, inClass].join(' ')}>
      {/* Fondo blur (solo para estética) */}
      <Image
        src={src}
        alt=""
        fill
        priority={priority}
        sizes="100vw"
        quality={45}
        className="object-cover scale-110 blur-xl brightness-90"
      />
      <div className="absolute inset-0 bg-black/10" />

      {/* ✅ Imagen principal: CUBRE TODO el hero */}
      <Image
        src={src}
        alt="Hero"
        fill
        priority={priority}
        sizes="100vw"
        quality={90}
        className="object-cover object-[center_65%]"
      />
    </div>
  );
}

export default function HeroAlt() {
  const [index, setIndex] = useState(0);

  // animación slide
  const [prevSrc, setPrevSrc] = useState(null);
  const [dir, setDir] = useState(1);
  const [phase, setPhase] = useState(0);

  // swipe
  const touchStartX = useRef(null);
  const touchCurrentX = useRef(null);

  const go = useCallback(
    (d) => {
      if (prevSrc !== null) return;
      if (HERO_IMAGES.length <= 1) return;

      const nextIndex =
        d === 1
          ? (index + 1) % HERO_IMAGES.length
          : (index - 1 + HERO_IMAGES.length) % HERO_IMAGES.length;

      setDir(d);
      setPrevSrc(HERO_IMAGES[index]);
      setIndex(nextIndex);

      setPhase(0);
      requestAnimationFrame(() => setPhase(1));
      setTimeout(() => setPrevSrc(null), 520);
    },
    [index, prevSrc]
  );

  const onTouchStart = (e) => {
    const el = e.target;
    if (el instanceof Element && el.closest('a,button,input,textarea,select')) return;

    touchStartX.current = e.touches[0].clientX;
    touchCurrentX.current = touchStartX.current;
  };

  const onTouchMove = (e) => {
    if (touchStartX.current == null) return;
    touchCurrentX.current = e.touches[0].clientX;
  };

  const onTouchEnd = () => {
    if (touchStartX.current == null || touchCurrentX.current == null) return;

    const delta = touchCurrentX.current - touchStartX.current;
    const threshold = 60;

    if (Math.abs(delta) > threshold) go(delta < 0 ? 1 : -1);

    touchStartX.current = null;
    touchCurrentX.current = null;
  };

  const activeSrc = HERO_IMAGES[index];

  const prevOut =
    dir === 1
      ? phase === 1
        ? '-translate-x-full'
        : 'translate-x-0'
      : phase === 1
        ? 'translate-x-full'
        : 'translate-x-0';

  const nextIn =
    prevSrc == null
      ? 'translate-x-0'
      : dir === 1
        ? phase === 1
          ? 'translate-x-0'
          : 'translate-x-full'
        : phase === 1
          ? 'translate-x-0'
          : '-translate-x-full';

  const showArrows = HERO_IMAGES.length > 1;

  return (
    <section
      className="relative isolate overflow-hidden bg-slate-950 min-h-[92vh] sm:min-h-screen"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Slider */}
      <div className="absolute inset-0 z-0">
        {prevSrc && (
          <Slide
            src={prevSrc}
            priority={false}
            className="will-change-transform transition-transform duration-500 ease-out"
            inClass={prevOut}
          />
        )}

        <Slide
          src={activeSrc}
          priority={index === 0 && prevSrc === null}
          className="will-change-transform transition-transform duration-500 ease-out"
          inClass={nextIn}
        />
      </div>

      {/* ✅ Overlay general (legible sin apagar demasiado) */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/10 via-black/20 to-black/45" />

      {/* Flechas */}
      {showArrows && (
        <>
          <button
            type="button"
            aria-label="Imagen anterior"
            onClick={() => go(-1)}
            className="absolute left-3 sm:left-4 top-[58%] sm:top-1/2 -translate-y-1/2 z-30
                       rounded-full bg-black/30 hover:bg-black/45
                       border border-white/20 backdrop-blur
                       p-3 text-white transition"
          >
            <ChevronLeft />
          </button>

          <button
            type="button"
            aria-label="Imagen siguiente"
            onClick={() => go(1)}
            className="absolute right-3 sm:right-4 top-[58%] sm:top-1/2 -translate-y-1/2 z-30
                       rounded-full bg-black/30 hover:bg-black/45
                       border border-white/20 backdrop-blur
                       p-3 text-white transition"
          >
            <ChevronRight />
          </button>
        </>
      )}

      {/* Contenido */}
      <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-6 text-center pt-[84px] sm:pt-[96px] pb-14 sm:pb-24">

        {/*<div className="flex justify-center mb-8 sm:mb-14">
          <span
            className="inline-flex items-center gap-3 px-5 sm:px-6 py-2 rounded-full
                       border border-white/20 bg-white/5 backdrop-blur
                       text-white text-[10px] sm:text-xs font-semibold tracking-[0.35em] uppercase"
          >
            <ShieldIcon />
            Institución reconocida
          </span>
        </div>

        <h1 className="text-3xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.05] text-slate-950">
          Establecimiento
          <span className="block mt-3 text-slate-900">La Lola</span>
        </h1>*/}


        <div className="mt-6 sm:mt-12 flex justify-center">
          <Image
            src="/logo5.png"           // 👈 poné tu imagen acá (en /public/hero/)
            alt=""
            width={900}
            height={220}
            priority
            className="w-[92%] sm:w-[780px] xl:w-[920px] h-auto rounded-2xl
                      shadow-[0_18px_45px_rgba(0,0,0,0.35)]"
          />
        </div>


        {/*<div className="mt-12 sm:mt-28 grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-16">
          <Pilar
            icon={<AcademicIcon />}
            title="Formación continua"
            text="Procesos educativos sólidos, actualizados y alineados a la realidad tecnológica actual."
          />
          <Pilar
            icon={<TechIcon />}
            title="Conocimiento aplicado"
            text="Soluciones digitales orientadas a la optimización de procesos y la toma de decisiones."
          />
          <Pilar
            icon={<ExperienceIcon />}
            title="Experiencia institucional"
            text="Más de tres décadas formando profesionales y fortaleciendo el desarrollo productivo."
          />
        </div>*/}


        {/*<div className="mt-12 sm:mt-28 flex justify-center">
          <Link
            href="/contacto"
            className="group relative inline-flex items-center gap-4
                      rounded-xl px-10 sm:px-14 py-4 sm:py-5
                      text-white text-base sm:text-lg font-semibold tracking-wide
                      bg-gradient-to-r from-blue-500 to-blue-600
                      hover:from-blue-600 hover:to-blue-700
                      shadow-lg shadow-blue-600/30 transition"
          >
            Contacto institucional
            <ArrowIcon />
            <span className="absolute inset-0 rounded-xl ring-1 ring-white/20 group-hover:ring-white/30 transition" />
          </Link>
        </div>*/}


        {/* Cards */}
        <div className="mt-12 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <CardNetflix href="/galeria" title="Galería" subtitle="Fotos del predio y eventos" image="/hero/frente3.jpg" />
          <CardNetflix href="/eventos" title="Eventos" subtitle="Reservas y fechas disponibles" image="/hero/frente6.jpg" />
          <CardNetflix href="/contacto" title="Contacto" subtitle="Consultas y presupuestos" image="/hero/frente7.jpg" />
        </div>
      </div>
    </section>
  );
}

/* ================= PILAR ================= */
function Pilar({ icon, title, text }) {
  return (
    <div className="flex flex-col items-center text-center gap-5 sm:gap-6">
      <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl
                      bg-blue-500/10 border border-blue-400/30 text-blue-300">
        {icon}
      </div>
      <h4 className="text-lg sm:text-xl font-semibold text-white tracking-tight">{title}</h4>
      <p className="max-w-xs text-sm sm:text-base text-slate-200/90 leading-relaxed font-medium">
        {text}
      </p>
    </div>
  );
}

/* ================= ICONOS ================= */
function ShieldIcon() {
  return (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M8 1l6 3v4c0 5-3.5 7.5-6 9-2.5-1.5-6-4-6-9V4l6-3z" />
    </svg>
  );
}
function AcademicIcon() {
  return (
    <svg width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M17 4l13 6-13 6-13-6 13-6z" />
      <path d="M7 14v7c0 3 20 3 20 0v-7" />
    </svg>
  );
}
function TechIcon() {
  return (
    <svg width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="5" y="6" width="24" height="16" rx="2" />
      <path d="M12 26h10M17 22v4" />
    </svg>
  );
}
function ExperienceIcon() {
  return (
    <svg width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="17" cy="17" r="13" />
      <path d="M17 10v7l5 3" />
    </svg>
  );
}
function ArrowIcon() {
  return (
    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 14l6-6-6-6M13 8H6" />
    </svg>
  );
}
function ChevronLeft() {
  return (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 18l-6-7 6-7" />
    </svg>
  );
}
function ChevronRight() {
  return (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M8 4l6 7-6 7" />
    </svg>
  );
}