'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

import HomeIcon from '@mui/icons-material/Home';
import SchoolIcon from '@mui/icons-material/School';
import InfoIcon from '@mui/icons-material/Info';
import ContactMailIcon from '@mui/icons-material/ContactMail';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      if (current > lastScroll && current > 80) setHidden(true);
      else setHidden(false);
      setLastScroll(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScroll]);

  return (
    <nav
      className={`fixed top-0 left-0 z-50
      w-screen
      transition-transform duration-300
      ${hidden ? '-translate-y-full' : 'translate-y-0'}
      bg-[#020617]/90 backdrop-blur-md border-b border-white/10`}
    >
      {/* ⬇️ ESTE ES EL CAMBIO CLAVE */}
      <div className="flex h-16 items-center justify-between px-10">

        {/* LOGO — PEGADO A LA IZQUIERDA */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo6.png"
            alt="Est La Lola"
            width={36}
            height={36}
            priority
          />
          <span className="text-[17px] font-semibold tracking-[0.08em] text-white">
            Est La Lola
          </span>
        </Link>

        {/* LINKS — PEGADOS A LA DERECHA */}
        <div className="hidden md:flex items-center gap-10">
          <NavItem href="/" active={pathname === '/'} icon={<HomeIcon fontSize="small" />}>
            Inicio
          </NavItem>
          <NavItem href="/Trabajo" active={pathname === '/Trabajo'} icon={<SchoolIcon fontSize="small" />}>
            Trabajos
          </NavItem>
          <NavItem href="/nosotros" active={pathname === '/nosotros'} icon={<InfoIcon fontSize="small" />}>
            Historia
          </NavItem>
          <NavItem href="/contacto" active={pathname === '/contacto'} icon={<ContactMailIcon fontSize="small" />}>
            Contacto
          </NavItem>
        </div>

        {/* BOTÓN MOBILE */}
        <button
          className="md:hidden text-slate-200"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* MENÚ MOBILE */}
      {open && (
        <div className="md:hidden bg-[#020617] border-t border-white/10">
          <div className="px-6 py-6 space-y-4">
            <MobileItem href="/" setOpen={setOpen}>Inicio</MobileItem>
            <MobileItem href="/cursos" setOpen={setOpen}>Cursos</MobileItem>
            <MobileItem href="/nosotros" setOpen={setOpen}>Nosotros</MobileItem>
            <MobileItem href="/contacto" setOpen={setOpen}>Contacto</MobileItem>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ===== Desktop nav item ===== */

function NavItem({ href, icon, children, active }) {
  return (
    <Link
      href={href}
      className={`group relative flex items-center gap-2
      text-[15px] font-medium tracking-[0.04em]
      ${active ? 'text-white' : 'text-slate-300 hover:text-white'}
      transition`}
    >
      {icon}
      {children}
      <span
        className={`absolute -bottom-3 left-0 h-[2px] w-full rounded-full
        transition-transform duration-300 origin-left
        ${active ? 'bg-blue-500 scale-x-100' : 'bg-blue-500 scale-x-0 group-hover:scale-x-100'}`}
      />
    </Link>
  );
}

function MobileItem({ href, children, setOpen }) {
  return (
    <Link
      href={href}
      onClick={() => setOpen(false)}
      className="block text-[16px] font-medium tracking-wide text-slate-300 hover:text-white transition"
    >
      {children}
    </Link>
  );
}
