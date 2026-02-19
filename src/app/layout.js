import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Sora } from "next/font/google";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sora",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Instituto IEI",
  description: "Plataforma educativa",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body
        className={`
          ${sora.variable}
          ${geistSans.variable}
          ${geistMono.variable}
          antialiased text-white font-[var(--font-sora)] bg-black
        `}
      >
        <div className="relative min-h-screen overflow-hidden">
          {/* Fondo Netflix (SIN azul) */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-zinc-950 to-black" />

          {/* Glow rojo arriba */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div
              className="absolute -top-56 left-1/2 -translate-x-1/2
                         h-[700px] w-[90vw] rounded-full blur-3xl opacity-50"
              style={{
                background:
                  "radial-gradient(circle at 50% 0%, rgba(239,68,68,0.35), transparent 70%)",
              }}
            />
          </div>

          {/* Viñeta cine */}
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.92)_100%)]" />

          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <WhatsAppButton />
        </div>
      </body>
    </html>
  );
}