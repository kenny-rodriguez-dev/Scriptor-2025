"use client";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "../theme-provider";
import { Copyright } from '@mui/icons-material';

// Pie de página
export default function Footer() {
  const { darkMode } = useTheme();

  const baseTextStyle = "text-base";

  const footerClasses = darkMode
    ? "bg-black text-white"
    : "bg-white text-gray-800";

  const hoverClass = "hover:text-purple-700";

  return (
    <footer className={`${footerClasses} ${baseTextStyle} py-8`}>
      <div className="container mx-auto px-6 lg:px-16 xl:px-24">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">

          <div className="md:col-span-1">
            <Link href="/" className="inline-block mb-4 cursor-pointer" aria-label="Homepage">
              <Image
                src="/scriptor.png"
                alt="Logo del sitio"
                width={120}
                height={32}
                priority
                className="object-contain h-8 w-auto"
              />
            </Link>
          </div>

          <div>
            <Link href="/servicios" className={`block mb-2 transition-colors duration-300 ${hoverClass}`}>
              <h3 className={`font-bold ${baseTextStyle}`}>Servicios</h3>
            </Link>
            <ul className={`space-y-1 ${baseTextStyle}`}>
              <li><Link href="/servicios/ats" className={`transition-colors duration-300 ${hoverClass}`}>Redacción de currículums para ATS</Link></li>
              <li><Link href="/servicios/linkedin" className={`transition-colors duration-300 ${hoverClass}`}>Redacción de perfiles de LinkedIn</Link></li>
              <li><Link href="/servicios/cartas" className={`transition-colors duration-300 ${hoverClass}`}>Redacción de cartas de presentación</Link></li>
              <li><Link href="/servicios/ejecutivos" className={`transition-colors duration-300 ${hoverClass}`}>Redacción de currículums ejecutivos</Link></li>
            </ul>
          </div>

          <div>
            <Link href="/precios" className={`block mb-2 transition-colors duration-300 ${hoverClass}`}>
              <h3 className={`font-bold ${baseTextStyle}`}>Precios</h3>
            </Link>
            <ul className={`space-y-1 ${baseTextStyle} mb-4`}>
            </ul>

            <Link href="/testimonios" className={`block mb-2 transition-colors duration-300 ${hoverClass}`}>
              <h3 className={`font-bold ${baseTextStyle}`}>Ejemplos</h3>
            </Link>
            <ul className={`space-y-1 ${baseTextStyle}`}>
              <li><Link href="/testimonios/ejemplos" className={`transition-colors duration-300 ${hoverClass}`}>Ejemplos de redacción de currículum</Link></li>
              <li><Link href="/testimonios/casos" className={`transition-colors duration-300 ${hoverClass}`}>Casos de ejemplo</Link></li>
              <li><Link href="/testimonios/testimonios" className={`transition-colors duration-300 ${hoverClass}`}>Opiniones</Link></li>
            </ul>
          </div>

          <div>
            <Link href="/productos/plantillas" className={`block mb-2 transition-colors duration-300 ${hoverClass}`}>
              <h3 className={`font-bold ${baseTextStyle}`}>Productos</h3>
            </Link>
            <ul className={`space-y-1 ${baseTextStyle}`}>
              <li><Link href="/productos/plantillas" className={`transition-colors duration-300 ${hoverClass}`}>Plantillas de currículum</Link></li>
              <li><Link href="/productos/kit" className={`transition-colors duration-300 ${hoverClass}`}>Kit de LinkedIn</Link></li>
            </ul>
          </div>

          <div>
            <Link href="/recursos/faq" className={`block mb-2 transition-colors duration-300 ${hoverClass}`}>
              <h3 className={`font-bold ${baseTextStyle}`}>Recursos</h3>
            </Link>
            <ul className={`space-y-1 ${baseTextStyle}`}>
              <li><Link href="/recursos/blog" className={`transition-colors duration-300 ${hoverClass}`}>Blog</Link></li>
              <li><Link href="/recursos/faq" className={`transition-colors duration-300 ${hoverClass}`}>Preguntas frecuentes (FAQ)</Link></li>
              <li><Link href="/recursos/empleo" className={`transition-colors duration-300 ${hoverClass}`}>Recursos para buscar empleo</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <div className={`flex items-center mb-4 md:mb-0 ${baseTextStyle}`}>
            <Copyright style={{ fontSize: '1rem' }} className="mr-1" />
            <span>{new Date().getFullYear()} Scriptor. Todos los derechos reservados.</span>
          </div>
          <p className={baseTextStyle}>Sitio de demostración hecho por Kenny Rodríguez</p>
        </div>
      </div>
    </footer>
  );
}
