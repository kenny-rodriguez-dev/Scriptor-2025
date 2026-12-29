"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from '@mui/icons-material/Cancel';
import { useTheme } from "@/app/theme-provider";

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
             <div className="flex flex-col items-center mb-2">
               <img
                 src={test.avatar || "/avatar.svg"}
                 alt={test.name}
                 className="w-16 h-16 rounded-full object-cover mb-2"
                 width={64}
                 height={64}
               />
               <h4 className="font-bold text-sm">{test.name}</h4>
               <span className="text-xs text-gray-500 dark:text-gray-400">{test.date}</span>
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
             <p className={`mt-2 italic text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                 “{test.text}”
             </p>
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

// Una pregunta que se abre y se cierra
function AccordionItem({ title, content, isOpen, onClick, darkMode }) {
  return (
    <div
      className={`
        rounded-md p-3 cursor-pointer mb-2
        ${darkMode ? "bg-gray-800" : "bg-gray-50"}
        hover:bg-purple-600/20
        hover:shadow-[0_0_10px_rgba(128,0,128,0.2)]
        ${darkMode ? "hover:text-white" : "hover:text-gray-900"}
        transition-all duration-700
      `}
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <h3 className={`text-base font-semibold ${darkMode ? "text-gray-100" : "text-gray-900"}`}>
          {title}
        </h3>
        <span className="text-purple-600 font-bold transform transition-transform duration-300">
          {isOpen ? "-" : "+"}
        </span>
      </div>
      <div
        className={`
          overflow-hidden transition-all duration-700 ease-in-out
          ${isOpen ? "max-h-96 opacity-100 mt-2" : "max-h-0 opacity-0"}
        `}
      >
        <p className={`text-base ${darkMode ? "text-gray-100" : "text-gray-700"}`}>
            {content}
        </p>
      </div>
    </div>
  );
}

// Solo dejo una pregunta abierta a la vez
function FaqAccordionContainer({ faqData, darkMode }) {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (catIdx, itemIdx) => {
    setOpenIndex(
        openIndex && openIndex[0] === catIdx && openIndex[1] === itemIdx
        ? null
        : [catIdx, itemIdx]
    );
  };

  return (
    <>
      {faqData.map((cat, catIndex) => (
        <div key={catIndex} className="mb-8">
          <h3 className={`text-xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>{cat.category}</h3>
          <div className="space-y-2">
            {cat.items.map((faq, itemIndex) => {
              const isOpen =
                openIndex !== null &&
                openIndex[0] === catIndex &&
                openIndex[1] === itemIndex;

              return (
                <AccordionItem
                    key={`${catIndex}-${itemIndex}`}
                    title={faq.title}
                  content={faq.content}
                  isOpen={isOpen}
                  onClick={() => handleToggle(catIndex, itemIndex)}
                  darkMode={darkMode}
                />
              );
            })}
          </div>
        </div>
      ))}
    </>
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

