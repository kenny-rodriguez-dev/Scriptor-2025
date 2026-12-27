"use client";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { useTheme } from "@/app/theme-provider";

// Por ahora el contacto es de ejemplo, no envía mensajes
export default function ContactoPage() {
  const { darkMode } = useTheme();

  return (
    <>
      <Header />
      <main
        className={`min-h-screen flex items-center justify-center px-6 pt-32 pb-16 text-center ${
          darkMode ? "bg-black text-white" : "bg-white text-gray-800"
        }`}
      >
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contacto</h1>
          <p className="text-lg mb-8">
            Este sitio es una demostración. Aquí iría el formulario para pedir un
            servicio, pero no se reciben pedidos ni datos.
          </p>
          <Link
            href="/"
            className="inline-block bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 transition font-semibold"
          >
            Volver al inicio
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
