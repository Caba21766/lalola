import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

export const metadata = {
  title: "Contacto | Instituto IEI",
  description: "Información de contacto del Instituto de Enseñanza en Informática",
};

export default function ContactoPage() {
  return (
    <section className="relative bg-[#020617] min-h-screen pt-36 pb-20 overflow-hidden">

      {/* Glow de fondo */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute top-0 left-1/2 h-[480px] w-[90vw]
                     -translate-x-1/2 rounded-full blur-3xl opacity-40"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(37,99,235,0.35), transparent 70%)',
          }}
        />
      </div>

      <div className="relative max-w-5xl mx-auto px-6">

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
            Información de Contacto
          </h1>

          {/* Subrayado */}
          <div className="mt-6 flex justify-center">
            <span
              className="relative h-[3px] w-32 rounded-full
                         bg-gradient-to-r from-white to-blue-500"
            >
              <span
                className="absolute inset-0 blur-md opacity-60
                           bg-gradient-to-r from-white to-blue-500"
              />
            </span>
          </div>

          {/* Descripción */}
          <p className="mt-10 max-w-xl mx-auto text-slate-300 text-lg leading-relaxed">
            Estamos disponibles para responder tus consultas y brindarte
            toda la información que necesites.
          </p>
        </div>

        {/* ================= CARD PRINCIPAL ================= */}
        <div
          className="relative rounded-3xl bg-white/5 backdrop-blur
                     border border-white/10 px-10 py-12"
        >
          <div className="space-y-8">

            {/* Dirección */}
            <div className="flex items-start gap-5">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl
                           bg-blue-500/10 border border-blue-400/30"
              >
                <LocationOnIcon className="text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">
                  Dirección
                </h3>
                <p className="text-slate-400 text-sm">
                  Tres Isletas – Chaco
                </p>
              </div>
            </div>

            {/* Teléfono */}
            <div className="flex items-start gap-5 border-t border-white/10 pt-8">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl
                           bg-blue-500/10 border border-blue-400/30"
              >
                <PhoneIcon className="text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">
                  Celular
                </h3>
                <p className="text-slate-400 text-sm">
                  3644-339572
                </p>
              </div>
            </div>

            {/* Horarios */}
            <div className="flex items-start gap-5 border-t border-white/10 pt-8">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl
                           bg-blue-500/10 border border-blue-400/30"
              >
                <AccessTimeIcon className="text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">
                  Horario de atención
                </h3>
                <p className="text-slate-400 text-sm">
                  Lunes a viernes de 8:00 a 20:00 hs.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* ================= CTA =================
        <div className="mt-16 text-center">
          <a
            href="https://wa.me/543644379957"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center justify-center
              rounded-xl px-10 py-4
              text-sm font-semibold tracking-wide
              text-white
              bg-gradient-to-r from-blue-500 to-blue-600
              hover:from-blue-600 hover:to-blue-700
              shadow-lg shadow-blue-600/25
              transition
            "
          >
            Contactanos por WhatsApp
          </a>
        </div> */}

      </div>
    </section>
  );
}
