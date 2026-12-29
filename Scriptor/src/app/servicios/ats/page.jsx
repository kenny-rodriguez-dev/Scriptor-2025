"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PhoneIcon from "@mui/icons-material/Phone";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import SearchIcon from "@mui/icons-material/Search";
import DraftsIcon from "@mui/icons-material/Drafts";
import WatchLaterIcon from "@mui/icons-material/WatchLater";

import { useTheme } from "@/app/theme-provider";

// Fondo de puntos
const dottedPattern = (darkMode) =>
  darkMode
    ? "repeating-radial-gradient(circle, rgba(255,255,255,0.2) 0, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 40px)"
    : "repeating-radial-gradient(circle, rgba(0,0,0,0.2) 0, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 40px)";

// Primera sección
function HeroATSSection() {
  const { darkMode } = useTheme();

  const baseBackground = darkMode ? "bg-black" : "bg-white";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  return (
    <section
      id="hero-ats"
      className={`relative flex items-center justify-center min-h-screen ${baseBackground} ${textColor} pt-32`}
      style={{
        backgroundImage: dottedPattern(darkMode),
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Currículums compatibles con ATS
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Un currículum que las personas y los sistemas pueden leer.
        </h2>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Adaptamos tu currículum al puesto y cuidamos el formato para que los
          sistemas ATS lean bien tus datos.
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
              <PhoneIcon className="mr-2" fontSize="small" />
              Escríbenos
            </button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 max-w-4xl mx-auto">
          {[
            "Formato compatible con ATS",
            "Varios diseños",
            "Atención personal",
          ].map((text, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center md:flex-row md:justify-center"
            >
              <CheckCircleIcon style={{ color: darkMode ? "#fff" : "#000" }} />
              <p className="text-sm mt-2 md:mt-0 md:ml-2 text-center md:text-left">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Por qué usar un currículum ATS
function WhyChooseAtsSection({ items }) {
  const { darkMode } = useTheme();
  const [openIndex, setOpenIndex] = useState(null);

  const baseBackground = darkMode ? "bg-gray-900" : "bg-gray-100";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  return (
    <section
      className={`py-16 ${baseBackground} ${textColor}`}
      style={{
        backgroundImage: dottedPattern(darkMode),
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6 max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
          Qué incluye
        </h2>
        <div className="space-y-2">
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className={`rounded-md p-3 cursor-pointer ${
                  darkMode ? "bg-gray-800" : "bg-gray-50"
                } hover:bg-purple-600/20 hover:shadow-[0_0_10px_rgba(128,0,128,0.2)] transition-all duration-700`}
                onClick={() => setOpenIndex(isOpen ? null : i)}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold">{item.title}</h3>
                  <span className="text-purple-600 font-bold">
                    {isOpen ? "-" : "+"}
                  </span>
                </div>
                <div
                  className={`overflow-hidden transition-all duration-700 ease-in-out ${
                    isOpen ? "max-h-60 opacity-100 mt-2" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-base">{item.content}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Slider de currículums, se mueve solo y también arrastrando
function CvSliderLeft({ sliderImages }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [offsetX, setOffsetX] = useState(0);
  const containerRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const measureWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    measureWidth();
    window.addEventListener("resize", measureWidth);
    return () => window.removeEventListener("resize", measureWidth);
  }, []);

  const autoPlayRef = useRef(null);
  useEffect(() => {
    autoPlayRef.current = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(autoPlayRef.current);
  });

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + sliderImages.length) % sliderImages.length
    );
    setOffsetX(0);
  };
  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % sliderImages.length);
    setOffsetX(0);
  };

  // Arrastrar con el mouse o con el dedo
  const handleDragStart = (clientX) => {
    setIsDragging(true);
    setStartX(clientX);
    clearInterval(autoPlayRef.current);
  };
  const handleDragMove = (clientX) => {
    if (!isDragging) return;
    setOffsetX(clientX - startX);
  };
  const handleDragEnd = () => {
    if (!isDragging) return;
    const threshold = containerWidth / 3;
    if (offsetX > threshold) handlePrev();
    else if (offsetX < -threshold) handleNext();
    else setOffsetX(0);
    setIsDragging(false);
  };

  const translateX = -(currentIndex * containerWidth) + offsetX;

  return (
    <div className="w-full flex flex-col items-center overflow-x-hidden">
      <div
        ref={containerRef}
        className="relative group overflow-hidden"
        style={{ width: "100%", maxWidth: "450px" }}
      >
        <div
          className="border-2 border-black dark:border-white"
          style={{ overflow: "hidden" }}
        >
          <div
            className="flex"
            style={{
              transform: `translateX(${translateX}px)`,
              transition: isDragging ? "none" : "transform 0.5s ease",
              width: `${sliderImages.length * containerWidth}px`,
              cursor: isDragging ? "grabbing" : "grab",
            }}
            onMouseDown={(e) => handleDragStart(e.clientX)}
            onMouseMove={(e) => handleDragMove(e.clientX)}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
            onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
            onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
            onTouchEnd={handleDragEnd}
          >
            {sliderImages.map((src, i) => (
              <div key={i} style={{ width: containerWidth }}>
                <img
                  src={src}
                  alt={`CV ${i}`}
                  style={{ width: "100%", height: "auto" }}
                />
              </div>
            ))}
          </div>
        </div>
        <button
          onClick={handlePrev}
          className="cursor-pointer absolute left-2 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-600 bg-opacity-50 rounded-full p-1 hover:bg-opacity-70"
        >
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <button
          onClick={handleNext}
          className="cursor-pointer absolute right-2 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-600 bg-opacity-50 rounded-full p-1 hover:bg-opacity-70"
        >
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
      <div className="flex justify-center mt-4">
        {sliderImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`cursor-pointer w-3 h-3 rounded-full mx-1 focus:outline-none ${
              currentIndex === i
                ? "bg-purple-600"
                : "bg-gray-300 dark:bg-gray-700"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

// Ejemplos de currículums
function CvOptimizedSection({ sliderImages }) {
  const { darkMode } = useTheme();

  const bulletPoints = [
    "Diseño sencillo, sin tablas complicadas",
    "Texto escrito para el puesto que buscas",
    "Palabras clave tomadas de la oferta de trabajo",
    "Revisión de ortografía y fechas",
    "Archivo Word para editar y PDF para enviar",
    "Varios diseños para elegir",
    "Una conversación antes de empezar",
    "Cambios incluidos durante 20 días",
    "Entrega en 3-5 días",
  ];

  const baseBackground = darkMode ? "bg-black" : "bg-white";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  return (
    <section
      className={`py-16 ${baseBackground} ${textColor}`}
      style={{
        backgroundImage: dottedPattern(darkMode),
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
          Así queda tu currículum
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex justify-center">
            <CvSliderLeft sliderImages={sliderImages} />
          </div>

          <div className="flex flex-col justify-center">
            <ul className="list-disc ml-6 space-y-2 text-base">
              {bulletPoints.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>

            <div className="flex justify-center mt-8">
              <Link href="/contacto">
                <button className="flex items-center bg-purple-600 text-white px-14 py-3 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                  <PhoneIcon className="mr-2" fontSize="small" /> Escríbenos
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// La uso para las secciones que solo tienen texto
function CenteredDescriptionSection({ id, title, children, whiteBg = true }) {
  const { darkMode } = useTheme();

  const baseBackground = darkMode
    ? whiteBg
      ? "bg-white/5"
      : "bg-gray-900"
    : whiteBg
    ? "bg-white"
    : "bg-gray-100";
  const textColor = darkMode ? "text-gray-200" : "text-gray-800";

  return (
    <section
      id={id}
      className={`py-20 ${baseBackground} ${textColor}`}
      style={{
        backgroundImage: dottedPattern(darkMode),
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">{title}</h2>
        <div className="max-w-3xl mx-auto text-lg space-y-4 text-left">
          {children}
        </div>
      </div>
    </section>
  );
}

// Preguntas frecuentes
function FaqSection({ faqData }) {
  const { darkMode } = useTheme();
  const [openIndex, setOpenIndex] = useState(null);

  const baseBackground = darkMode ? "bg-gray-900" : "bg-gray-100";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  return (
    <section
      className={`py-16 ${baseBackground} ${textColor}`}
      style={{
        backgroundImage: dottedPattern(darkMode),
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Preguntas frecuentes
        </h2>
        <div className="space-y-2">
          {faqData.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className={`rounded-md p-3 cursor-pointer ${
                  darkMode ? "bg-gray-800" : "bg-gray-50"
                } hover:bg-purple-600/20 hover:shadow-[0_0_10px_rgba(128,0,128,0.2)] transition-all duration-700`}
                onClick={() => setOpenIndex(isOpen ? null : i)}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold">{item.question}</h3>
                  <span className="text-purple-600 font-bold">
                    {isOpen ? "-" : "+"}
                  </span>
                </div>
                <div
                  className={`overflow-hidden transition-all duration-700 ease-in-out ${
                    isOpen ? "max-h-60 opacity-100 mt-2" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-base">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Página de currículums compatibles con ATS
export default function AtsPage() {
  const sliderImages = [
    "/curriculum.webp",
    "/curriculum2.webp",
    "/curriculum3.webp",
  ];

  const serviceAccordionData = [
    {
      title: "Formato que los sistemas ATS pueden leer",
      content:
        "Usamos títulos conocidos y texto normal, sin tablas ni imágenes con texto.",
    },
    {
      title: "Varios diseños para elegir",
      content:
        "Hay varias plantillas para que elijas la que más te guste.",
    },
    {
      title: "Una conversación antes de empezar",
      content:
        "Nos cuentas tu experiencia y el puesto que quieres.",
    },
    {
      title: "Cambios incluidos",
      content:
        "Puedes pedir cambios durante 20 días después de la entrega.",
    },
    {
      title: "Archivos que puedes editar",
      content:
        "Recibes el currículum en Word y en PDF.",
    },
  ];

  const faqData = [
    {
      question: "¿Siempre hace falta?",
      answer:
        "Si postulas por internet, conviene. Muchas empresas reciben los currículums en un sistema.",
    },
    {
      question: "¿Cómo revisan que sea compatible con ATS?",
      answer:
        "Revisamos que el texto se pueda copiar, que los títulos sean conocidos y que aparezcan las palabras de la oferta.",
    },
    {
      question: "¿Prometen un puntaje?",
      answer:
        "No. Cada empresa usa un sistema distinto, así que no hay un puntaje que sirva para todas.",
    },
    {
      question: "¿Recibo el archivo en Word?",
      answer:
        "Sí, en Word y también en PDF.",
    },
    {
      question: "¿Puedo elegir el diseño?",
      answer:
        "Sí, entre las plantillas que tenemos.",
    },
    {
      question: "¿Y si no me gusta?",
      answer:
        "Puedes pedir cambios durante 20 días.",
    },
  ];

  return (
    <>
      <Header />

      <HeroATSSection />

      <WhyChooseAtsSection items={serviceAccordionData} />

      <CvOptimizedSection sliderImages={sliderImages} />

      <CenteredDescriptionSection
        id="services-ats"
        title="Un currículum para postular por internet"
        whiteBg={false}
      >
        <p>
          Cuando postulas por internet, tu currículum suele entrar primero a un sistema y
          después lo lee una persona. Por eso cuidamos las dos cosas: que el programa
          reconozca tus datos y que el texto sea fácil de leer.
        </p>
      </CenteredDescriptionSection>

      <CenteredDescriptionSection
        id="why-professional"
        title="Qué hace bueno a un currículum"
        whiteBg={true}
      >
        <p>
          Muchos currículums se parecen entre sí. Un texto corto, con logros concretos y sin relleno, ayuda a que se note lo que sabes hacer.
        </p>
        <p>
          Lo primero que se lee es el perfil y el último trabajo, así que ahí va lo más
          importante.
        </p>
        <p>
          También ayuda que las fechas tengan el mismo formato y que no haya faltas de
          ortografía.
        </p>
      </CenteredDescriptionSection>

      <CenteredDescriptionSection
        id="what-is-ats"
        title="¿Qué es un ATS?"
        whiteBg={false}
      >
        <p>
          Es un programa donde las empresas guardan los currículums, buscan por palabras y
          llevan el orden de cada proceso.
        </p>
      </CenteredDescriptionSection>

      <CenteredDescriptionSection
        id="why-ats-cv"
        title="En qué ayuda el formato"
        whiteBg={true}
      >
        <p>
          Un formato sencillo evita que se pierdan datos al subir el archivo.
        </p>
        <ul className="list-disc ml-5 space-y-2">
          <li>
            <strong>Datos en su lugar:</strong> el sistema reconoce tu nombre, tus estudios y tus trabajos.
          </li>
          <li>
            <strong>Búsquedas:</strong> si usas las mismas palabras de la oferta, es más fácil que te encuentren.
          </li>
        </ul>
      </CenteredDescriptionSection>

      <FaqSection faqData={faqData} />

      <Footer />
    </>
  );
}
