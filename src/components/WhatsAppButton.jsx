'use client';

import WhatsAppIcon from '@mui/icons-material/WhatsApp';

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/543644379957"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Contactar por WhatsApp"
    >
      {/* Glow */}
      <span className="absolute inset-0 rounded-full blur-xl opacity-40
                       bg-green-500 group-hover:opacity-60 transition" />

      {/* Botón */}
      <span
        className="relative flex h-14 w-14 items-center justify-center rounded-full
                   bg-green-500 hover:bg-green-600
                   text-white shadow-xl shadow-green-500/30
                   transition"
      >
        <WhatsAppIcon fontSize="large" />
      </span>
    </a>
  );
}
