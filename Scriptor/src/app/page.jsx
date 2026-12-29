"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from '@mui/icons-material/Cancel';
import PhoneIcon from "@mui/icons-material/Phone";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import SearchIcon from "@mui/icons-material/Search";
import DraftsIcon from "@mui/icons-material/Drafts";
import WatchLaterIcon from "@mui/icons-material/WatchLater";
import { useTheme } from "@/app/theme-provider";

// Primera sección que se ve al entrar
function Hero75Section() {
  const { darkMode } = useTheme();
  const backgroundPattern = darkMode
    ? "repeating-radial-gradient(circle, rgba(255,255,255,0.2) 0, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 40px)"
    : "repeating-radial-gradient(circle, rgba(0,0,0,0.2) 0, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 40px)";
  const baseBackground = darkMode ? "bg-black" : "bg-white";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  return (
    <section
      id="inicio"
      className={`relative flex items-center justify-center min-h-screen ${baseBackground} ${textColor} pt-32`}
      style={{
        backgroundImage: backgroundPattern,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Bienvenido a Scriptor
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Currículums claros, cartas de presentación y perfiles de LinkedIn.
        </h2>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Te ayudamos a ordenar tu experiencia y a presentarla en un currículum
          fácil de leer para las personas y para los sistemas ATS.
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
              Currículum adaptado al puesto
            </p>
          </div>
          <div className="flex flex-col items-center md:flex-row md:justify-center">
            <CheckCircleIcon style={{ color: darkMode ? "#fff" : "#000" }} />
            <p className="text-sm mt-2 md:mt-0 md:ml-2 text-center md:text-left">
              Carta de presentación y perfil de LinkedIn
            </p>
          </div>
          <div className="flex flex-col items-center md:flex-row md:justify-center">
            <CheckCircleIcon style={{ color: darkMode ? "#fff" : "#000" }} />
            <p className="text-sm mt-2 md:mt-0 md:ml-2 text-center md:text-left">
              Archivo Word y PDF
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Carrusel de opiniones. Repito la lista tres veces para que parezca infinito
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
        const width = containerRef.current.offsetWidth;
        if (width < 768) {
          setCardsPerView(3);
        } else if (width < 1024) {
          setCardsPerView(2);
        } else {
          setCardsPerView(3);
        }
        setContainerWidth(width);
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

  const cardWidth = containerWidth > 0 ? (containerWidth - (cardsPerView - 1) * 16) / cardsPerView : 0;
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
    if (newIndex !== currentIndex) {
      setIsTransitioning(false);
      setCurrentIndex(newIndex);
    } else {
      setIsTransitioning(false);
    }
  };

  // Arrastrar con el mouse
  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    setStartX(e.clientX);
    stopAutoPlay();
    e.target.style.userSelect = 'none';
    if (containerRef.current) containerRef.current.style.cursor = 'grabbing';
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
    if (document.body) document.body.style.userSelect = '';
    if (containerRef.current) containerRef.current.style.cursor = 'grab';
  };

  const handleMouseLeave = () => {
    if (!isDragging) return;
    finishDrag();
    startAutoPlay();
    if (document.body) document.body.style.userSelect = '';
    if (containerRef.current) containerRef.current.style.cursor = 'grab';
  };

  // Arrastrar con el dedo
  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    stopAutoPlay();
    if (containerRef.current) containerRef.current.style.cursor = 'grabbing';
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
    if (containerRef.current) containerRef.current.style.cursor = 'grab';
  };

  // Al soltar decide si pasa a la siguiente o se queda
  const finishDrag = () => {
    if (Math.abs(offsetX) > 5) {
      const threshold = cardWidth / 4;
      if (offsetX > threshold) {
        handlePrev();
      } else if (offsetX < -threshold) {
        handleNext();
      }
    }
    setOffsetX(0);
    setIsDragging(false);
  };

  const safeCurrentIndex = isNaN(currentIndex) || currentIndex < 0 ? testimonials.length : currentIndex;
  const totalCardWidthAndGap = cardWidth > 0 ? cardWidth + 16 : 0;
  const translateX = totalCardWidthAndGap > 0 ? -(safeCurrentIndex * totalCardWidthAndGap) + offsetX : 0;

  const carouselContainerStyle = {
    transform: `translateX(${translateX}px)`,
    transition: isTransitioning && !isDragging ? "transform 300ms ease-out" : "none",
    cursor: isDragging ? "grabbing" : "grab",
  };

  const cardStyle = {
    width: cardWidth > 0 ? cardWidth : '100%',
    flexShrink: 0,
  };

  return (
    <div className="relative max-w-6xl mx-auto overflow-hidden group" ref={containerRef}>
      <div
        className="flex gap-4"
        style={carouselContainerStyle}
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
            key={`${test.id}-${i}`}
            style={cardStyle}
            className={`p-4 flex-shrink-0 rounded shadow my-2 ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-black'}`}
            onDragStart={(e) => e.preventDefault()}
          >
            <div className="flex flex-col items-center text-center">
              <img
                src={test.avatar || "/avatar.svg"}
                alt={test.name}
                className="w-16 h-16 rounded-full object-cover mb-2"
                width={64}
                height={64}
              />
              <h4 className="font-bold text-sm">{test.name}</h4>
              <span className="text-xs text-gray-500 dark:text-gray-400 mb-2">{test.date}</span>
              <div className="flex items-center justify-center">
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
              <p className={`mt-2 italic text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                “{test.text}”
              </p>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={handlePrev}
        className="cursor-pointer absolute left-3 top-1/2 transform -translate-y-1/2 bg-gray-600 bg-opacity-50 p-2 rounded-full hover:bg-opacity-70 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Anterior Testimonio"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={handleNext}
        className="cursor-pointer absolute right-3 top-1/2 transform -translate-y-1/2 bg-gray-600 bg-opacity-50 p-2 rounded-full hover:bg-opacity-70 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Siguiente Testimonio"
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}

// Opiniones de ejemplo, no son de clientes reales
function ExcellentSection() {
  const { darkMode } = useTheme();
  const backgroundPattern = darkMode
    ? "repeating-radial-gradient(circle, rgba(255,255,255,0.2) 0, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 40px)"
    : "repeating-radial-gradient(circle, rgba(0,0,0,0.2) 0, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 40px)";
  const baseBackground = darkMode ? "bg-black" : "bg-white";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  const testimonials = [
    { id: 1, name: "Cliente de ejemplo 1", date: "Fecha de ejemplo", text: "Aquí va la opinión de un cliente.", avatar: "/avatar.svg" },
    { id: 2, name: "Cliente de ejemplo 2", date: "Fecha de ejemplo", text: "Aquí va otra opinión, por ejemplo sobre la atención.", avatar: "/avatar.svg" },
    { id: 3, name: "Cliente de ejemplo 3", date: "Fecha de ejemplo", text: "Aquí va una opinión corta.", avatar: "/avatar.svg" },
    { id: 4, name: "Cliente de ejemplo 4", date: "Fecha de ejemplo", text: "Aquí va una opinión sobre el tiempo de entrega.", avatar: "/avatar.svg" },
    { id: 5, name: "Cliente de ejemplo 5", date: "Fecha de ejemplo", text: "Aquí va una opinión sobre el resultado.", avatar: "/avatar.svg" },
  ];

  // Fondo de la sección
  const getSectionStyles = () => {
    const pattern = darkMode ? backgroundPatternDark : backgroundPatternLight;
    return {
      className: `relative py-16 ${baseBackground} ${textColor}`,
      style: {
        backgroundImage: pattern,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      },
    };
  };
  const backgroundPatternLight = "repeating-radial-gradient(circle, rgba(0,0,0,0.2) 0, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 40px)";
  const backgroundPatternDark = "repeating-radial-gradient(circle, rgba(255,255,255,0.2) 0, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 40px)";

  return (
    <section id="excellent" {...getSectionStyles()}>
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Opiniones (ejemplo)
        </h2>
        <TestimonialCarousel testimonials={testimonials} />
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
    // Mide el ancho para saber cuánto mover el slider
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
    startAutoPlay();
    return () => stopAutoPlay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Lo mueve solo cada cierto tiempo
  const startAutoPlay = () => {
    stopAutoPlay();
    autoPlayRef.current = setInterval(() => {
      handleNext();
    }, 6000);
  };

  const stopAutoPlay = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
      autoPlayRef.current = null;
    }
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + sliderImages.length) % sliderImages.length
    );
    setOffsetX(0);
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % sliderImages.length);
    setOffsetX(0);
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
    } else {
      setOffsetX(0);
    }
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
          style={{
            margin: "auto",
            overflow: "hidden",
            cursor: isDragging ? "grabbing" : "grab",
          }}
        >
          <div
            className="flex"
            style={{
              transform: `translateX(${translateX}px)`,
              transition: isDragging ? "none" : "transform 0.5s ease",
              width: `${sliderImages.length * containerWidth}px`,
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {sliderImages.map((src, i) => (
              <div
                key={i}
                style={{ width: containerWidth, height: "auto" }}
              >
                <img
                  src={src}
                  alt={`CV sample ${i}`}
                  style={{ width: "100%", height: "auto" }}
                  onDragStart={(e) => e.preventDefault()}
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
            xmlns="http://www.w3.org/2000/svg"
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
            xmlns="http://www.w3.org/2000/svg"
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
            onClick={() => {
              setCurrentIndex(i);
              setOffsetX(0);
            }}
            className={`cursor-pointer w-3 h-3 rounded-full mx-1 focus:outline-none ${currentIndex === i
              ? "bg-purple-600"
              : "bg-gray-300 dark:bg-gray-700"
              }`}
          />
        ))}
      </div>
    </div>
  );
}

// Lo que incluye el servicio
function CvServicesSection() {
  const { darkMode } = useTheme();
  const backgroundPattern = darkMode
    ? "repeating-radial-gradient(circle, rgba(255,255,255,0.2) 0, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 40px)"
    : "repeating-radial-gradient(circle, rgba(0,0,0,0.2) 0, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 40px)";
  const baseBackground = darkMode ? "bg-gray-900" : "bg-gray-100";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  const sliderImages = ["/curriculum.webp", "/curriculum2.webp", "/curriculum3.webp"];

  const [activeIndex, setActiveIndex] = useState(null);
  const toggle = (i) => {
    setActiveIndex(i === activeIndex ? null : i);
  };

  const dropdownItems = [
    {
      question: "Formato compatible con ATS",
      answer:
        "Usamos títulos conocidos, texto normal y palabras clave del puesto.",
    },
    {
      question: "Varios Diseños",
      answer:
        "Puedes elegir una plantilla y cambiar los colores.",
    },
    {
      question: "Pensado para el Puesto",
      answer:
        "Leemos la oferta y ordenamos tu experiencia según lo que pide.",
    },
    {
      question: "Cambios Durante 20 Días",
      answer:
        "Si algo no te gusta, lo corregimos sin costo.",
    },
    {
      question: "Revisión de Ortografía",
      answer:
        "Revisamos la ortografía y que las fechas tengan el mismo formato.",
    },
    {
      question: "Primer Borrador en 3 Días",
      answer: "Te lo enviamos para que lo leas y nos digas qué cambiar.",
    },
    {
      question: "Guía para LinkedIn",
      answer:
        "Incluye una guía corta para completar tu perfil y buscar trabajo.",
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
          Un currículum fácil de leer
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex justify-center">
            <CvSliderLeft sliderImages={sliderImages} />
          </div>

          <div className="flex flex-col justify-start">
            <div className="space-y-2">
              {dropdownItems.map((item, i) => (
                <div
                  key={i}
                  className={`
                    rounded-md p-3 cursor-pointer
                    ${darkMode ? "bg-gray-800" : "bg-gray-50"}
                    hover:bg-purple-600/20
                    hover:shadow-[0_0_10px_rgba(128,0,128,0.2)]
                    ${darkMode ? "hover:text-white" : "hover:text-gray-900"}
                    transition-all duration-700
                  `}
                  onClick={() => toggle(i)}
                >
                  <div className="flex items-center justify-between">
                    <h3
                      className={`
                        text-base font-semibold
                        ${darkMode ? "text-gray-100" : "text-gray-900"}
                      `}
                    >
                      {item.question}
                    </h3>
                    <span className="text-purple-600 font-bold">
                      {activeIndex === i ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className={`
                      overflow-hidden transition-all duration-700 ease-in-out
                      ${activeIndex === i
                        ? "max-h-60 opacity-100 mt-2"
                        : "max-h-0 opacity-0"
                      }
                    `}
                  >
                    <p
                      className={`
                        text-base
                        ${darkMode ? "text-gray-100" : "text-gray-800"}
                      `}
                    >
                      {item.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-8">
              <Link href="/contacto">
                <button className="flex items-center bg-purple-600 text-white px-14 py-3 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                  <PhoneIcon className="mr-2" fontSize="small" />
                  Escríbenos
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Lo que sale tachado en cada plan
const strikeItems = {
  "0-3": {
    "$20": [
      "Tu currículum en 3 diseños",
      "Carta de presentación",
      "Perfil de LinkedIn",
      "Guía para LinkedIn",
    ],
    "$30": [
      "Tu currículum en 3 diseños",
      "Perfil de LinkedIn",
      "Guía para LinkedIn",
    ],
    "$40": [
      "Tu currículum en 3 diseños",
      "Guía para LinkedIn",
    ],
  },
  "3-6": {
    "$25": [
      "Tu currículum en 3 diseños",
      "Carta de presentación",
      "Perfil de LinkedIn",
      "Guía para LinkedIn",
    ],
    "$35": [
      "Tu currículum en 3 diseños",
      "Perfil de LinkedIn",
      "Guía para LinkedIn",
    ],
    "$45": [
      "Tu currículum en 3 diseños",
      "Guía para LinkedIn",
    ],
  },
  "6-15": {
    "$40": [
      "Tu currículum en 3 diseños",
      "Carta de presentación",
      "Perfil de LinkedIn",
      "Guía para LinkedIn",
    ],
    "$50": [
      "Tu currículum en 3 diseños",
      "Perfil de LinkedIn",
      "Guía para LinkedIn",
    ],
    "$60": [
      "Tu currículum en 3 diseños",
      "Guía para LinkedIn",
    ],
  },
  "15-20": {
    "$50": [
      "Tu currículum en 3 diseños",
      "Carta de presentación",
      "Perfil de LinkedIn",
      "Guía para LinkedIn",
    ],
    "$60": [
      "Perfil de LinkedIn",
      "Tu currículum en 3 diseños",
      "Guía para LinkedIn",
    ],
    "$70": [
      "Tu currículum en 3 diseños",
      "Guía para LinkedIn",
    ],
  },
  CXO: {
    "$80": [
      "Carta de presentación",
      "Perfil de LinkedIn",
      "Guía para LinkedIn",
    ],
    "$100": [
      "Perfil de LinkedIn",
      "Guía para LinkedIn",
    ],
    "$120": [
    ]
  },
};

// Precios según los años de experiencia
function OrderSection() {
  const { darkMode } = useTheme();
  const [activeTab, setActiveTab] = useState("0-3");
  const [showCards, setShowCards] = useState(true);
  const [chosenExperience, setChosenExperience] = useState(
    "Has elegido el nivel de experiencia de 0-3 años."
  );

  const buttonActiveBg = "bg-purple-600";
  const buttonActiveText = "text-white";
  const buttonInactiveBg = darkMode ? "bg-gray-700" : "bg-gray-200";
  const buttonInactiveText = darkMode ? "text-white" : "text-gray-800";
  const buttonHoverBg = "hover:bg-purple-500";
  const buttonHoverText = "hover:text-white";

  // Cambia de pestaña
  const handleTabChange = (tabKey) => {
    setShowCards(false);
    setActiveTab(tabKey);
    switch (tabKey) {
      case "0-3":
        setChosenExperience("Has elegido el nivel de experiencia de 0-3 años.");
        break;
      case "3-6":
        setChosenExperience("Has elegido el nivel de experiencia de 3-6 años.");
        break;
      case "6-15":
        setChosenExperience("Has elegido el nivel de experiencia de 6-15 años.");
        break;
      case "15-20":
        setChosenExperience("Has elegido el nivel de experiencia de 15-20 años.");
        break;
      case "CXO":
        setChosenExperience("Has elegido cargos directivos (más de 20 años de experiencia).");
        break;
      default:
        setChosenExperience("");
    }
    setTimeout(() => {
      setShowCards(true);
    }, 50);
  };

  const pricingCardsData = {
    "0-3": [
      {
        title: "Básico", price: "$20", features: [
          "Currículum compatible con ATS", "Revisión del formato", "Entrega en 3-5 días",
          "Tu currículum en 3 diseños", "Carta de presentación", "Perfil de LinkedIn",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
      {
        title: "Intermedio", price: "$30", features: [
          "Currículum compatible con ATS", "Revisión del formato", "Carta de presentación",
          "Entrega en 3-5 días", "Tu currículum en 3 diseños", "Perfil de LinkedIn",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
      {
        title: "Premium", price: "$40", features: [
          "Currículum compatible con ATS", "Revisión del formato", "Carta de presentación",
          "Entrega en 3-5 días", "Perfil de LinkedIn", "Tu currículum en 3 diseños",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
      {
        title: "Platinum", price: "$50", features: [
          "Currículum compatible con ATS", "Revisión del formato", "Carta de presentación",
          "Entrega en 3-5 días", "Perfil de LinkedIn", "Tu currículum en 3 diseños",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
    ],
    "3-6": [
      {
        title: "Básico", price: "$25", features: [
          "Currículum compatible con ATS", "Revisión del formato", "Entrega en 3-5 días",
          "Tu currículum en 3 diseños", "Carta de presentación", "Perfil de LinkedIn",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
      {
        title: "Intermedio", price: "$35", features: [
          "Currículum compatible con ATS", "Revisión del formato", "Carta de presentación",
          "Entrega en 3-5 días", "Tu currículum en 3 diseños", "Perfil de LinkedIn",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
      {
        title: "Premium", price: "$45", features: [
          "Currículum compatible con ATS", "Revisión del formato", "Carta de presentación",
          "Entrega en 3-5 días", "Perfil de LinkedIn", "Tu currículum en 3 diseños",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
      {
        title: "Platinum", price: "$60", features: [
          "Currículum compatible con ATS", "Revisión del formato", "Carta de presentación",
          "Entrega en 3-5 días", "Perfil de LinkedIn", "Tu currículum en 3 diseños",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
    ],
    "6-15": [
      {
        title: "Básico", price: "$40", features: [
          "Currículum compatible con ATS", "Revisión del formato", "Entrega en 3-5 días",
          "Tu currículum en 3 diseños", "Carta de presentación", "Perfil de LinkedIn",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
      {
        title: "Intermedio", price: "$50", features: [
          "Currículum compatible con ATS", "Revisión del formato", "Carta de presentación",
          "Entrega en 3-5 días", "Tu currículum en 3 diseños", "Perfil de LinkedIn",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
      {
        title: "Premium", price: "$60", features: [
          "Currículum compatible con ATS", "Revisión del formato", "Carta de presentación",
          "Entrega en 3-5 días", "Perfil de LinkedIn", "Tu currículum en 3 diseños",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
      {
        title: "Platinum", price: "$70", features: [
          "Currículum compatible con ATS", "Revisión del formato", "Carta de presentación",
          "Entrega en 3-5 días", "Perfil de LinkedIn", "Tu currículum en 3 diseños",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
    ],
    "15-20": [
      {
        title: "Básico", price: "$50", features: [
          "Currículum compatible con ATS", "Revisión del formato", "Entrega en 3-5 días",
          "Tu currículum en 3 diseños", "Carta de presentación", "Perfil de LinkedIn",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
      {
        title: "Intermedio", price: "$60", features: [
          "Currículum compatible con ATS", "Revisión del formato", "Carta de presentación",
          "Entrega en 3-5 días", "Perfil de LinkedIn", "Tu currículum en 3 diseños",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
      {
        title: "Premium", price: "$70", features: [
          "Currículum compatible con ATS", "Revisión del formato", "Carta de presentación",
          "Entrega en 3-5 días", "Perfil de LinkedIn", "Tu currículum en 3 diseños",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
      {
        title: "Platinum", price: "$80", features: [
          "Currículum compatible con ATS", "Revisión del formato", "Carta de presentación",
          "Entrega en 3-5 días", "Perfil de LinkedIn", "Tu currículum en 3 diseños",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
    ],
    CXO: [
      {
        title: "Básico", price: "$80", features: [
          "Currículum para cargos directivos", "Cambios durante 6 meses",
          "Carta de presentación", "Perfil de LinkedIn",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
      {
        title: "Premium", price: "$120", isPopular: true, features: [
          "Currículum para cargos directivos", "Cambios durante 6 meses",
          "Carta de presentación", "Perfil de LinkedIn",
          "Guía para LinkedIn",
          "El plan más completo",
        ], href: "/contacto"
      },
      {
        title: "Intermedio", price: "$100", features: [
          "Currículum para cargos directivos", "Cambios durante 6 meses",
          "Carta de presentación", "Perfil de LinkedIn",
          "Guía para LinkedIn",
        ], href: "/contacto"
      },
    ],
  };

  const gridColsClass =
    activeTab === "CXO"
      ? "grid-cols-1 md:grid-cols-3 justify-items-center"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-4";

  // Tarjetas de los planes
  const renderPricingCards = () => (
    <>
      <div className="mb-10 text-center flex flex-col items-center space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
          Elige tu Plan
        </h2>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-center mb-10">
          Escoge tus años de experiencia para ver los precios.
        </p>

        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto mb-10">
          {[
            { label: "0-3 Años de Experiencia", key: "0-3" },
            { label: "3-6 Años de Experiencia", key: "3-6" },
            { label: "6-15 Años de Experiencia", key: "6-15" },
            { label: "15-20 Años de Experiencia", key: "15-20" },
            { label: "Cargos Directivos", key: "CXO" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => handleTabChange(tab.key)}
              className={`px-4 py-2 h-12 rounded-md transition duration-300 ease-in-out cursor-pointer font-semibold text-sm flex items-center justify-center text-center w-auto flex-grow sm:flex-grow-0
                        ${activeTab === tab.key
                  ? `${buttonActiveBg} ${buttonActiveText} shadow-md`
                  : `${buttonInactiveBg} ${buttonInactiveText} ${buttonHoverBg} ${buttonHoverText} hover:shadow-lg`
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {chosenExperience && (
          <p className={`text-sm mt-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            {chosenExperience}
          </p>
        )}
      </div>

      <div
        key={activeTab}
        className={`grid ${gridColsClass} gap-8 transition-all duration-700 transform ${showCards ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
      >
        {pricingCardsData[activeTab].map((card, index) => {
          const itemsToStrike = strikeItems[activeTab]?.[card.price] || [];

          return (
            <div
              key={index}
              className={`relative p-6 border rounded-lg flex flex-col hover:shadow-xl transition-shadow duration-300 ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-200 text-black'}`}
            >
              {card.isPopular && (
                <div className="absolute top-3 right-[-30px] transform rotate-45 bg-red-600 text-white text-xs px-3 py-1 z-10 shadow">
                  Recomendado
                </div>
              )}

              <h4 className="text-xl font-semibold mb-2 text-center">{card.title}</h4>
              <p className="text-3xl font-bold text-purple-600 mb-4 text-center">{card.price}</p>
              <ul className="space-y-2 mb-4 flex-1 text-left">
                {card.features.map((feature, i) => {
                  const isStriked = itemsToStrike.includes(feature);
                  const isPopularFeature = feature === "El plan más completo";
                  return (
                    <li key={i} className="flex items-center">
                      {isStriked && !isPopularFeature ? (
                        <CancelIcon
                          className="text-red-500 mr-2 flex-shrink-0"
                          fontSize="small"
                        />
                      ) : (
                        <CheckCircleIcon
                          className="text-green-500 mr-2 flex-shrink-0"
                          fontSize="small"
                        />
                      )}

                      <span className={`
                            ${isStriked && !isPopularFeature
                          ? `line-through ${darkMode ? 'text-gray-400' : 'text-gray-500'}`
                          : ''
                        }
                          `}>
                        {feature}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <Link href={card.href || "/contacto"} passHref>
                <button className="bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer w-full mt-auto">
                  Elegir plan
                </button>
              </Link>
              <p className={`text-sm text-center mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Precio de ejemplo
              </p>
            </div>
          );
        })}
      </div>
    </>
  );

  const backgroundPatternLight = "repeating-radial-gradient(circle, rgba(0,0,0,0.2) 0, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 40px)";
  const backgroundPatternDark = "repeating-radial-gradient(circle, rgba(255,255,255,0.2) 0, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 40px)";

  const baseBackground = darkMode ? "bg-black" : "bg-white";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  const getSectionStyles = () => {
    const pattern = darkMode ? backgroundPatternDark : backgroundPatternLight;
    return {
      className: `relative py-16 ${baseBackground} ${textColor}`,
      style: {
        backgroundImage: pattern,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      },
    };
  };

  return (
    <section id="realiza-pedido" {...getSectionStyles()}>
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {renderPricingCards()}
      </div>
    </section>
  );
}

// Los cinco pasos del servicio
function HowServicesWorkSection() {
  const { darkMode } = useTheme();
  const backgroundPattern = darkMode
    ? "repeating-radial-gradient(circle, rgba(255,255,255,0.2) 0, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 40px)"
    : "repeating-radial-gradient(circle, rgba(0,0,0,0.2) 0, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 40px)";
  const baseBackground = darkMode ? "bg-gray-900" : "bg-gray-100";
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
              Nos mandas tu currículum actual o una lista con tu experiencia y estudios.
            </p>
          </div>
          <div className="flex flex-col items-center max-w-xs">
            <SearchIcon style={{ fontSize: "3rem" }} />
            <p className="text-xl font-bold mt-2">
              Paso 2 - Conversamos
            </p>
            <p className="text-base mt-2">
              Hablamos contigo para saber qué puesto buscas.
            </p>
          </div>
          <div className="flex flex-col items-center max-w-xs">
            <WatchLaterIcon style={{ fontSize: "3rem" }} />
            <p className="text-xl font-bold mt-2">
              Paso 3 - Escribimos
            </p>
            <p className="text-base mt-2">
              Preparamos el texto y elegimos el diseño.
            </p>
          </div>
          <div className="flex flex-col items-center max-w-xs">
            <DraftsIcon style={{ fontSize: "3rem" }} />
            <p className="text-xl font-bold mt-2">Paso 4 - Lees el borrador</p>
            <p className="text-base mt-2">
              Lo revisas y nos dices qué quieres cambiar.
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

// Razones para elegir Scriptor
function WhyChooseServicesSection() {
  const { darkMode } = useTheme();
  const backgroundPattern = darkMode
    ? "repeating-radial-gradient(circle, rgba(255,255,255,0.2) 0, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 40px)"
    : "repeating-radial-gradient(circle, rgba(0,0,0,0.2) 0, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 40px)";
  const baseBackground = darkMode ? "bg-black" : "bg-white";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  const [openIndex, setOpenIndex] = useState(null);

  const items = [
    {
      title: "Formato Fácil de Leer",
      content:
        "Títulos claros, una sola letra y espacio suficiente entre las secciones.",
    },
    {
      title: "Palabras Clave del Puesto",
      content:
        "Leemos la oferta de trabajo y usamos las palabras que pide, solo si de verdad las cumples.",
    },
    {
      title: "Atención Directa",
      content:
        "Te atendemos de forma personal y puedes pedir cambios durante 20 días.",
    },
    {
      title: "Archivos que Puedes Editar",
      content:
        "Recibes el currículum en Word para cambiarlo cuando quieras y en PDF para enviarlo.",
    },
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="flex justify-center md:col-span-1">
           
            <img
              src="/curriculum2.webp"
              alt="Currículum de ejemplo"
              className="rounded shadow-md w-[400px] h-[400px] object-cover object-top"
            />
          </div>

          <div className="md:col-span-2 flex flex-col justify-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              Por qué elegir Scriptor
            </h2>
            <div className="space-y-2">
              {items.map((item, i) => {
                const isOpen = openIndex === i;
                return (
                  <div
                    key={i}
                    className={`
                      rounded-md p-3 cursor-pointer
                      ${darkMode ? "bg-gray-800" : "bg-gray-50"}
                      hover:bg-purple-600/20
                      hover:shadow-[0_0_10px_rgba(128,0,128,0.2)]
                      ${darkMode ? "hover:text-white" : "hover:text-gray-900"}
                      transition-all duration-700
                    `}
                    onClick={() => handleToggle(i)}
                  >
                    <div className="flex items-center justify-between">
                      <h3
                        className={`
                          text-base font-semibold
                          ${darkMode ? "text-gray-100" : "text-gray-900"}
                        `}
                      >
                        {item.title}
                      </h3>
                      <span className="text-purple-600 font-bold">
                        {isOpen ? "-" : "+"}
                      </span>
                    </div>
                    <div
                      className={`
                        overflow-hidden transition-all duration-700 ease-in-out
                        ${isOpen ? "max-h-60 opacity-100 mt-2" : "max-h-0 opacity-0"
                        }
                      `}
                    >
                      <p
                        className={`
                          text-base
                          ${darkMode ? "text-gray-100" : "text-gray-800"}
                        `}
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
      </div>
    </section>
  );
}

// Preguntas frecuentes, separadas por pestañas
function FaqSection() {
  const { darkMode } = useTheme();
  const backgroundPattern = darkMode
    ? "repeating-radial-gradient(circle, rgba(255,255,255,0.2) 0, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 40px)"
    : "repeating-radial-gradient(circle, rgba(0,0,0,0.2) 0, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 40px)";
  const baseBackground = darkMode ? "bg-black" : "bg-white";
  const textColor = darkMode ? "text-white" : "text-gray-800";

  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (catIdx, itemIdx) => {
    if (openIndex && openIndex[0] === catIdx && openIndex[1] === itemIdx) {
      setOpenIndex(null);
    } else {
      setOpenIndex([catIdx, itemIdx]);
    }
  };

  const faqData = [
    {
      category: "Sobre el Servicio",
      items: [
        {
          question:
            "¿Lo escriben desde cero?",
          answer:
            "Sí. Partimos de tus datos y escribimos el texto para el puesto que buscas.",
        },
        {
          question: "¿Es un pago mensual?",
          answer:
            "No. Se paga una sola vez por cada servicio.",
        },
        {
          question: "¿Cuánto demora?",
          answer:
            "Entre 3 y 5 días hábiles desde que envías tus datos.",
        },
        {
          question: "¿Qué incluye el perfil de LinkedIn?",
          answer:
            "Titular, resumen, experiencia, habilidades e imagen de portada.",
        },
        {
          question: "¿Cómo se paga?",
          answer:
            "Con transferencia bancaria o con tarjeta.",
        },
        {
          question: "¿Hacen el formato Europass?",
          answer:
            "Sí, si la oferta lo pide.",
        },
      ],
    },
    {
      category: "Sobre el Diseño",
      items: [
        {
          question: "¿Puedo elegir el diseño?",
          answer:
            "Sí. Te mostramos las plantillas y escoges la que más te guste.",
        },
        {
          question: "¿Qué es un ATS?",
          answer:
            "Un programa que usan las empresas para guardar y ordenar los currículums que reciben.",
        },
        {
          question: "¿Prometen un puntaje ATS?",
          answer:
            "No. Cada empresa usa un sistema distinto. Lo que hacemos es cuidar el formato y las palabras clave.",
        },
        {
          question:
            "¿Cómo lo adapto a otra oferta?",
          answer:
            "Cambia el perfil y las habilidades en el archivo Word. Te explicamos cómo hacerlo.",
        },
      ],
    },
    {
      category: "Después de la Entrega",
      items: [
        {
          question: "¿Y si no me gusta?",
          answer:
            "Nos dices qué no te convence y lo corregimos.",
        },
        {
          question: "¿Cuántos cambios puedo pedir?",
          answer:
            "Los que necesites durante 20 días.",
        },
        {
          question: "¿Y si quiero cambiar algo después?",
          answer:
            "Puedes editar el archivo Word o pedir una actualización.",
        },
        {
          question: "¿Qué archivos recibo?",
          answer: "Un Word para editar y un PDF para enviar.",
        },
        {
          question: "¿Me aseguran un trabajo?",
          answer:
            "No. Te entregamos un currículum claro, pero la decisión es de cada empresa.",
        },
      ],
    },
  ];
  const backgroundPatternLight = "repeating-radial-gradient(circle, rgba(0,0,0,0.2) 0, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 40px)";
  const backgroundPatternDark = "repeating-radial-gradient(circle, rgba(255,255,255,0.2) 0, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 40px)";

  const getSectionStyles = () => {
    const pattern = darkMode ? backgroundPatternDark : backgroundPatternLight;
    return {
      className: `relative py-16 ${baseBackground} ${textColor}`,
      style: {
        backgroundImage: pattern,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      },
    };
  };

  return (
    <section id="faq" {...getSectionStyles()}>
      <div className="container mx-auto px-6 relative z-10 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Preguntas Frecuentes
        </h2>

        {faqData.map((cat, catIndex) => (
          <div key={catIndex} className="mb-8">
            <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{cat.category}</h3>
            <div className="space-y-2">
              {cat.items.map((faq, i) => {
                const isOpen =
                  openIndex &&
                  openIndex[0] === catIndex &&
                  openIndex[1] === i;
                return (
                  <div
                    key={i}
                    className={`
                      rounded-md p-3 cursor-pointer
                       ${darkMode ? "bg-gray-800" : "bg-gray-50"}
                      hover:bg-purple-600/20
                      hover:shadow-[0_0_10px_rgba(128,0,128,0.2)]
                      ${darkMode ? "hover:text-white" : "hover:text-gray-900"}
                       transition-all duration-700
                    `}
                    onClick={() => toggle(catIndex, i)}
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
                      <span className="text-purple-600 font-bold transform transition-transform duration-300">
                        {isOpen ? "-" : "+"}
                      </span>
                    </div>
                    <div
                      className={`
                        overflow-hidden transition-all duration-700 ease-in-out
                        ${isOpen ? "max-h-96 opacity-100 mt-2" : "max-h-0 opacity-0"
                        }
                      `}
                    >
                      <p
                        className={`
                          text-base
                          ${darkMode ? "text-gray-100" : "text-gray-700"}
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
        ))}
      </div>
    </section>
  );
}

// Armo la página de inicio con todas las secciones
export default function Home() {
  const { darkMode } = useTheme();

  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  const backgroundPatternLight = "repeating-radial-gradient(circle, rgba(0,0,0,0.2) 0, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 40px)";
  const backgroundPatternDark = "repeating-radial-gradient(circle, rgba(255,255,255,0.2) 0, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 40px)";

  const baseBackgroundLight = "bg-white";
  const baseBackgroundDark = "bg-black";
  const alternateBackgroundLight = "bg-gray-100";
  const alternateBackgroundDark = "bg-gray-900";

  // Alterna el fondo de las secciones
  const getSectionStyles = (index) => {
    const isEven = index % 2 === 0;
    const currentBaseBg = darkMode
      ? (isEven ? baseBackgroundDark : alternateBackgroundDark)
      : (isEven ? baseBackgroundLight : alternateBackgroundLight);
    const textColor = darkMode ? "text-white" : "text-gray-800";
    const pattern = darkMode ? backgroundPatternDark : backgroundPatternLight;

    return {
      className: `relative py-16 ${currentBaseBg} ${textColor}`,
      style: {
        backgroundImage: pattern,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      },
    };
  };

  return (
    <>
      <Header />
      <main className="scroll-smooth">
        <Hero75Section />

        <ExcellentSection />

        <CvServicesSection />

        <OrderSection />

        <HowServicesWorkSection />

        <WhyChooseServicesSection />

        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