// Página de precios. Los valores son de ejemplo
export default function PreciosPage() {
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
        className={`grid ${gridColsClass} gap-8 transition-all duration-700 transform ${
          showCards ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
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

   const testimonials = [
    { id: 1, name: "Cliente de ejemplo 1", date: "Fecha de ejemplo", text: "Aquí va la opinión de un cliente.", avatar: "/avatar.svg" },
    { id: 2, name: "Cliente de ejemplo 2", date: "Fecha de ejemplo", text: "Aquí va otra opinión, por ejemplo sobre la atención.", avatar: "/avatar.svg" },
    { id: 3, name: "Cliente de ejemplo 3", date: "Fecha de ejemplo", text: "Aquí va una opinión corta.", avatar: "/avatar.svg" },
    { id: 4, name: "Cliente de ejemplo 4", date: "Fecha de ejemplo", text: "Aquí va una opinión sobre el tiempo de entrega.", avatar: "/avatar.svg" },
    { id: 5, name: "Cliente de ejemplo 5", date: "Fecha de ejemplo", text: "Aquí va una opinión sobre el resultado.", avatar: "/avatar.svg" },
  ];

  const faqData = [
    {
      category: "Sobre el Servicio",
      items: [
        { title: "¿Lo escriben desde cero?", content: "Sí. Partimos de tus datos y escribimos el texto para el puesto que buscas." },
        { title: "¿Es un pago mensual?", content: "No. Se paga una sola vez por cada servicio." },
        { title: "¿Cuánto demora?", content: "Entre 3 y 5 días hábiles desde que envías tus datos." },
        { title: "¿Qué incluye el perfil de LinkedIn?", content: "Titular, resumen, experiencia, habilidades e imagen de portada." },
        { title: "¿Cómo se paga?", content: "Con transferencia bancaria o con tarjeta." },
        { title: "¿Hacen el formato Europass?", content: "Sí, si la oferta lo pide." },
      ],
    },
    {
      category: "Sobre el Diseño",
      items: [
        { title: "¿Puedo elegir el diseño?", content: "Sí. Te mostramos las plantillas y escoges la que más te guste." },
        { title: "¿Qué es un ATS?", content: "Un programa que usan las empresas para guardar y ordenar los currículums que reciben." },
        { title: "¿Prometen un puntaje ATS?", content: "No. Cada empresa usa un sistema distinto. Lo que hacemos es cuidar el formato y las palabras clave." },
        { title: "¿Cómo lo adapto a otra oferta?", content: "Cambia el perfil y las habilidades en el archivo Word. Te explicamos cómo hacerlo." },
      ],
    },
    {
      category: "Después de la Entrega",
      items: [
         { title: "¿Y si no me gusta?", content: "Nos dices qué no te convence y lo corregimos." },
         { title: "¿Cuántos cambios puedo pedir?", content: "Los que necesites durante 20 días." },
        { title: "¿Y si quiero cambiar algo después?", content: "Puedes editar el archivo Word o pedir una actualización." },
        { title: "¿Qué archivos recibo?", content: "Un Word para editar y un PDF para enviar." },
        { title: "¿Me aseguran un trabajo?", content: "No. Te entregamos un currículum claro, pero la decisión es de cada empresa." },
      ],
    },
  ];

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
    const baseBg = darkMode
      ? (isEven ? baseBackgroundDark : alternateBackgroundDark)
      : (isEven ? baseBackgroundLight : alternateBackgroundLight);
    const textColor = darkMode ? "text-white" : "text-gray-800";
    const pattern = darkMode ? backgroundPatternDark : backgroundPatternLight;

    return {
      className: `relative py-16 ${baseBg} ${textColor}`,
      style: {
        backgroundImage: pattern,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      },
    };
  };

  const includedFeatures = [
      "Revisión del formato",
      "Varios diseños para elegir",
      "Cambios durante 20 días",
      "Revisión de ortografía",
      "Archivos en Word y PDF",
  ];

  return (
    <>
      <Header />

      <main className="scroll-smooth">
        <section id="precios-hero" {...getSectionStyles(0)}>
          <div className="container mx-auto px-6 text-center relative z-10 flex flex-col justify-center min-h-screen pt-32">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
               Precios
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
              El precio cambia según tus años de experiencia y lo que quieras incluir.
            </p>
          </div>
        </section>

        <section id="realiza-pedido" {...getSectionStyles(1)}>
          <div className="container mx-auto px-6 max-w-6xl relative z-10">
            {renderPricingCards()}
          </div>
        </section>

        <section id="planes-incluyen" {...getSectionStyles(2)}>
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-10">
              Todos los planes incluyen:
             </h2>
             <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 max-w-4xl mx-auto justify-items-center items-stretch">
               {includedFeatures.map((item, idx) => {
                 let gridClasses = "";
                 switch (idx) {
                   case 0:
                     gridClasses = "md:col-start-1 md:row-start-1";
                     break;
                   case 1:
                     gridClasses = "md:col-start-3 md:row-start-1";
                     break;
                   case 2:
                     gridClasses = "md:col-start-1 md:row-start-2";
                     break;
                   case 3:
                     gridClasses = "md:col-start-3 md:row-start-2";
                     break;
                   case 4:
                     gridClasses = "md:col-start-2 md:row-span-2 self-center";
                     break;
                   default:
                     gridClasses = "";
                 }
                 return (
                   <div key={idx} className={`p-4 rounded-lg shadow flex items-center w-full ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} ${gridClasses}`}>
                     <CheckCircleIcon className="text-green-500 mr-3 flex-shrink-0" fontSize="medium"/>
                     <span className={`text-left ${darkMode ? 'text-gray-100' : 'text-gray-800'}`}>{item}</span>
                   </div>
                 );
               })}
             </div>
          </div>
        </section>

        <section id="excellent" {...getSectionStyles(3)}>
          <div className="container mx-auto px-6 relative z-10">
             <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
              Opiniones (ejemplo)
            </h2>
            <TestimonialCarousel testimonials={testimonials} />
          </div>
        </section>

        <section id="faq" {...getSectionStyles(4)}>
          <div className="container mx-auto px-6 relative z-10 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
              Preguntas Frecuentes
            </h2>
             <FaqAccordionContainer faqData={faqData} darkMode={darkMode} />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
