import WorkIcon from '@mui/icons-material/Work';
import BuildCircleIcon from '@mui/icons-material/BuildCircle';

export const metadata = {
  title: "Trabajos | Est La Lola",
  description: "",
};

export default function CursosPage() {
  return (
    <section className="relative bg-[#020617] min-h-screen pt-36 pb-20 overflow-hidden">

      {/* Glow de fondo */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute top-0 left-1/2 h-[480px] w-[90vw] -translate-x-1/2
                     rounded-full blur-3xl opacity-40"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(37,99,235,0.35), transparent 70%)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-20">

          {/* TÍTULO INSTITUCIONAL */}
          <h1
            className="
              text-4xl sm:text-5xl xl:text-6xl
              font-extrabold tracking-tight
              bg-gradient-to-r from-white via-slate-100 to-blue-500
              bg-clip-text text-transparent
            "
          >
            Trabajos
          </h1>

          {/* Subrayado */}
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

          {/* Descripción */}
          <p className="mt-10 max-w-2xl mx-auto text-slate-300 text-lg leading-relaxed">
            Establecimiento LA LOLA.
          </p>
        </div>

        {/* ================= GRID CURSOS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Curso 1 */}
          <div
            className="relative rounded-3xl bg-white/5 backdrop-blur
                       border border-white/10 p-10
                       hover:border-blue-400/40 transition"
          >
            <div className="flex items-center gap-4 mb-6">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl
                           bg-blue-500/10 border border-blue-400/30"
              >
                <WorkIcon className="text-blue-400" />
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-wide text-white">
                  Establecimiento La Lola
                </h2>
                <span className="text-sm text-slate-400">
                  Alquiler
                </span>
              </div>
            </div>

            <div className="text-sm text-slate-300 leading-relaxed mb-6">
              <span className="font-semibold text-white">Establecimiento LA LOLA.:</span><br />
              Establecimiento LA LOLA.
            </div>

            <div
              className="pt-6 border-t border-white/10
                         text-sm text-slate-400 flex gap-4 flex-wrap"
            >
              <span>✔ Comidas.</span>
              <span>✔ Pasar el Dia.</span>
              <span>✔ Cabalgatas.</span>
            </div>
          </div>

          {/* Curso 2 */}
          <div
            className="relative rounded-3xl bg-white/5 backdrop-blur
                       border border-white/10 p-10
                       hover:border-blue-400/40 transition"
          >
            <div className="flex items-center gap-4 mb-6">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl
                           bg-blue-500/10 border border-blue-400/30"
              >
                <BuildCircleIcon className="text-blue-400" />
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-wide text-white">
                  Establecimiento LA LOLA.
                </h2>
                <span className="text-sm text-slate-400">
                  Establecimiento LA LOLA.
                </span>
              </div>
            </div>

            <div className="text-sm text-slate-300 leading-relaxed mb-6">
              <span className="font-semibold text-white">Comidas</span><br />
              Establecimiento LA LOLA.
            </div>

            <div
              className="pt-6 border-t border-white/10
                         text-sm text-slate-400 flex gap-4 flex-wrap"
            >
              <span>✔ Comidas.</span>
              <span>✔ Pasar el Dia.</span>
              <span>✔ Cabalgatas.</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
