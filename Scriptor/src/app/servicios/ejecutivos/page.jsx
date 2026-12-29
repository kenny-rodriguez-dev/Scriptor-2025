"use client";

import React, { useState, useEffect, useRef } from "react";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/app/theme-provider";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PhoneIcon from "@mui/icons-material/Phone";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import SearchIcon from "@mui/icons-material/Search";
import WorkIcon from "@mui/icons-material/Work";
import DraftsIcon from "@mui/icons-material/Drafts";
import WatchLaterIcon from "@mui/icons-material/WatchLater";

// Fondo de puntos
function dottedPattern(darkMode) {
  return darkMode
    ? "repeating-radial-gradient(circle, rgba(255,255,255,0.2) 0, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 40px)"
    : "repeating-radial-gradient(circle, rgba(0,0,0,0.2) 0, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 40px)";
}

// Primera sección
function ExecutiveHeroSection() {
  const { darkMode } = useTheme();

  const backgroundPattern = dottedPattern(darkMode);
  const baseBackground = darkMode ? "bg-black" : "bg-white";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  return (
    <section
      className={`relative flex items-center justify-center min-h-screen ${baseBackground} ${textColor} pt-32`}
      style={{
        backgroundImage: backgroundPattern,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Currículums para cargos directivos
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Para gerentes, directores y jefes de área.
        </h2>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Mostramos los equipos que dirigiste, los proyectos que sacaste adelante y sus
          resultados.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-8">
          <Link href="/precios">
            <button className="flex items-center justify-center bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
              <CheckCircleIcon color="success" className="mr-2" />
              Ver planes
            </button>
          </Link>
          <Link href="/contacto">
            <button className="flex items-center justify-center bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
              <CheckCircleIcon color="success" className="mr-2" />
              Escríbenos
            </button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 max-w-4xl mx-auto">
          <div className="flex flex-col items-center md:flex-row md:justify-center">
            <CheckCircleIcon style={{ color: darkMode ? "#fff" : "#000" }} />
            <p className="text-sm mt-2 md:mt-0 md:ml-2 text-center md:text-left">
              Adaptado al puesto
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
  );
}

// Carrusel de opiniones de ejemplo
function TestimonialCarousel({ testimonials }) {
  const { darkMode } = useTheme();
  const containerRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [offsetX, setOffsetX] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);

  const [cardsPerView, setCardsPerView] = useState(3);

  const items = [...testimonials, ...testimonials, ...testimonials];

  useEffect(() => {
    setCurrentIndex(testimonials.length);
  }, [testimonials.length]);

  useEffect(() => {
    // Mide el ancho para saber cuánto mover el carrusel
    const measureWidth = () => {
      if (containerRef.current) {
        setCardsPerView(3);
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    measureWidth();
    window.addEventListener("resize", measureWidth);
    return () => window.removeEventListener("resize", measureWidth);
  }, []);

  const autoPlayRef = useRef(null);

  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Lo mueve solo cada cierto tiempo
  const startAutoPlay = () => {
    stopAutoPlay();
    autoPlayRef.current = setInterval(() => {
      handleNext();
    }, 5000);
  };

  const stopAutoPlay = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
      autoPlayRef.current = null;
    }
  };

  const cardWidth = containerWidth / cardsPerView;
  const totalItems = items.length;

  const handlePrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  };

  // Al llegar al final regresa al centro, sin que se note
  const handleTransitionEnd = () => {
    let newIndex = currentIndex;
    if (currentIndex < testimonials.length) {
      newIndex = currentIndex + testimonials.length;
    } else if (currentIndex >= testimonials.length * 2) {
      newIndex = currentIndex - testimonials.length;
    }
    setCurrentIndex(newIndex);
    setIsTransitioning(false);
  };

  // Arrastrar con el mouse
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.clientX);
    stopAutoPlay();
  };
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const diff = e.clientX - startX;
    setOffsetX(diff);
  };
  const handleMouseUp = () => {
    if (!isDragging) return;
    finishDrag();
    startAutoPlay();
  };
  const handleMouseLeave = () => {
    if (!isDragging) return;
    finishDrag();
    startAutoPlay();
  };

  // Arrastrar con el dedo
  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    stopAutoPlay();
  };
  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const diff = e.touches[0].clientX - startX;
    setOffsetX(diff);
  };
  const handleTouchEnd = () => {
    if (!isDragging) return;
    finishDrag();
    startAutoPlay();
  };

  // Al soltar decide si pasa a la siguiente o se queda
  const finishDrag = () => {
    const threshold = containerWidth / 3;
    if (offsetX > threshold) {
      handlePrev();
    } else if (offsetX < -threshold) {
      handleNext();
    }
    setOffsetX(0);
    setIsDragging(false);
  };

  const translateX = -(currentIndex * cardWidth) + offsetX;

  return (
    <div
      className="relative max-w-6xl mx-auto overflow-hidden group"
      ref={containerRef}
    >
      <div
        className="flex transition-transform duration-300 ease-out"
        style={{
          transform: `translateX(${translateX}px)`,
          transitionProperty: isTransitioning ? "transform" : "none",
          width: `${totalItems * cardWidth}px`,
          cursor: isDragging ? "grabbing" : "grab",
        }}
        onTransitionEnd={handleTransitionEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {items.map((test, i) => (
          <div
            key={i}
            style={{ width: cardWidth }}
            className="p-4 bg-white flex-shrink-0 rounded shadow mx-2 my-2"
          >
            <div className="flex flex-col items-center mb-2">
              <img
                  src="/avatar.svg"
                  alt={test.name}
                  className="w-16 h-16 rounded-full object-cover mb-2"
                />
              <h4 className="font-bold text-sm text-black">{test.name}</h4>
              <span className="text-xs text-gray-500">{test.date}</span>
            </div>
            <div className="flex items-center justify-center mt-2">
              {[...Array(5)].map((_, idx) => (
                <svg
                  key={idx}
                  className="w-4 h-4 text-yellow-400 mr-1"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.163c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.785.57-1.84-.197-1.54-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.07 9.384c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.957z" />
                </svg>
              ))}
            </div>
            <p className="mt-2 italic text-sm text-gray-600">“{test.text}”</p>
          </div>
        ))}
      </div>

      <button
        onClick={handlePrev}
        className="cursor-pointer absolute left-3 top-1/2 transform -translate-y-1/2 bg-gray-600 bg-opacity-50 p-2 rounded-full hover:bg-opacity-70 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <button
        onClick={handleNext}
        className="cursor-pointer absolute right-3 top-1/2 transform -translate-y-1/2 bg-gray-600 bg-opacity-50 p-2 rounded-full hover:bg-opacity-70 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>
    </div>
  );
}

