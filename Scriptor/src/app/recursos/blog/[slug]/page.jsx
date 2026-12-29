import { notFound } from "next/navigation";
import { articulos } from "../articulos";
import Articulo from "./Articulo";

// Creo una página por cada artículo de la lista
export function generateStaticParams() {
  return articulos.map((a) => ({ slug: a.slug }));
}

// Título de la pestaña del navegador
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const articulo = articulos.find((a) => a.slug === slug);
  return articulo ? { title: `${articulo.titulo} | Scriptor`, description: articulo.resumen } : {};
}

// Busca el artículo por su dirección
export default async function ArticuloPage({ params }) {
  const { slug } = await params;
  const articulo = articulos.find((a) => a.slug === slug);
  if (!articulo) notFound();

  // Muestro primero los de la misma categoría
  const otros = articulos
    .filter((a) => a.slug !== slug)
    .sort((a, b) => (b.categoria === articulo.categoria) - (a.categoria === articulo.categoria))
    .slice(0, 3);

  return <Articulo articulo={articulo} otros={otros} />;
}
