"use client";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import DottedSection from "@/app/components/DottedSection";

// Páginas de esta sección
const secciones = [
  {
    titulo: "Currículums de muestra",
    texto: "Diseños para un primer empleo, para personas con experiencia y para cargos directivos.",
    boton: "Ver currículums",
    enlace: "/testimonios/ejemplos",
    imagen: "/curriculum2.webp",
    alt: "Currículum de muestra",
  },
  {
    titulo: "Casos de ejemplo",
    texto: "Tres situaciones comunes, con el texto de antes y el de después.",
    boton: "Ver casos",
    enlace: "/testimonios/casos",
    imagen: "/carta.webp",
    alt: "Carta de muestra",
  },
  {
    titulo: "Opiniones",
    texto: "El lugar donde irían los comentarios de los clientes. Por ahora tiene textos de relleno.",
    boton: "Ver opiniones",
    enlace: "/testimonios/testimonios",
    imagen: "/perfil-despues.webp",
    alt: "Perfil de LinkedIn de muestra",
  },
];

// Portada de la sección Ejemplos, con un acceso a cada página
export default function EjemplosPage() {
  return (
    <>
      <Header />
      <main>
        <DottedSection hero>
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Ejemplos</h1>
            <p className="text-lg md:text-xl">Mira cómo quedan los documentos antes de pedir uno.</p>
          </div>
        </DottedSection>

        {secciones.map((s, i) => (
          <DottedSection key={s.enlace} gray={i % 2 === 0}>
            <div className={`flex flex-col gap-10 items-center ${i % 2 ? "md:flex-row-reverse" : "md:flex-row"}`}>
              <div className="flex-1 flex justify-center">
                <img src={s.imagen} alt={s.alt} className="w-full max-w-sm rounded shadow-md border border-gray-300" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl font-bold mb-4">{s.titulo}</h2>
                <p className="text-lg mb-6">{s.texto}</p>
                <Link
                  href={s.enlace}
                  className="inline-block bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 transition font-semibold"
                >
                  {s.boton}
                </Link>
              </div>
            </div>
          </DottedSection>
        ))}
      </main>
      <Footer />
    </>
  );
}
