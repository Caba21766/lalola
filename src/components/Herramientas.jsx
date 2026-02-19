'use client';

import Link from 'next/link';

const TOOLS = [
  {
    href: '/herramientas/javascript',
    title: 'Ganaderia',
    desc: '',
    image: '/herramientos/vacas.png',
  },
  {
    href: '/herramientas/n8n',
    title: 'Comidas',
    desc: '',
    image: '/herramientos/comida.png',
  },
  {
    href: '/herramientas/mysql',
    title: 'Plantaciones',
    desc: '',
    image: '/herramientos/algarrobo.png',
  },
  {
    href: '/herramientas/git',
    title: 'Folclore',
    desc: '',
    image: '/herramientos/folclore.png',
  },
  {
    href: '/herramientas/django',
    title: 'Paisajes',
    desc: '',
    image: '/herramientos/tranquera.png',
  },
];

export default function Herramientas() {
  return (
    <section className="relative overflow-hidden bg-[#020617] pt-36 pb-12">
      {/* Glow azul institucional */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -top-48 left-1/2 -translate-x-1/2
                     h-[620px] w-[90vw] rounded-full blur-3xl opacity-40"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(37,99,235,0.35), transparent 70%)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2
            className="text-4xl sm:text-5xl xl:text-6xl font-extrabold
                       bg-gradient-to-r from-white via-slate-100 to-blue-500
                       bg-clip-text text-transparent"
          >
            Proyectos
          </h2>
        </div>

        {/* ✅ 5 columnas en desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {TOOLS.map((t) => (
            <Link key={t.href} href={t.href} className="block">
              <ToolCard title={t.title} desc={t.desc} image={t.image} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= CARD ================= */

function ToolCard({ title, desc, image }) {
  return (
    <SpecialCard
      image={image}
      glow="rgba(37,99,235,0.30)"
      borderHover="hover:border-blue-400/40"
      title={title}
      desc={desc}
      fit="cover" // podés cambiar a "contain" si querés que se vea entera
    />
  );
}

/* ================= CARD BASE ================= */

function SpecialCard({ image, glow, borderHover, title, desc, fit = 'cover' }) {
  const isContain = fit === 'contain';

  return (
    <div
      className={`group cursor-pointer relative overflow-hidden rounded-3xl
                  border border-white/10
                  min-h-[240px] p-8
                  text-center flex flex-col justify-center
                  transition-all duration-300
                  hover:-translate-y-2 hover:bg-white/5 ${borderHover}`}
    >
      {/* Base */}
      <div className="absolute inset-0 bg-[#0b1220]" />

      {/* Imagen */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("${image}")`,
          backgroundSize: isContain ? '78%' : 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: isContain ? 0.95 : 0.78,
          filter: 'contrast(1.05) saturate(1.05)',
        }}
      />

      {/* overlays */}
      <div className="absolute inset-0 bg-[#020617]/20" />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 15%, ${glow}, transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-4">
        <h3
          className="text-xl font-extrabold tracking-wide text-white"
          style={{ textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}
        >
          {title}
        </h3>

        <p
          className="max-w-xs px-4 py-2 rounded-xl text-xs font-medium
                     text-white bg-white/10 backdrop-blur-md
                     border border-white/15"
        >
          {desc}
        </p>
      </div>
    </div>
  );
}