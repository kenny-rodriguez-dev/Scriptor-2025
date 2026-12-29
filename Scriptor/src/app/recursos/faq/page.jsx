"use client";
import React, { useState } from "react";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import { useTheme } from "@/app/theme-provider";
import Link from "next/link";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

// Preguntas frecuentes, separadas por pestañas
export default function FaqPage() {
  const { darkMode } = useTheme();
  const [activeTab, setActiveTab] = useState("consultasServicio");
  const [showFaqs, setShowFaqs] = useState(true);

  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const buttonActiveBg = "bg-purple-600";
  const buttonActiveText = "text-white";
  const buttonInactiveBg = darkMode ? "bg-gray-700" : "bg-gray-200";
  const buttonInactiveText = darkMode ? "text-white" : "text-gray-800";
  const buttonHoverBg = "hover:bg-purple-600";
  const buttonHoverText = "hover:text-white";


const handleTabChange = (tabKey) => {
    setShowFaqs(false);
    setActiveTab(tabKey);
    setOpenFaqIndex(null);

setTimeout(() => {
      setShowFaqs(true);
    }, 50);
  };

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index); 
  };

  const faqData = {
    consultasServicio: {
      title: "Consultas de Servicio",
      faqs: [
        {
          question: "¿Qué hace Scriptor?",
          answer: "Ayuda a escribir currículums, cartas de presentación y perfiles de LinkedIn.",
        },
        {
          question: "¿Cuánto demora?",
          answer: "Entre 3 y 5 días hábiles desde que envías tu información.",
        },
        {
          question: "¿Qué archivos recibo?",
          answer: "Un archivo Word para editar y un PDF para enviar.",
        },
        {
          question: "¿Puedo pedir cambios?",
          answer: "Sí. Los cambios están incluidos durante 20 días después de la entrega.",
        },
        {
          question: "¿Cómo empiezo?",
          answer: "Eliges un plan, envías tus datos y conversamos sobre el puesto que buscas.",
        },
      ],
    },
    redaccionCurriculum: {
      title: "Redacción de Currículum",
      faqs: [
        {
          question: "¿Cuántas páginas debe tener?",
          answer: "Una página si tienes poca experiencia y dos como máximo si tienes varios años.",
        },
        {
          question: "¿Qué pongo si no tengo experiencia?",
          answer: "Tus estudios, cursos, prácticas y proyectos. Cuenta qué hiciste y qué aprendiste.",
        },
        {
          question: "¿Debo cambiarlo para cada oferta?",
          answer: "Sí, al menos el perfil y las habilidades, para que se vea la relación con el puesto.",
        },
        {
          question: "¿Pongo una foto?",
          answer: "Depende del país y de la empresa. Si la oferta no la pide, no hace falta.",
        },
      ],
    },
    ats: {
      title: "Sistema de Seguimiento de Candidatos (ATS)",
      faqs: [
        {
          question: "¿Qué es un ATS?",
          answer: "Es un programa que usan las empresas para guardar y ordenar los currículums que reciben.",
        },
        {
          question: "¿Cómo hago un currículum compatible?",
          answer: "Usa títulos conocidos como \"Experiencia\" y \"Educación\", texto normal y las palabras de la oferta.",
        },
        {
          question: "¿Qué debo evitar?",
          answer: "Texto dentro de imágenes, tablas complicadas y archivos escaneados.",
        },
        {
          question: "¿Sirve un PDF?",
          answer: "Sí, si el texto se puede seleccionar y copiar.",
        },
      ],
    },
    cartaPresentacion: {
      title: "Redacción de Carta de Presentación",
      faqs: [
        {
          question: "¿Es obligatoria?",
          answer: "No siempre. Si la oferta la pide, conviene enviarla.",
        },
        {
          question: "¿Qué debe decir?",
          answer: "A qué puesto postulas, por qué te interesa y qué puedes aportar.",
        },
        {
          question: "¿Qué tan larga debe ser?",
          answer: "Tres o cuatro párrafos cortos, en una sola página.",
        },
      ],
    },
    perfilLinkedIn: {
      title: "Perfil de LinkedIn",
      faqs: [
        {
          question: "¿Qué pongo en el titular?",
          answer: "El puesto que buscas y tus principales herramientas o conocimientos.",
        },
        {
          question: "¿Qué va en el resumen?",
          answer: "Quién eres, qué sabes hacer y qué buscas, en pocas líneas.",
        },
        {
          question: "¿Debo tener foto?",
          answer: "Ayuda. Usa una reciente, con buena luz y fondo sencillo.",
        },
        {
          question: "¿Cada cuánto lo actualizo?",
          answer: "Cada vez que termines un curso, un proyecto o cambies de trabajo.",
        },
      ],
    },
  };

  const backgroundPatternLight =
    "repeating-radial-gradient(circle, rgba(0,0,0,0.2) 0, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 40px)";
  const backgroundPatternDark =
    "repeating-radial-gradient(circle, rgba(255,255,255,0.2) 0, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 40px)";

  const getSectionStyle = (isAlternateSection) => {
    const baseBg = darkMode
      ? isAlternateSection
        ? "bg-gray-900" 
        : "bg-black" 
      : isAlternateSection
      ? "bg-gray-100" 
      : "bg-white"; 
    const pattern = darkMode ? backgroundPatternDark : backgroundPatternLight;
    const textColor = darkMode ? "text-white" : "text-gray-800"; 

    return {
      sectionClassName: `py-16 ${baseBg} ${textColor}`,
      sectionStyle: {
        backgroundImage: pattern,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      },
    }; 
  };

  const { sectionClassName: heroClassName, sectionStyle: heroStyle } =
    getSectionStyle(false);
  const { sectionClassName: faqClassName, sectionStyle: faqStyle } =
    getSectionStyle(true);
  const { sectionClassName: ctaClassName, sectionStyle: ctaStyle } =
    getSectionStyle(false);

  return (
    <>
      <Header />
      <main>
        <section
          id="faq-hero"
          className={`${heroClassName} relative flex items-center justify-center min-h-screen pt-32`}
          style={heroStyle}
        >
          <div className="container mx-auto px-6 text-center relative z-10"> 
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Preguntas Frecuentes (FAQ)
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
              Respuestas cortas sobre currículums, cartas y LinkedIn. 
            </p>
          </div>
        </section>

        <section id="faq-content" className={faqClassName} style={faqStyle}>
          <div className="container mx-auto px-6 max-w-4xl"> 
            <div className="mb-10 text-center flex flex-col items-center space-y-4">
              <div className="flex flex-wrap justify-center gap-4">
                {[
                  { label: "Consultas de Servicio", key: "consultasServicio" }, 
                  { label: "Redacción de Currículum", key: "redaccionCurriculum" }, 
                  { label: "Sistema de Seguimiento de Candidatos (ATS)", key: "ats" }, 
                  { label: "Redacción de Carta de Presentación", key: "cartaPresentacion" }, 
                  { label: "Perfil de LinkedIn", key: "perfilLinkedIn" }, 
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => handleTabChange(tab.key)}
                    className={`px-4 py-2 h-12 rounded-md transition duration-300 ease-in-out cursor-pointer font-semibold text-sm flex items-center justify-center text-center w-auto shadow-sm hover:shadow-lg
                      ${activeTab === tab.key
                        ? `${buttonActiveBg} ${buttonActiveText}`
                        : `${buttonInactiveBg} ${buttonInactiveText} ${buttonHoverBg} ${buttonHoverText}`
                      }
                     `}
                  >
                    {tab.label}
                   </button> 
                ))}
              </div>
             </div> 

            <div
              key={activeTab}
              className={`space-y-2 transition-all duration-700 transform ${
                showFaqs ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8" 
              }`}
            >
              {faqData[activeTab].faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                    <div
                    key={index} 
                    className={`
                      rounded-md p-3 cursor-pointer
                      ${darkMode ? "bg-gray-800" : "bg-gray-50"} 
                      hover:bg-purple-600/20 
                      hover:shadow-[0_0_10px_rgba(128,0,128,0.2)] 
                      ${darkMode ? "hover:text-white" : "hover:text-gray-900"} 
                      transition-all duration-700 
                     `}
                    onClick={() => toggleFaq(index)} 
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
                        ${isOpen ? "max-h-[500px] opacity-100 mt-2" : "max-h-0 opacity-0"}  // Aumentado max-h para respuestas largas 
                      `}
                    >
                      <p
                        className={`
                          text-base whitespace-pre-line // Para respetar saltos de línea en las respuestas 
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

        <section id="cta-contact" className={ctaClassName} style={ctaStyle}>
          <div className="container mx-auto px-6 text-center">
             <div className="max-w-xl mx-auto">
                 <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-6"> 
                     ¿Te quedó alguna duda? 
                 </h2>
                 <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8"> 
                    Escríbenos y te ayudamos. 
                 </p>
                <div className="flex justify-center mt-2">
                    <Link href="/contacto">
                        <button className="bg-purple-600 text-white px-10 py-3 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                        Contacto
                         </button> 
                    </Link>
                </div>
             </div>
          </div>
        </section>
      </main>
        <Footer /> 
    </>
  );
}
