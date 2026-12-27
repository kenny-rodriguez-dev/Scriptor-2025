"use client";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import DottedSection from "@/app/components/DottedSection";
import { useTheme } from "@/app/theme-provider";

// Artículo completo y otros tres para seguir leyendo
export default function Articulo({ articulo, otros }) {
  const { darkMode } = useTheme();
  const tarjeta = darkMode ? "bg-gray-800" : "bg-white shadow";
  const enlace = `font-semibold hover:underline ${darkMode ? "text-purple-300" : "text-purple-700"}`;

  return (
    <>
      <Header />
      <main>
        <DottedSection hero>
          <article className={`max-w-3xl mx-auto rounded-lg p-6 md:p-10 ${tarjeta}`}>
            <Link href="/recursos/blog" className={enlace}>
              Volver al blog
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold mt-6 mb-3">{articulo.titulo}</h1>
            <p className="text-lg mb-8">{articulo.resumen}</p>
            {articulo.secciones.map((s) => (
              <section key={s.titulo} className="mb-8">
                <h2 className="text-2xl font-bold mb-3">{s.titulo}</h2>
                <p>{s.texto}</p>
                {s.lista && (
                  <ul className="list-disc pl-6 mt-3 space-y-1">
                    {s.lista.map((punto) => (
                      <li key={punto}>{punto}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>
        </DottedSection>

        <DottedSection gray>
          <h2 className="text-3xl font-bold mb-8 text-center">Otros artículos</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {otros.map((a) => (
              <Link key={a.slug} href={`/recursos/blog/${a.slug}`} className={`rounded-lg p-6 ${tarjeta}`}>
                <h3 className="text-lg font-bold mb-2">{a.titulo}</h3>
                <p>{a.resumen}</p>
              </Link>
            ))}
          </div>
        </DottedSection>
      </main>
      <Footer />
    </>
  );
}
