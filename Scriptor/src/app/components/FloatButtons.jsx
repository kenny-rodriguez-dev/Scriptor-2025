"use client";

import { useState, useEffect } from "react";

// Botón para volver arriba
export default function FloatButtons() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [hideArrow, setHideArrow] = useState(false);

  useEffect(() => {
    // Calcula cuánto se ha bajado en la página
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      let scrolled = 0;
      if (docHeight > 0) {
        scrolled = (scrollTop / docHeight) * 100;
      }
      if (scrolled > 100) scrolled = 100;
      setScrollPercent(scrolled);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Arriba del todo el botón se esconde
  useEffect(() => {
    if (scrollPercent <= 0) {
      setHideArrow(true);
    } else {
      setHideArrow(false);
    }
  }, [scrollPercent]);

  // Sube al inicio de la página
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (scrollPercent / 100) * circumference;

  // Dibujo de la flecha
  function MinimalArrowUp() {
    return (
      <svg
        className="w-3 h-3 stroke-current stroke-2 fill-none"
        viewBox="0 0 14 8"
      >
        <path d="M1 6l6-6 6 6" />
      </svg>
    );
  }

  const arrowAnimationClass =
    scrollPercent > 0
      ? "animate-slide-up-fade"
      : "animate-slide-down-fade pointer-events-none";

  return (
    <>
      <button
        onClick={scrollToTop}
        className={`fixed right-8 bottom-12 w-14 h-14 
                    flex items-center justify-center bg-transparent 
                    z-50 cursor-pointer transition-all duration-300 ${arrowAnimationClass}`}
        title="Volver arriba"
      >
        <svg width="60" height="60" className="absolute">
          <circle cx="30" cy="30" r={radius} stroke="#ddd" strokeWidth="2" fill="none" />
          <circle
            cx="30"
            cy="30"
            r={radius}
            stroke="#7e70fb"
            strokeWidth="2"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.25s" }}
          />
        </svg>
        <div className="text-purple-600">
          <MinimalArrowUp />
        </div>
      </button>
    </>
  );
}
