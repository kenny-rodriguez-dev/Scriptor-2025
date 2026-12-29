"use client";
import { useState } from "react";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import DottedSection from "@/app/components/DottedSection";
import { useTheme } from "@/app/theme-provider";
import { articulos, categorias } from "./articulos";

// Artículos por página
const POR_PAGINA = 6;

// Quito tildes y mayúsculas para que "curriculum" encuentre "Currículum"
const limpiar = (texto) =>
  texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// Lista de artículos con buscador, categorías y páginas
export default function BlogPage() {
  const { darkMode } = useTheme();
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todos");
  const [pagina, setPagina] = useState(1);

  // Artículos que coinciden con la búsqueda y la categoría
  const encontrados = articulos.filter(
    (a) =>
      (categoria === "Todos" || a.categoria === categoria) &&
      limpiar(`${a.titulo} ${a.resumen} ${a.categoria}`).includes(limpiar(busqueda.trim()))
  );
  const totalPaginas = Math.ceil(encontrados.length / POR_PAGINA);
  const visibles = encontrados.slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);

  const boton = (activo) =>
    `px-4 py-2 rounded-md font-semibold transition cursor-pointer hover:bg-purple-600 hover:text-white ${
      activo
        ? "bg-purple-600 text-white"
        : darkMode ? "bg-gray-700 text-white" : "bg-gray-200 text-gray-800"
    }`;

  return (
    <>
      <Header />
      <main>
        <DottedSection hero>
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Blog</h1>
            <p className="text-lg md:text-xl mb-8">
              Consejos cortos sobre currículums, entrevistas, cartas y LinkedIn.
            </p>
            <input
              type="search"
              value={busqueda}
              onChange={(e) => {
                setBusqueda(e.target.value);
                setPagina(1);
              }}
              placeholder="Buscar un artículo"
              aria-label="Buscar un artículo"
              className={`w-full max-w-xl px-4 py-3 rounded-md border mb-6 ${
                darkMode ? "bg-gray-800 border-gray-500" : "bg-white border-gray-400"
              }`}
            />
            <div className="flex flex-wrap justify-center gap-3">
              {categorias.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setCategoria(c);
                    setPagina(1);
                  }}
                  className={boton(categoria === c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </DottedSection>

        <DottedSection gray>
          {visibles.length === 0 && (
            <p className="text-center text-lg">No hay artículos con esa búsqueda.</p>
          )}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibles.map((a) => (
              <Link
                key={a.slug}
                href={`/recursos/blog/${a.slug}`}
                className={`rounded-lg p-6 flex flex-col border-t-4 border-purple-600 hover:-translate-y-1 transition-transform ${
                  darkMode ? "bg-gray-800" : "bg-white shadow"
                }`}
              >
                <span className={`text-sm font-semibold mb-2 ${darkMode ? "text-purple-300" : "text-purple-700"}`}>
                  {a.categoria}
                </span>
                <h2 className="text-xl font-bold mb-2">{a.titulo}</h2>
                <p className="mb-4 grow">{a.resumen}</p>
                <span className="font-semibold">Leer</span>
              </Link>
            ))}
          </div>
          {totalPaginas > 1 && (
            <div className="flex justify-center gap-3 mt-10">
              {Array.from({ length: totalPaginas }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setPagina(i + 1)}
                  aria-label={`Página ${i + 1}`}
                  className={boton(pagina === i + 1)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </DottedSection>
      </main>
      <Footer />
    </>
  );
}
