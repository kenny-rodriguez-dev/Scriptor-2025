"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PhoneIcon from "@mui/icons-material/Phone";

import { useTheme } from "@/app/theme-provider";

// Todos los servicios
export default function ServiciosPage() {
  const { darkMode } = useTheme();

  const backgroundPatternLight = "repeating-radial-gradient(circle, rgba(0,0,0,0.2) 0, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 40px)";
  const backgroundPatternDark = "repeating-radial-gradient(circle, rgba(255,255,255,0.2) 0, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 40px)";

  const getSectionStyles = (isAlternate) => {
    const baseBackground = darkMode
      ? (isAlternate ? "bg-gray-900" : "bg-black")
      : (isAlternate ? "bg-gray-100" : "bg-white");
    const textColor = darkMode ? "text-white" : "text-gray-800";
    const backgroundPattern = darkMode ? backgroundPatternDark : backgroundPatternLight;

    return {
      className: `relative py-16 ${baseBackground} ${textColor}`,
      style: {
        backgroundImage: backgroundPattern,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      },
    };
  };


  return (
    <>
      <Header />
      <main>
        <section
          id="nuestros-servicios-hero"
          className={`relative flex items-center justify-center min-h-screen pt-32 ${darkMode ? 'bg-black text-white' : 'bg-white text-gray-800'}`}
          style={{
            backgroundImage: darkMode ? backgroundPatternDark : backgroundPatternLight,
            backgroundSize: "40px 40px",
            backgroundPosition: "center",
          }}
        >
          <div className="container mx-auto px-6 text-center relative z-10">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Nuestros Servicios
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
              Currículums, cartas de presentación y perfiles de LinkedIn.
            </p>

            <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-8">
              <Link href="/contacto">
                <button className="flex items-center justify-center bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                  <CheckCircleIcon color="success" className="mr-2" />
                  Ver planes
                </button>
              </Link>
              <Link href="/contacto">
                <button className="flex items-center justify-center bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                   <PhoneIcon className="mr-2" style={{ color: 'white' }} />
                  Escríbenos
                </button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 max-w-4xl mx-auto">
              <div className="flex flex-col items-center md:flex-row md:justify-center">
                <CheckCircleIcon style={{ color: darkMode ? "#fff" : "#000" }} />
                <p className="text-sm mt-2 md:mt-0 md:ml-2 text-center md:text-left">
                  Currículum adaptado al puesto
                </p>
              </div>
              <div className="flex flex-col items-center md:flex-row md:justify-center">
                 <CheckCircleIcon style={{ color: darkMode ? "#fff" : "#000" }} />
                <p className="text-sm mt-2 md:mt-0 md:ml-2 text-center md:text-left">
                  Archivo Word y PDF
                </p>
              </div>
               <div className="flex flex-col items-center md:flex-row md:justify-center">
                 <CheckCircleIcon style={{ color: darkMode ? "#fff" : "#000" }} />
                <p className="text-sm mt-2 md:mt-0 md:ml-2 text-center md:text-left">
                  Atención personal
                </p>
              </div>
            </div>
          </div>
        </section>

        <section {...getSectionStyles(false)}>
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="flex justify-center">
                 <img
                    src="/curriculum.webp"
                    alt="Currículum"
                    className="rounded shadow-md w-full max-w-[400px] h-auto md:max-h-[400px] object-contain object-top"
                 />
              </div>
              <div className="text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Currículum
                </h2>
                <p className="mb-4 font-bold">
                  Currículums con un formato que los sistemas ATS pueden leer.
                </p>
                <p className="text-base mb-4">
                  Ordenamos tu experiencia, usamos las palabras de la oferta y revisamos la ortografía.
                </p>
                 <div className="flex mt-2 justify-center">
                    <Link href="/servicios/ats">
                        <button className="bg-purple-600 text-white px-10 py-3 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                        Ver más
                        </button>
                    </Link>
                 </div>
              </div>
            </div>
          </div>
        </section>

        <section {...getSectionStyles(true)}>
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
               <div className="text-center md:text-left md:order-1">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Carta de presentación
                </h2>
                <p className="mb-4 font-bold">
                  Cartas de presentación escritas para cada puesto.
                </p>
                <p className="text-base mb-4">
                  Contamos por qué te interesa el puesto y qué puedes aportar, en menos de una página.
                </p>
                 <div className="flex mt-2 justify-center">
                    <Link href="/servicios/cartas">
                        <button className="bg-purple-600 text-white px-10 py-3 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                        Ver más
                        </button>
                    </Link>
                 </div>
              </div>
              <div className="flex justify-center md:order-2">
                 <img
                    src="/carta.webp"
                    alt="Carta de presentación"
                    className="rounded shadow-md w-full max-w-[400px] h-auto md:max-h-[400px] object-contain object-top"
                 />
              </div>
            </div>
          </div>
        </section>

         <section {...getSectionStyles(false)}>
           <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
               <div className="flex justify-center">
                  <img
                     src="/perfil-despues.webp"
                     alt="Perfil de LinkedIn"
                     className="rounded shadow-md w-full max-w-[400px] h-auto md:max-h-[400px] object-contain object-top"
                  />
               </div>
               <div className="text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Perfil de LinkedIn
                </h2>
                <p className="mb-4 font-bold">
                  Un perfil de LinkedIn completo y fácil de entender.
                </p>
                <p className="text-base mb-4">
                  Mejoramos el titular, el resumen, la experiencia y las habilidades.
                 </p>
                  <div className="flex mt-2 justify-center">
                     <Link href="/servicios/linkedin">
                        <button className="bg-purple-600 text-white px-10 py-3 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                          Ver más
                        </button>
                     </Link>
                  </div>
               </div>
             </div>
           </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
