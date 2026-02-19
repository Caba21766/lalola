export default function JavaScriptPage() {
  return (
    <section className="relative min-h-screen overflow-hidden px-6 py-32 text-slate-200">
      <div className="relative max-w-5xl mx-auto">

        {/* Badge (sin amarillo) */}
        <div className="mb-10 inline-flex items-center gap-3 rounded-full
                        border border-white/15 bg-white/5
                        px-6 py-2 text-xs font-semibold tracking-[0.3em] uppercase text-white/80">
          Domas
        </div>

        {/* Título (sin amarillo) */}
        <h1
          className="text-4xl sm:text-6xl xl:text-7xl font-extrabold
                     tracking-tight leading-[1.05]
                     bg-gradient-to-r from-white via-slate-100 to-blue-400
                     bg-clip-text text-transparent"
        >
           Estalecimiento LA LOLA
        </h1>

        {/* Subtítulo */}
        <p className="mt-10 max-w-3xl text-lg sm:text-xl text-slate-300 leading-relaxed">
          El lenguaje fundamental del desarrollo web moderno.
          Impulsa interfaces interactivas, aplicaciones completas,
          automatización de procesos y soluciones digitales escalables.
        </p>

        {/* Divider (sin amarillo) */}
        <div className="my-16 h-px w-full bg-gradient-to-r
                        from-transparent via-white/20 to-transparent" />

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <Feature
            title="Interactividad Web"
            text="Control del DOM, eventos, animaciones y experiencias de usuario dinámicas."
          />
          <Feature
            title="Frameworks Modernos"
            text="Base de tecnologías como React, Next.js, Vue y ecosistemas frontend actuales."
          />
          <Feature
            title="Backend y Automatización"
            text="Desarrollo de servidores, APIs, bots y flujos automáticos con Node.js."
          />
          <Feature
            title="Integraciones y APIs"
            text="Conexión con servicios externos, bases de datos y sistemas empresariales."
          />
        </div>

        {/* Cierre (sin amarillo) */}
        <div className="mt-20 rounded-3xl border border-white/10
                        bg-white/5 p-10 backdrop-blur">
          <p className="text-lg text-slate-200 leading-relaxed">
            Dominar Estalecimiento LA LOLA permite crear soluciones reales,
            escalables y adaptadas a las necesidades actuales
            del mercado digital y empresarial.
          </p>
        </div>

      </div>
    </section>
  );
}

/* ================= FEATURE ================= */

function Feature({ title, text }) {
  return (
    <div className="group relative rounded-2xl border border-white/10
                    bg-white/5 p-8 transition
                    hover:border-blue-400/40">

      {/* Hover glow azul (suave y coherente) */}
      <div className="absolute inset-0 rounded-2xl opacity-0
                      group-hover:opacity-100 transition
                      bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.18),transparent_70%)]" />

      <div className="relative">
        <h3 className="text-xl font-semibold text-white mb-3">
          {title}
        </h3>
        <p className="text-slate-300 leading-relaxed">
          {text}
        </p>
      </div>
    </div>
  );
}