// Opiniones
function ExecutiveTestimonialSection({ testimonials }) {
  const { darkMode } = useTheme();
  const backgroundPattern = dottedPattern(darkMode);
  const baseBackground = darkMode ? "bg-black" : "bg-white";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  return (
    <section
      className={`py-16 ${baseBackground} ${textColor}`}
      style={{
        backgroundImage: backgroundPattern,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">Opiniones (ejemplo)</h2>
        <TestimonialCarousel testimonials={testimonials} />
      </div>
    </section>
  );
}

// Razones para elegir el servicio
function WhyChooseExecutiveSection() {
  const { darkMode } = useTheme();

  const backgroundPattern = dottedPattern(darkMode);
  const baseBackground = darkMode ? "bg-gray-900" : "bg-gray-100";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  return (
    <section
      className={`py-16 ${baseBackground} ${textColor}`}
      style={{
        backgroundImage: backgroundPattern,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="flex justify-center md:col-span-1">
            <img
                src="/curriculum3.webp"
                alt="Currículum de ejemplo"
                className="rounded shadow-md w-[400px] h-[400px] object-cover cursor-pointer"
              />
          </div>

          <div className="md:col-span-2">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center md:text-left">
              Qué incluye
            </h2>
            <div className="space-y-4">
              <div>
                <p className="text-lg font-bold">
                  Resultados primero:
                </p>
                <p className="text-lg">
                  Ponemos al inicio los logros que puedas medir.
                </p>
              </div>
              <div>
                <p className="text-lg font-bold">Una conversación:</p>
                <p className="text-lg">
                  Hablamos contigo antes de escribir.
                </p>
              </div>
              <div>
                <p className="text-lg font-bold">
                  Palabras del sector:
                </p>
                <p className="text-lg">
                  Usamos los términos de tu área.
                </p>
              </div>
              <div>
                <p className="text-lg font-bold">
                  Cambios durante 6 meses:
                </p>
                <p className="text-lg">
                  Puedes pedir ajustes mientras postulas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Pasos del servicio
function HowExecutiveServicesWorkSection() {
  const { darkMode } = useTheme();
  const backgroundPattern = dottedPattern(darkMode);
  const baseBackground = darkMode ? "bg-black" : "bg-white";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  return (
    <section
      className={`py-16 ${baseBackground} ${textColor} text-center`}
      style={{
        backgroundImage: backgroundPattern,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Cómo trabajamos
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 max-w-5xl mx-auto items-start justify-items-center">
          <div className="flex flex-col items-center max-w-xs">
            <UploadFileIcon style={{ fontSize: "3rem" }} />
            <p className="text-xl font-bold mt-2">Paso 1 - Envías tus datos</p>
            <p className="text-base mt-2">
              Nos mandas tu currículum actual y el cargo que te interesa.
            </p>
          </div>
          <div className="flex flex-col items-center max-w-xs">
            <SearchIcon style={{ fontSize: "3rem" }} />
            <p className="text-xl font-bold mt-2">
              Paso 2 - Conversamos
            </p>
            <p className="text-base mt-2">
              Preguntamos por tus equipos, proyectos y resultados.
            </p>
          </div>
          <div className="flex flex-col items-center max-w-xs">
            <WorkIcon style={{ fontSize: "3rem" }} />
            <p className="text-xl font-bold mt-2">
              Paso 3 - Escribimos
            </p>
            <p className="text-base mt-2">
              Elegimos lo que tiene que ver con el cargo y lo ordenamos.
            </p>
          </div>
          <div className="flex flex-col items-center max-w-xs">
            <DraftsIcon style={{ fontSize: "3rem" }} />
            <p className="text-xl font-bold mt-2">
              Paso 4 - Lees el borrador
            </p>
            <p className="text-base mt-2">
              Te llega en 3-5 días y nos dices qué cambiar.
            </p>
          </div>
          <div className="flex flex-col items-center max-w-xs">
            <CheckCircleIcon style={{ fontSize: "3rem" }} />
            <p className="text-xl font-bold mt-2">Paso 5 - Recibes los archivos</p>
            <p className="text-base mt-2">
              Te enviamos la versión final en Word y PDF.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Los tres planes para cargos directivos
function OrderSectionExecutives() {
  const { darkMode } = useTheme();

  const backgroundPattern = dottedPattern(darkMode);
  const baseBackground = darkMode ? "bg-gray-900" : "bg-gray-100";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  return (
    <section
      className={`py-16 ${baseBackground} ${textColor}`}
      style={{
        backgroundImage: backgroundPattern,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
          Elige tu plan
        </h2>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-center mb-10">
          Los tres incluyen una conversación inicial.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            className="
              relative p-6 border border-gray-200 dark:border-gray-700 
              rounded-lg flex flex-col 
              bg-white dark:bg-gray-800
              hover:shadow-md transition 
              text-black dark:text-black
            "
          >
            <h4 className="text-xl font-semibold mb-2 text-center">Básico</h4>
            <p className="text-3xl font-bold text-purple-600 mb-4 text-center">
              $70
            </p>
            <ul className="space-y-2 mb-4 flex-1 text-left">
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Currículum para cargos directivos
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Conversación inicial
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Cambios durante 6 meses
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Carta de presentación
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Perfil de LinkedIn
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Guía para LinkedIn
              </li>
            </ul>
            <button className="bg-purple-600 text-white py-2 rounded-md hover:bg-purple-500 hover:shadow-lg transition cursor-pointer w-full">
              Elegir plan
            </button>
            <p className="text-sm text-center mt-2">
              Precio de ejemplo
            </p>
          </div>

          <div
            className="
              relative p-6 border border-gray-200 dark:border-gray-700 
              rounded-lg flex flex-col 
              bg-white dark:bg-gray-800
              hover:shadow-md transition 
              text-black dark:text-black
            "
          >
            <h4 className="text-xl font-semibold mb-2 text-center">Premium</h4>
            <p className="text-3xl font-bold text-purple-600 mb-4 text-center">
              $100
            </p>
            <ul className="space-y-2 mb-4 flex-1 text-left">
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Currículum para cargos directivos
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Conversación inicial
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Cambios durante 6 meses
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Carta de presentación
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Perfil de LinkedIn
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Guía para LinkedIn
              </li>
            </ul>
            <button className="bg-purple-600 text-white py-2 rounded-md hover:bg-purple-500 hover:shadow-lg transition cursor-pointer w-full">
              Elegir plan
            </button>
            <p className="text-sm text-center mt-2">
              Precio de ejemplo
            </p>
          </div>

          <div
            className="
              relative p-6 border border-gray-200 dark:border-gray-700 
              rounded-lg flex flex-col 
              bg-white dark:bg-gray-800
              hover:shadow-md transition 
              text-black dark:text-black
            "
          >
            <h4 className="text-xl font-semibold mb-2 text-center">
              Intermedio
            </h4>
            <p className="text-3xl font-bold text-purple-600 mb-4 text-center">
              $80
            </p>
            <ul className="space-y-2 mb-4 flex-1 text-left">
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Currículum para cargos directivos
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Conversación inicial
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Cambios durante 6 meses
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Carta de presentación
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Perfil de LinkedIn
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="text-green-500 mr-2"
                  fontSize="small"
                />
                Guía para LinkedIn
              </li>
            </ul>
            <button className="bg-purple-600 text-white py-2 rounded-md hover:bg-purple-500 hover:shadow-lg transition cursor-pointer w-full">
              Elegir plan
            </button>
            <p className="text-sm text-center mt-2">
              Precio de ejemplo
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Lo que incluye
function ExecutiveFeaturesSection() {
  const { darkMode } = useTheme();

  const backgroundPattern = dottedPattern(darkMode);
  const baseBackground = darkMode ? "bg-black" : "bg-white";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  const features = [
    {
      title: "Conversación inicial:",
      description:
        "Nos cuentas tu recorrido y el cargo que buscas.",
    },
    {
      title: "Un solo objetivo:",
      description:
        "Elegimos la experiencia que tiene que ver con ese cargo.",
    },
    {
      title: "Palabras del sector:",
      description:
        "Usamos los términos de tu área sin exagerar.",
    },
    {
      title: "Logros con números:",
      description:
        "Equipos, presupuestos y resultados que puedas explicar.",
    },
    {
      title: "Cambios durante 6 meses:",
      description:
        "Puedes pedir ajustes mientras postulas.",
    },
    {
      title: "Perfil de LinkedIn:",
      description:
        "Lo dejamos con la misma información que el currículum.",
    },
    {
      title: "Carta de presentación:",
      description:
        "Una página para el cargo que te interesa.",
    },
    {
      title: "Biografía corta:",
      description:
        "Un párrafo para tu perfil o para la web de tu empresa.",
    },
  ];

  return (
    <section
      className={`py-16 ${baseBackground} ${textColor}`}
      style={{
        backgroundImage: backgroundPattern,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
          Qué recibes
        </h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {features.map((feature, index) => (
            <div key={index} className="space-y-2">
              <p className="text-lg font-bold">{feature.title}</p>
              <p className="text-lg">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// En qué se diferencia del currículum normal
function WhyYouNeedExecutiveSection() {
  const { darkMode } = useTheme();

  const backgroundPattern = dottedPattern(darkMode);
  const baseBackground = darkMode ? "bg-gray-900" : "bg-gray-100";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  return (
    <section
      className={`py-16 ${baseBackground} ${textColor}`}
      style={{
        backgroundImage: backgroundPattern,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            En qué se diferencia
          </h2>
          <p className="text-lg mb-6 text-justify">
            En un cargo directivo importa menos la lista de tareas y más lo que cambió
            gracias a tu trabajo.
          </p>
          <p className="text-lg mb-6 text-justify">
            Por eso empezamos con una conversación. Preguntamos por los equipos, los
            proyectos y los problemas que resolviste.
          </p>
          <p className="text-lg text-justify">
            Con eso escribimos un texto de dos páginas como máximo, con datos que puedas
            explicar en una entrevista.
          </p>
        </div>
      </div>
    </section>
  );
}

// Preguntas frecuentes
function FaqSectionExecutives() {
  const { darkMode } = useTheme();

  const backgroundPattern = dottedPattern(darkMode);
  const baseBackground = darkMode ? "bg-black" : "bg-white";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question:
        "¿En qué cambia frente al currículum normal?",
      answer:
        "Se centra en los resultados y en las personas que dirigiste.",
    },
    {
      question: "¿Cuánto demora?",
      answer:
        "Entre 3 y 5 días hábiles después de la conversación.",
    },
    {
      question:
        "¿Y si el borrador no me convence?",
      answer:
        "Lo revisamos contigo y lo corregimos.",
    },
    {
      question:
        "¿También hacen la carta y el perfil?",
      answer:
        "Sí, los tres planes incluyen la carta y el perfil de LinkedIn.",
    },
    {
      question: "¿Qué hacen con mis datos?",
      answer:
        "Solo se usan para escribir tu currículum.",
    },
    {
      question: "¿Y si mi área es muy específica?",
      answer:
        "Nos explicas los términos más importantes y los usamos bien.",
    },
  ];

  return (
    <section
      className={`py-16 ${baseBackground} ${textColor}`}
      style={{
        backgroundImage: backgroundPattern,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
          Preguntas Frecuentes
        </h2>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`
                  mb-4 rounded-md p-3 cursor-pointer 
                  ${darkMode ? "bg-gray-800" : "bg-gray-50"} 
                  hover:bg-purple-600/20 
                  hover:shadow-[0_0_10px_rgba(128,0,128,0.2)]
                  ${darkMode ? "hover:text-white" : "hover:text-gray-900"}
                  transition-all duration-700
                `}
                onClick={() => toggle(index)}
              >
                <div className="flex items-center justify-between">
                  <h3
                    className={`
                      text-base font-semibold
                      ${darkMode ? "text-gray-100" : "text-gray-900"}
                    `}
                  >
                    {faq.question}
                  </h3>
                  <span className="text-purple-600 font-bold">
                    {isOpen ? "-" : "+"}
                  </span>
                </div>
                <div
                  className={`
                    overflow-hidden transition-all duration-700 ease-in-out
                    ${
                      isOpen ? "max-h-60 opacity-100 mt-2" : "max-h-0 opacity-0"
                    }
                  `}
                >
                  <p
                    className={`
                      text-base
                      ${darkMode ? "text-gray-100" : "text-gray-800"}
                    `}
                  >
                    {faq.answer}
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

// Página para cargos directivos
export default function EjecutivosPage() {
  const testimonials = [
    { id: 1, name: "Cliente de ejemplo 1", date: "Fecha de ejemplo", text: "Aquí va la opinión de un cliente.", avatar: "/avatar.svg" },
    { id: 2, name: "Cliente de ejemplo 2", date: "Fecha de ejemplo", text: "Aquí va otra opinión, por ejemplo sobre la atención.", avatar: "/avatar.svg" },
    { id: 3, name: "Cliente de ejemplo 3", date: "Fecha de ejemplo", text: "Aquí va una opinión corta.", avatar: "/avatar.svg" },
    { id: 4, name: "Cliente de ejemplo 4", date: "Fecha de ejemplo", text: "Aquí va una opinión sobre el tiempo de entrega.", avatar: "/avatar.svg" },
    { id: 5, name: "Cliente de ejemplo 5", date: "Fecha de ejemplo", text: "Aquí va una opinión sobre el resultado.", avatar: "/avatar.svg" },
  ];

  return (
    <>
      <Header />

      <ExecutiveHeroSection />

      <ExecutiveTestimonialSection testimonials={testimonials} />

      <WhyChooseExecutiveSection />

      <HowExecutiveServicesWorkSection />

      <OrderSectionExecutives />

      <ExecutiveFeaturesSection />

      <WhyYouNeedExecutiveSection />

      <FaqSectionExecutives />

      <Footer />
    </>
  );
}
