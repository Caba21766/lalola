import Image from "next/image";

export const metadata = {
  title: "Historia | La Lola ",
  description:
    "Historia, trayectoria y compromiso del Instituto de Enseñanza en Informática",
};

export default function NosotrosPage() {
  return (
    <section className="relative min-h-screen py-28 bg-transparent">
      <div className="relative max-w-6xl mx-auto px-6">
        {/* Card principal */}
        <div
          className="relative rounded-3xl bg-white/5 backdrop-blur
                     border border-white/10 px-6 sm:px-10 py-10 sm:py-16"
        >
          {/* HEADER */}
          <div className="flex flex-col items-center mb-10">
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              {/* Logo */}
              <div
                className="flex h-20 w-20 items-center justify-center
                           rounded-2xl bg-blue-500/10
                           border border-blue-400/30"
              >
                <Image
                  src="/logo2.png"
                  alt="Est La Lola"
                  width={100}
                  height={100}
                  className="object-contain"
                  priority
                />
              </div>

              {/* Título */}
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-wide text-blue-300">
                UNA HISTORIA DE COMPROMISO Y EXCELENCIA
              </h1>
            </div>

            <p className="mt-4 text-sm sm:text-base text-slate-300 text-center">
              Trayectoria + Experiencia ={" "}
              <span className="text-white font-semibold">COMPROMISO</span>
            </p>
          </div>

<div className="rounded-2xl border border-white/10 bg-zinc-950/55 p-5 sm:p-7 shadow-[0_12px_40px_rgba(0,0,0,0.55)] ring-1 ring-white/5">
  {/* Título mini estilo revista */}
  <div className="mb-5 flex items-center justify-between gap-3">
    <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs text-slate-200">
      <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
      Reseña destacada
    </p>

    <div className="hidden sm:block h-[2px] w-24 bg-gradient-to-r from-red-500/40 via-white/10 to-transparent" />
  </div>

  {/* Imagen dentro del texto (revista) */}
  <div
    className="relative overflow-hidden rounded-xl border border-white/10 bg-black/40 shadow-lg"
    style={{
      float: "left",
      width: "min(340px, 100%)",
      marginRight: "18px",
      marginBottom: "14px",
    }}
  >
    <Image
      src="/foto2.png"
      alt="Reseña histórica del Establecimiento La Lola"
      width={1200}
      height={900}
      className="h-auto w-full object-cover"
      priority
    />

    {/* degradé + caption */}
    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
    <div className="absolute bottom-2 left-3 right-3">
      <p className="text-[11px] text-slate-200/90">
        Establecimiento La Lola • Tres Isletas, Chaco
      </p>
      <div className="mt-1 h-[2px] w-12 bg-red-500/60" />
    </div>
  </div>

  {/* TEXTO */}
  <div className="text-sm sm:text-base text-slate-300 leading-relaxed space-y-6 text-justify">
    <p>
      Día de la Tradición: el <strong>10 de Noviembre de cada año</strong> la fecha fue elegida en homenaje al
      nacimiento del poeta argentino <strong>José Hernández</strong> (1834 - 1886), autor del libro{" "}
      <em>Gaucho Martín Fierro</em>.
    </p>

    <p>
      Este día es feriado nacional en todo el país. Desde 1939, cuando el congreso aprobó la ley 4756/39.
      Sin embargo, en 1975 la fecha fue establecida en todo el país.
    </p>

    <div className="grid grid-cols-2 gap-2 text-sm">
      {["Festivales", "Comidas típicas", "Músicas", "Desfiles"].map((x) => (
        <div
          key={x}
          className="rounded-xl border border-white/10 bg-black/35 px-3 py-2 text-slate-200"
        >
          {x}
        </div>
      ))}
    </div>

    <p>
      RESEÑA HISTÓRICA, ESTABLECIMIENTO LA LOLA: Dicho establecimiento, o chacra, data de sus antiguos dueños...
      (Pegá tu texto completo acá en párrafos para que se lea mejor.)
    </p>

    <p>Establecimiento La Lola...</p>

    <p>
      Establecimiento La Lola... <strong>Emprendimiento Familiar</strong> ...
    </p>
  </div>


  {/* Corta el float */}
  <div className="clear-both" />
</div>





          {/* BLOQUES */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">
            <div
              className="relative rounded-2xl bg-white/5
                         border border-white/10 p-8
                         backdrop-blur transition
                         hover:border-blue-400/40"
            >
              <h3 className="text-xl font-semibold text-white mb-4">
                Visión Establecimiento La Lola
              </h3>

              <p className="text-slate-300 leading-relaxed text-sm">
                Emprendimiento Familiar...
              </p>
            </div>

            <div
              className="relative rounded-2xl bg-white/5
                         border border-white/10 p-8
                         backdrop-blur transition
                         hover:border-blue-400/40"
            >
              <h3 className="text-xl font-semibold text-white mb-4">
                Valores que nos definen
              </h3>

              <p className="text-slate-300 leading-relaxed text-sm">
                Compromiso con la calidad educativa...
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}