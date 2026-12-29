"use client";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import DottedSection from "@/app/components/DottedSection";
import { useTheme } from "@/app/theme-provider";

// Casos inventados para mostrar cómo cambia un texto. No son clientes reales
const casos = [
  {
    titulo: "Estudiante que busca prácticas",
    problema: "Tenía varios proyectos de la universidad, pero en el currículum solo aparecían las materias.",
    antes: "Estudiante responsable con ganas de aprender.",
    despues: "Estudiante de administración. Hice el plan de ventas de una panadería para la materia de proyectos.",
    cambios: ["Los proyectos pasaron al inicio", "Se quitó la lista de materias", "Quedó en una página"],
    imagen: "/curriculum.webp",
  },
  {
    titulo: "Vendedora que quiere pasar a otra área",
    problema: "Quería trabajar en atención a clientes por internet, pero su currículum solo hablaba de ventas en tienda.",
    antes: "Encargada de ventas y otras funciones.",
    despues: "Atendí a unos 40 clientes al día y respondí los mensajes de la tienda en redes sociales.",
    cambios: ["Se explicó qué hacía cada día", "Se agregaron los programas que usa", "Se escribió una carta para el cambio de área"],
    imagen: "/carta.webp",
  },
  {
    titulo: "Técnico con muchos años de trabajo",
    problema: "Tenía cuatro páginas y era difícil encontrar lo más reciente.",
    antes: "Mantenimiento, reparación, instalación, soporte, compras, inventario y más.",
    despues: "Dirigí a un equipo de cinco técnicos y organicé el mantenimiento de tres locales.",
    cambios: ["Pasó de cuatro páginas a dos", "Los trabajos antiguos quedaron resumidos", "El perfil de LinkedIn dice lo mismo"],
    imagen: "/curriculum3.webp",
  },
];

// Página de casos: el texto antes y después
export default function CasosPage() {
  const { darkMode } = useTheme();
  const caja = darkMode ? "bg-gray-800" : "bg-white shadow";

  return (
    <>
      <Header />
      <main>
        <DottedSection hero>
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Casos de ejemplo</h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto">
              Tres situaciones comunes y cómo cambia el texto en cada una. Los casos son inventados.
            </p>
          </div>
        </DottedSection>

        {casos.map((caso, i) => (
          <DottedSection key={caso.titulo} gray={i % 2 === 0}>
            <div className={`flex flex-col gap-10 items-center ${i % 2 ? "md:flex-row-reverse" : "md:flex-row"}`}>
              <img
                src={caso.imagen}
                alt="Documento de muestra"
                className="w-full max-w-xs rounded shadow-md border border-gray-300"
              />
              <div className="flex-1">
                <h2 className="text-2xl md:text-3xl font-bold mb-3">{caso.titulo}</h2>
                <p className="mb-6">{caso.problema}</p>
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className={`rounded-lg p-4 border-l-4 border-gray-400 ${caja}`}>
                    <h3 className="font-bold mb-1">Antes</h3>
                    <p>{caso.antes}</p>
                  </div>
                  <div className={`rounded-lg p-4 border-l-4 border-purple-600 ${caja}`}>
                    <h3 className="font-bold mb-1">Después</h3>
                    <p>{caso.despues}</p>
                  </div>
                </div>
                <h3 className="font-bold mb-2">Qué cambió</h3>
                <ul className="list-disc pl-6 space-y-1">
                  {caso.cambios.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </DottedSection>
        ))}

        <DottedSection gray>
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6">¿Quieres ver los diseños?</h2>
            <Link
              href="/testimonios/ejemplos"
              className="inline-block bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 transition font-semibold"
            >
              Ver currículums de muestra
            </Link>
          </div>
        </DottedSection>
      </main>
      <Footer />
    </>
  );
}
