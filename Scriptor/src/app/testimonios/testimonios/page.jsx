"use client";
import { useState } from "react";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import DottedSection from "@/app/components/DottedSection";
import { useTheme } from "@/app/theme-provider";

// Dejé textos de relleno porque todavía no hay opiniones de clientes reales
const opiniones = [
  { id: 1, servicio: "Currículum", texto: "Aquí va una opinión sobre el diseño del currículum." },
  { id: 2, servicio: "Currículum", texto: "Aquí va una opinión sobre el tiempo de entrega." },
  { id: 3, servicio: "Carta", texto: "Aquí va una opinión sobre la carta de presentación." },
  { id: 4, servicio: "LinkedIn", texto: "Aquí va una opinión sobre el perfil de LinkedIn." },
  { id: 5, servicio: "LinkedIn", texto: "Aquí va una opinión sobre los textos para contactar." },
  { id: 6, servicio: "Carta", texto: "Aquí va una opinión sobre la atención." },
];

// Opciones para filtrar
const servicios = ["Todas", "Currículum", "Carta", "LinkedIn"];

// Página de opiniones
export default function OpinionesPage() {
  const { darkMode } = useTheme();
  const [servicio, setServicio] = useState("Todas");
  const visibles = opiniones.filter((o) => servicio === "Todas" || o.servicio === servicio);

  return (
    <>
      <Header />
      <main>
        <DottedSection hero>
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Opiniones (ejemplo)</h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
              Así se verían las opiniones de los clientes. Por ahora son textos de relleno.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {servicios.map((s) => (
                <button
                  key={s}
                  onClick={() => setServicio(s)}
                  className={`px-6 py-3 rounded-md font-semibold transition cursor-pointer hover:bg-purple-600 hover:text-white ${
                    servicio === s
                      ? "bg-purple-600 text-white"
                      : darkMode ? "bg-gray-700 text-white" : "bg-gray-200 text-gray-800"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </DottedSection>

        <DottedSection gray>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibles.map((o) => (
              <div key={o.id} className={`rounded-lg p-6 ${darkMode ? "bg-gray-800" : "bg-white shadow"}`}>
                <div className="flex items-center gap-4 mb-4">
                  <img src="/avatar.svg" alt="" className="w-12 h-12 rounded-full" />
                  <div>
                    <h2 className="font-bold">Cliente de ejemplo {o.id}</h2>
                    <p className="text-sm">{o.servicio}</p>
                  </div>
                </div>
                <p>{o.texto}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/testimonios/casos"
              className="inline-block bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 transition font-semibold"
            >
              Ver casos de ejemplo
            </Link>
          </div>
        </DottedSection>
      </main>
      <Footer />
    </>
  );
}
