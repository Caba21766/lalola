import Link from "next/link";
import Image from "next/image";

export default function CardNetflix({
  href = "#",
  title = "Caballo",
  subtitle = "Card estilo Netflix",
  image = "/cards/caballo.jpg",
}) {
  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur"
    >
      <div className="relative aspect-[16/10] w-full bg-slate-900">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />

        {/* Degradé para que el texto se lea */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

        {/* Texto */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-semibold tracking-tight">{title}</h3>
          <p className="text-white/80 text-sm">{subtitle}</p>
        </div>

        {/* Borde suave hover */}
        <div className="absolute inset-0 ring-1 ring-white/10 group-hover:ring-white/20 transition" />
      </div>
    </Link>
  );
}