"use client";

import React, { useState } from "react";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { useTheme } from "@/app/theme-provider";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

// Fondo de puntos
const dottedPattern = (darkMode) =>
  darkMode
    ? "repeating-radial-gradient(circle, rgba(255,255,255,0.2) 0, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 40px)"
    : "repeating-radial-gradient(circle, rgba(0,0,0,0.2) 0, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 40px)";

// Primera sección
function HeroLinkedInSection() {
  const { darkMode } = useTheme();

  return (
    <section
      className={`relative flex items-center justify-center min-h-screen ${
        darkMode ? "bg-black text-white" : "bg-white text-gray-800"
      } pt-32 text-center`}
      style={{
        backgroundImage: dottedPattern(darkMode),
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6 relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Perfiles de LinkedIn
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Un perfil completo ayuda a que te encuentren y entiendan qué haces.
          </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-10">
          <a href="/precios">
            <button className="flex items-center justify-center bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
              <CheckCircleIcon color="success" className="mr-2" />
              Ver planes
            </button>
          </a>
          <a href="/contacto">
            <button className="flex items-center justify-center bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
              <CheckCircleIcon color="success" className="mr-2" />
              Escríbenos
            </button>
          </a>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            "Titular claro",
            "Ordena tu experiencia y tus habilidades",
            "Imagen de portada",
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
  );
}

// Descripción del servicio
function DescriptionLinkedInSection() {
  const { darkMode } = useTheme();

  return (
    <section
      className={`py-16 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800"
      }`}
      style={{
        backgroundImage: dottedPattern(darkMode),
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Perfiles de LinkedIn
        </h2>
        <p className="text-lg mb-6">
          Muchos reclutadores buscan personas en LinkedIn. Con un titular claro, un resumen corto y tu experiencia al día, es más fácil que te encuentren y entiendan qué haces.
        </p>
        <a
          href="/precios"
          className="inline-block bg-purple-600 text-white px-10 py-3 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer"
        >
          Comenzar
        </a>
      </div>
    </section>
  );
}

// Lo que se mejora del perfil
function ServiceWritingSection({ data, activeIndex, toggle }) {
  const { darkMode } = useTheme();

  return (
    <section
      className={`py-20 ${
        darkMode ? "bg-black text-white" : "bg-white text-gray-800"
      }`}
      style={{
        backgroundImage: dottedPattern(darkMode),
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
          Qué mejoramos
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="flex justify-center md:col-span-1">
            <img
              src="/perfil-despues.webp"
              alt="Perfil de ejemplo"
              className="rounded shadow-md w-[400px] h-auto object-contain"
            />
          </div>

          <div className="md:col-span-2 space-y-2 self-center md:mt-4">
            {data.map((item, i) => {
              const open = activeIndex === i;
              return (
                <div
                  key={i}
                  className={`
                    rounded-md p-3 cursor-pointer
                    ${darkMode ? "bg-gray-800" : "bg-gray-50"}
                    hover:bg-purple-600/20 hover:shadow-[0_0_10px_rgba(128,0,128,0.2)]
                    transition-all duration-700
                  `}
                  onClick={() => toggle(i)}
                >
                  <div className="flex items-center justify-between">
                    <h3
                      className={`text-base font-semibold ${
                        darkMode ? "text-gray-100" : "text-gray-900"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <span className="text-purple-600 font-bold">
                      {open ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className={`overflow-hidden transition-all duration-700 ease-in-out ${
                      open ? "max-h-60 opacity-100 mt-2" : "max-h-0 opacity-0"
                    }`}
                  >
                    <p
                      className={`text-base ${
                        darkMode ? "text-gray-100" : "text-gray-800"
                      }`}
                    >
                      {item.content}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// La uso para las secciones que solo tienen texto
function SimpleSection({ children, bgDark }) {
  const { darkMode } = useTheme();
  const base = bgDark
    ? darkMode
      ? "bg-gray-900 text-white"
      : "bg-gray-100 text-gray-800"
    : darkMode
    ? "bg-black text-white"
    : "bg-white text-gray-800";

  return (
    <section
      className={`py-16 ${base}`}
      style={{
        backgroundImage: dottedPattern(darkMode),
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      {children}
    </section>
  );
}

// Preguntas frecuentes
function FAQSection({ data, active, toggle }) {
  const { darkMode } = useTheme();

  return (
    <section
      className={`py-20 ${
        darkMode ? "bg-black text-white" : "bg-white text-gray-800"
      }`}
      style={{
        backgroundImage: dottedPattern(darkMode),
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">
          Preguntas Frecuentes
        </h2>

        <div className="max-w-4xl mx-auto space-y-2">
          {data.map((item, i) => {
            const open = active === i;
            return (
              <div
                key={i}
                className={`
                  rounded-md p-3 cursor-pointer
                  ${darkMode ? "bg-gray-800" : "bg-gray-50"}
                  hover:bg-purple-600/20 hover:shadow-[0_0_10px_rgba(128,0,128,0.2)]
                  transition-all duration-700
                `}
                onClick={() => toggle(i)}
              >
                <div className="flex items-center justify-between">
                  <h3
                    className={`text-base font-semibold ${
                      darkMode ? "text-gray-100" : "text-gray-900"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <span className="text-purple-600 font-bold">
                    {open ? "-" : "+"}
                  </span>
                </div>
                <div
                  className={`overflow-hidden transition-all duration-700 ease-in-out ${
                    open ? "max-h-60 opacity-100 mt-2" : "max-h-0 opacity-0"
                  }`}
                >
                  <p
                    className={`text-base ${
                      darkMode ? "text-gray-100" : "text-gray-800"
                    }`}
                  >
                    {item.content}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Página de perfiles de LinkedIn
export default function LinkedinPage() {
  const { darkMode } = useTheme();
  const [activeServiceIndex, setActiveServiceIndex] = useState(null);
  const toggleServiceAccordion = (i) =>
    setActiveServiceIndex(activeServiceIndex === i ? null : i);

  const serviceAccordionData = [
    {
      title: "Un Perfil Completo",
      content:
        "Revisamos todas las secciones principales de tu perfil.",
    },
    {
      title: "Una Portada Sencilla",
      content:
        "Diseñamos una imagen con tu nombre y tu profesión.",
    },
    {
      title: "Un Mensaje para Contactar",
      content:
        "Te damos un texto corto para escribir a reclutadores.",
    },
    {
      title: "Un Mensaje Claro",
      content:
        "Quien entre a tu perfil va a saber qué haces y qué puesto buscas.",
    },
    {
      title: "Sin Pedir tu Contraseña",
      content:
        "Te enviamos los textos y tú los pegas en tu perfil.",
    },
  ];

  const [activeFAQIndex, setActiveFAQIndex] = useState(null);
  const toggleFAQ = (i) => setActiveFAQIndex(activeFAQIndex === i ? null : i);

  const faqAccordionData = [
    {
      title: "¿Quién cambia el perfil?",
      content:
        "Tú. Te enviamos todo listo para copiar y pegar.",
    },
    {
      title: "¿Y si quiero cambiar un texto?",
      content:
        "Nos dices qué parte y la corregimos.",
    },
    {
      title: "¿Qué partes mejoran?",
      content:
        "Titular, resumen, experiencia, habilidades y portada.",
    },
    {
      title: "¿Cuánto demora?",
      content: "Entre 3 y 5 días.",
    },
  ];

  return (
    <>
      <Header />

      <HeroLinkedInSection />

      <DescriptionLinkedInSection />

      <ServiceWritingSection
        data={serviceAccordionData}
        activeIndex={activeServiceIndex}
        toggle={toggleServiceAccordion}
      />

      <SimpleSection bgDark>
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Antes y después (ejemplo)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col items-center">
              <img
                src="/perfil-antes.webp"
                alt="Perfil vacío"
                className="w-72 md:w-96 h-auto rounded shadow object-cover"
              />
              <p className="mt-2 font-bold text-lg md:text-xl text-center">
                Perfil vacío
              </p>
            </div>
            <div className="flex flex-col items-center">
              <img
                src="/perfil-despues.webp"
                alt="Perfil completo"
                className="w-72 md:w-96 h-auto rounded shadow object-cover"
              />
              <p className="mt-2 font-bold text-lg md:text-xl text-center">
                Perfil completo
              </p>
            </div>
          </div>
        </div>
      </SimpleSection>

      <SimpleSection bgDark={false}>
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Para qué sirve un buen perfil
          </h2>
          <p className="text-lg mb-4">
            Es lo primero que aparece cuando alguien busca tu nombre.
          </p>

          <div className="text-left space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-1">
                Te encuentran
              </h3>
              <p>
                Los reclutadores buscan por puesto, ciudad y habilidades.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">Te entienden</h3>
              <p>
                En pocos segundos se ve qué haces y qué buscas.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">
                Muestras tu trabajo
              </h3>
              <p>Puedes poner proyectos, cursos y enlaces.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-1">Haces contactos</h3>
              <p>
                Es más fácil que acepten tu solicitud si el perfil está completo.
              </p>
            </div>
          </div>
        </div>
      </SimpleSection>

      <SimpleSection bgDark>
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Qué recibes
          </h2>

          <p className="text-lg mb-10 max-w-3xl mx-auto text-left">
            Te entregamos los textos de cada sección:
          </p>

          <div className="space-y-6 max-w-3xl mx-auto">
            {[
              {
                title: "Resumen",
                txt: "Quién eres, qué sabes hacer y qué buscas.",
              },
              {
                title: "Imagen de Portada",
                txt: "Una imagen simple con tu nombre y profesión.",
              },
              {
                title: "Habilidades",
                txt: "Una lista ordenada según el puesto que buscas.",
              },
              {
                title: "Titular",
                txt: "Tu puesto y tus herramientas principales.",
              },
              {
                title: "Foto de Perfil",
                txt: "Consejos para tomarla con buena luz.",
              },
            ].map((c, i) => (
              <div
                key={i}
                className={`p-6 rounded shadow text-left ${
                  darkMode
                    ? "bg-gray-700 text-white"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                <h3 className="text-xl font-bold mb-2">{c.title}</h3>
                <p>{c.txt}</p>
              </div>
            ))}
          </div>
        </div>
      </SimpleSection>

      <FAQSection
        data={faqAccordionData}
        active={activeFAQIndex}
        toggle={toggleFAQ}
      />

      <Footer />
    </>
  );
}
