"use client";

import React, { useState, useEffect } from "react";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { useTheme } from "@/app/theme-provider";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

// Fondo de puntos
const dottedPattern = (dark) =>
  dark
    ? "repeating-radial-gradient(circle,rgba(255,255,255,.2)0,rgba(255,255,255,.2)2px,transparent 2px,transparent 40px)"
    : "repeating-radial-gradient(circle,rgba(0,0,0,.2)0,rgba(0,0,0,.2)2px,transparent 2px,transparent 40px)";

// Página de cartas de presentación
export default function CartasPage() {
  const { darkMode } = useTheme();

  const [openFAQ, setOpenFAQ] = useState(null);
  const toggleFAQ = (i) => setOpenFAQ(openFAQ === i ? null : i);

  const faq = [
    {
      title: "¿Las empresas leen las cartas?",
      content:
        "Depende de cada una. Si la oferta la pide, hay que enviarla.",
    },
    {
      title:
        "¿Qué errores debo evitar?",
      content:
        "Repetir el currículum, escribir demasiado y enviar la misma carta a todas las empresas.",
    },
    {
      title: "¿La carta viene en los planes?",
      content:
        "Sí, en la mayoría. En la página de precios se ve qué incluye cada uno.",
    },
    {
      title: "¿La escriben para un puesto?",
      content:
        "Sí. Necesitamos la oferta o el nombre del puesto.",
    },
    {
      title: "¿Puedo editarla?",
      content:
        "Sí, te la enviamos en Word.",
    },
  ];

  return (
    <>
      <Header />

      <section
        className={`relative flex items-center justify-center min-h-screen pt-32 ${
          darkMode ? "bg-black text-white" : "bg-white text-gray-800"
        } text-center`}
        style={{
          backgroundImage: dottedPattern(darkMode),
          backgroundSize: "40px 40px",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-6 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Cartas de presentación
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
            Una página para contar por qué te interesa el puesto.
          </p>

          <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-10">
            <a href="/precios">
              <button className="flex items-center justify-center bg-purple-600 text-white py-3 px-8 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                <CheckCircleIcon color="success" className="mr-2" />
                Ver planes
              </button>
            </a>
            <a href="/contacto">
              <button className="flex items-center justify-center bg-purple-600 text-white py-3 px-8 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                <CheckCircleIcon color="success" className="mr-2" />
                Escríbenos
              </button>
            </a>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              "Adaptado al puesto",
              "Archivo Word editable",
              "Atención personal",
            ].map((txt, i) => (
              <li
                key={i}
                className="flex flex-col items-center text-center md:flex-row md:items-center md:justify-start"
              >
                <CheckCircleIcon
                  className="mr-0 md:mr-2 flex-shrink-0"
                  style={{ color: darkMode ? "#fff" : "#000" }}
                />
                <span className="mt-1 md:mt-0 text-sm md:text-base">{txt}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className={`py-24 ${
          darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800"
        }`}
        style={{
          backgroundImage: dottedPattern(darkMode),
          backgroundSize: "40px 40px",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Cartas de presentación
            </h2>
            <p className="text-lg md:text-xl leading-relaxed text-justify mx-auto">
              La escribimos contigo, a partir de la oferta y de lo que quieres contar. Queda
              corta, clara y con tu forma de hablar.
            </p>
          </div>
        </div>
      </section>

      <section
        className={`py-16 ${
          darkMode ? "bg-gray-900 text-gray-300" : "bg-gray-100 text-gray-800"
        }`}
        style={{
          backgroundImage: dottedPattern(darkMode),
          backgroundSize: "40px 40px",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              ¿Qué es una carta de presentación?
            </h2>
            <p className="text-lg leading-relaxed text-justify mx-auto">
              Es un texto corto que acompaña al currículum. Explica a qué puesto postulas,
              por qué te interesa y qué puedes aportar.
            </p>
          </div>
        </div>
      </section>

      <section
        className={`py-16 ${
          darkMode ? "bg-black text-gray-300" : "bg-white text-gray-800"
        }`}
        style={{
          backgroundImage: dottedPattern(darkMode),
          backgroundSize: "40px 40px",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
            Para qué sirve
          </h2>
          <div className="max-w-3xl mx-auto space-y-6 text-left text-lg leading-relaxed">
            <p>
              El currículum muestra qué hiciste. La carta cuenta por qué te
              interesa el puesto y qué puedes aportar.
            </p>

            <ul className="list-disc pl-6 space-y-6">
              <li>
                <strong>Completa tu currículum:</strong> puedes explicar con tus
                palabras un proyecto o un logro que en el currículum ocupa una
                sola línea.
              </li>
              <li>
                <strong>Ayuda si tienes poca experiencia:</strong> es un buen
                lugar para hablar de tus estudios, cursos y ganas de aprender.
              </li>
              <li>
                <strong>Muestra interés:</strong> se nota cuando la escribes para
                esa empresa y no envías la misma a todas.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section
        className={`py-16 ${
          darkMode ? "bg-gray-900 text-gray-300" : "bg-gray-100 text-gray-800"
        }`}
        style={{
          backgroundImage: dottedPattern(darkMode),
          backgroundSize: "40px 40px",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Cómo las hacemos
          </h2>
          <p className="text-lg max-w-3xl mx-auto mb-10">
            Cuidamos tres cosas en cada carta.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Adaptado al puesto",
                text: "Usamos la información de la oferta y de la empresa.",
              },
              {
                title: "Texto corto",
                text: "Tres o cuatro párrafos, en una sola página.",
              },
              {
                title: "Revisión",
                text: "Revisamos la ortografía antes de enviarla.",
              },
            ].map(({ title, text }) => (
              <div
                key={title}
                className={`p-6 rounded shadow ${
                  darkMode ? "bg-gray-800" : "bg-white"
                }`}
              >
                <h3 className="text-xl font-semibold mb-2">{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className={`py-20 ${
          darkMode ? "bg-black text-gray-300" : "bg-white text-gray-800"
        }`}
        style={{
          backgroundImage: dottedPattern(darkMode),
          backgroundSize: "40px 40px",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-10">
            Preguntas Frecuentes
          </h2>
          <div className="max-w-4xl mx-auto text-left">
            {faq.map((item, i) => (
              <div
                key={i}
                className={`
                  rounded-md p-4 mb-3 cursor-pointer
                  ${darkMode ? "bg-gray-800" : "bg-gray-100"}
                  hover:bg-purple-600/20 hover:shadow-[0_0_10px_rgba(128,0,128,0.2)]
                  transition-all duration-700
                `}
                onClick={() => toggleFAQ(i)}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-medium">{item.title}</span>
                  <span className="text-purple-600 font-bold text-xl">
                    {openFAQ === i ? "−" : "+"}
                  </span>
                </div>
                <div
                  className={`overflow-hidden transition-all duration-700 ease-in-out ${
                    openFAQ === i
                      ? "max-h-40 opacity-100 mt-2"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="pt-2">{item.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
