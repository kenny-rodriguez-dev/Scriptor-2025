"use client";
import React, { useState, useRef, useEffect } from "react";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Link from "next/link";

import { useTheme } from "@/app/theme-provider";

// Una opción que se abre y se cierra
const AccordionItem = ({ title, children, darkMode, isOpen, onToggle }) => {
  const transitionClasses = `
    overflow-hidden transition-all duration-700 ease-in-out
  `;
  const openClasses = `max-h-60 opacity-100 mt-2`;
  const closedClasses = `max-h-0 opacity-0`;

  return (
    <div
      className={`
        rounded-md p-3 cursor-pointer
        ${darkMode ? "bg-gray-700" : "bg-gray-50"}
        hover:bg-purple-600/20
        hover:shadow-[0_0_10px_rgba(128,0,128,0.2)]
        ${darkMode ? "hover:text-white" : "hover:text-gray-900"}
        transition-all duration-700
      `}
      onClick={onToggle}
    >
      <div className="flex items-center justify-between">
        <h3
          className={`
            text-base font-semibold
            ${darkMode ? "text-gray-100" : "text-gray-900"}
          `}
        >
          {title}
        </h3>
        <span className="text-purple-600 font-bold">{isOpen ? "-" : "+"}</span>
      </div>
      <div
        className={`${transitionClasses} ${
          isOpen ? openClasses : closedClasses
        }`}
      >
        <div
          className={`
            text-base pt-1
            ${darkMode ? "text-gray-100" : "text-gray-800"}
          `}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

// Solo dejo una opción abierta a la vez
const AccordionGroup = ({ items, darkMode }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          darkMode={darkMode}
          isOpen={openIndex === index}
          onToggle={() => handleToggle(index)}
        >
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
};

// Página de plantillas
export default function PlantillasCurriculumPage() {
  const { darkMode } = useTheme();

  // Alterna el fondo de las secciones
  const getSectionStyles = (index) => {
    const isEven = index % 2 === 0;
    const backgroundPattern = darkMode
      ? "repeating-radial-gradient(circle, rgba(255,255,255,0.2) 0, rgba(255,255,255,0.2) 2px, transparent 2px, transparent 40px)"
      : "repeating-radial-gradient(circle, rgba(0,0,0,0.2) 0, rgba(0,0,0,0.2) 2px, transparent 2px, transparent 40px)";
    const baseBackground = isEven
      ? darkMode
        ? "bg-black"
        : "bg-white"
      : darkMode
      ? "bg-gray-900"
      : "bg-gray-100";

    const textColor = darkMode ? "text-white" : "text-gray-800";
    return {
      className: `relative py-16 ${baseBackground} ${textColor}`,
      style: {
        backgroundImage: backgroundPattern,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      },
    };
  };

  const accordionItemsCard1 = [
    { title: "Diseño", content: "Una sola columna, con títulos claros y texto normal." },
    { title: "Para quién sirve", content: "Para tu primer empleo o tus primeras prácticas." },
    { title: "Secciones", content: "Perfil, estudios, prácticas, cursos y habilidades." },
    { title: "Cómo editarla", content: "Haz una copia en Google Docs y escribe tus datos." },
  ];

  const accordionItemsCard2 = [
    { title: "Diseño", content: "Dos columnas: la experiencia a un lado y las habilidades al otro." },
    { title: "Para quién sirve", content: "Para quien tiene más cursos y habilidades que experiencia." },
    { title: "Secciones", content: "Perfil, estudios, proyectos, cursos e idiomas." },
    { title: "Cómo editarla", content: "Haz una copia en Google Docs y escribe tus datos." },
  ];

  const accordionItemsCard3 = [
    { title: "Diseño", content: "Una sola columna, con títulos claros y texto normal." },
    { title: "Para quién sirve", content: "Para estudiantes o graduados de carreras de tecnología." },
    { title: "Secciones", content: "Perfil, proyectos con enlace, estudios y herramientas." },
    { title: "Cómo editarla", content: "Haz una copia en Google Docs y escribe tus datos." },
  ];

  const accordionItemsCard4 = [
    { title: "Diseño", content: "Una sola columna, con títulos claros y texto normal." },
    { title: "Para quién sirve", content: "Para cualquier carrera, si recién empiezas a trabajar." },
    { title: "Secciones", content: "Perfil, estudios, experiencia y referencias." },
    { title: "Cómo editarla", content: "Haz una copia en Google Docs y escribe tus datos." },
  ];

  const accordionItemsCard5 = [
    { title: "Diseño", content: "Una sola columna, con títulos claros y texto normal." },
    { title: "Para quién sirve", content: "Para pasantías y trabajos de medio tiempo." },
    { title: "Secciones", content: "Estudios, actividades, voluntariado y habilidades." },
    { title: "Cómo editarla", content: "Haz una copia en Google Docs y escribe tus datos." },
  ];

  const accordionItemsCard6 = [
    { title: "Diseño", content: "Una sola columna, con títulos claros y texto normal." },
    { title: "Para quién sirve", content: "Para desarrolladores, soporte técnico y otras áreas de tecnología." },
    { title: "Secciones", content: "Perfil, herramientas, experiencia, proyectos y certificados." },
    { title: "Cómo editarla", content: "Haz una copia en Google Docs y escribe tus datos." },
  ];

  const accordionItemsCard7 = [
    { title: "Diseño", content: "Una sola columna, con títulos claros y texto normal." },
    { title: "Para quién sirve", content: "Para personas con 4 a 8 años de experiencia." },
    { title: "Secciones", content: "Perfil, experiencia, logros, estudios y habilidades." },
    { title: "Cómo editarla", content: "Haz una copia en Google Docs y escribe tus datos." },
  ];

  const accordionItemsCard8 = [
    { title: "Diseño", content: "Dos columnas: la experiencia a un lado y las habilidades al otro." },
    { title: "Para quién sirve", content: "Para personas con 4 a 8 años de experiencia y varias herramientas." },
    { title: "Secciones", content: "Perfil, experiencia, habilidades, cursos e idiomas." },
    { title: "Cómo editarla", content: "Haz una copia en Google Docs y escribe tus datos." },
  ];

  const accordionItemsCard9 = [
    { title: "Diseño", content: "Dos columnas: la experiencia a un lado y las habilidades al otro." },
    { title: "Para quién sirve", content: "Para personas con más de 7 años de experiencia." },
    { title: "Secciones", content: "Perfil, experiencia, logros principales, estudios y certificados." },
    { title: "Cómo editarla", content: "Haz una copia en Google Docs y escribe tus datos." },
  ];

  const accordionItemsCard10 = [
    { title: "Diseño", content: "Dos columnas: la experiencia a un lado y las habilidades al otro. Lleva un color suave en los títulos." },
    { title: "Para quién sirve", content: "Para personas con más de 7 años que quieren un diseño distinto." },
    { title: "Secciones", content: "Perfil, experiencia, proyectos, estudios e idiomas." },
    { title: "Cómo editarla", content: "Haz una copia en Google Docs y escribe tus datos." },
  ];

  const accordionItemsHowToUse = [
    { title: "Elige un diseño", content: "Mira para quién sirve cada uno y qué secciones trae." },
    { title: "Pide el archivo", content: "Escríbenos desde la página de contacto." },
    { title: "Haz una copia", content: "Ábrelo en Google Docs, entra en Archivo y elige “Hacer una copia”." },
    { title: "Escribe tus datos", content: "Cambia el texto de ejemplo por tu información y borra lo que no uses." },
    { title: "Revisa la ortografía", content: "Léelo con calma o pide a otra persona que lo lea." },
    { title: "Descárgalo", content: "En Archivo, elige Descargar y guárdalo en PDF o en Word." },
  ];

  return (
    <>
      <Header />
      <main>
        <section
          {...getSectionStyles(0)}
          className={`relative flex items-center justify-center min-h-screen ${getSectionStyles(
            0
          ).className.replace("py-16", "")} pt-32`}
          style={getSectionStyles(0).style}
        >
          <div className="container mx-auto px-6 text-center relative z-10">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Plantillas de Currículum
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
              Diez diseños para hacer tu currículum en Word o Google Docs.
            </p>
            <ul className="max-w-4xl mx-auto mt-8 space-y-3 text-left inline-block">
              <li className="flex items-center">
                <CheckCircleIcon
                  className="mr-2 flex-shrink-0"
                  style={{ color: darkMode ? "#fff" : "#000" }}
                />
                <span>
                  Texto normal y títulos conocidos, para que los sistemas ATS lo lean.
                </span>
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="mr-2 flex-shrink-0"
                  style={{ color: darkMode ? "#fff" : "#000" }}
                />
                <span>
                  Diseños de una o dos columnas.
                </span>
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="mr-2 flex-shrink-0"
                  style={{ color: darkMode ? "#fff" : "#000" }}
                />
                <span>
                  Se editan en Word o en Google Docs.
                </span>
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="mr-2 flex-shrink-0"
                  style={{ color: darkMode ? "#fff" : "#000" }}
                />
                <span>
                  Hay diseños para tu primer empleo y para quien ya tiene experiencia.
                </span>
              </li>
              <li className="flex items-center">
                <CheckCircleIcon
                  className="mr-2 flex-shrink-0"
                  style={{ color: darkMode ? "#fff" : "#000" }}
                />
                <span>
                  Traen un texto de ejemplo para guiarte.
                </span>
              </li>
            </ul>
          </div>
        </section>

        <section {...getSectionStyles(1)}>
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold">
                Paquetes de plantillas
              </h2>
              <p className="text-lg md:text-xl mt-2">
                Si necesitas varias, el paquete sale más barato.
              </p>
            </div>
            <div className="flex flex-col md:flex-row justify-center items-stretch gap-8">
              <div className="relative p-6 border border-gray-200 dark:border-gray-700 rounded-lg flex flex-col flex-1 bg-white dark:bg-gray-800 hover:shadow-lg transition text-black dark:text-white">
                <div className="absolute top-3 right-[-15px] transform rotate-45 bg-purple-600 text-white text-xs font-semibold px-6 py-1 z-10 shadow-md">
                  Más completo
                </div>
                <h2 className="text-xl font-semibold mb-4 text-center text-gray-900 dark:text-white">
                  Las 10 plantillas
                </h2>
                <p className="text-3xl font-bold text-purple-600 mb-4 text-center">
                  $29
                </p>
                <div className="flex-1 space-y-3 mb-4 text-sm text-gray-700 dark:text-gray-300">
                  <p>
                    Todos los diseños de esta página, en Word y Google Docs.
                  </p>
                  <hr className="my-3 border-gray-300 dark:border-gray-600" />
                  <p>
                    Precio de ejemplo.</p>
                </div>
                <Link href="/contacto" className="block w-full mt-auto">
                  <button className="bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700 hover:shadow-lg transition cursor-pointer w-full font-semibold">
                    Pedir paquete
                  </button>
                </Link>
                <p className="text-xs text-center mt-3 text-gray-600 dark:text-gray-400">
                  Precio de ejemplo
                </p>
              </div>
              <div className="relative p-6 border border-gray-200 dark:border-gray-700 rounded-lg flex flex-col flex-1 bg-white dark:bg-gray-800 hover:shadow-lg transition text-black dark:text-white">
                <h2 className="text-xl font-semibold mb-4 text-center text-gray-900 dark:text-white">
                  3 plantillas a elegir
                </h2>
                <p className="text-3xl font-bold text-purple-600 mb-4 text-center">
                  $15
                </p>
                <div className="flex-1 space-y-3 mb-4 text-sm text-gray-700 dark:text-gray-300">
                  <p>
                    Escoges los tres diseños que más te gusten.
                  </p>
                  <hr className="my-3 border-gray-300 dark:border-gray-600" />
                  <p>Precio de ejemplo.</p>
                </div>
                <Link href="/contacto" className="block w-full mt-auto">
                  <button className="bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700 hover:shadow-lg transition cursor-pointer w-full font-semibold">
                    Pedir paquete
                  </button>
                </Link>
                <p className="text-xs text-center mt-3 text-gray-600 dark:text-gray-400">
                  Precio de ejemplo
                </p>
              </div>
            </div>
          </div>
        </section>

        <section {...getSectionStyles(2)}>
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Elige una plantilla
            </h2>
            <div className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
                <div
                  className={`p-6 border rounded-lg ${
                    darkMode
                      ? "border-gray-700 bg-gray-800"
                      : "border-gray-200 bg-white"
                  } shadow-sm max-w-xl w-full`}
                >
                  <h3 className="text-2xl font-semibold mb-4 text-center">
                    Currículum para Principiantes
                  </h3>
                  <div className="mb-4 flex justify-center">
                    <img
                        src="/curriculum.webp"
                        alt="Currículum para Principiantes"
                        className="w-full h-auto rounded"
                        style={{ maxWidth: "450px" }}
                      />
                  </div>
                  <AccordionGroup
                    items={accordionItemsCard1}
                    darkMode={darkMode}
                  />
                  <div className="mt-6 flex items-center justify-center gap-4">
                    <span className="font-semibold text-lg">$10</span>
                    <Link href="/contacto">
                      <button className="bg-purple-600 text-white py-2 px-6 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                        Pedir plantilla
                      </button>
                    </Link>
                  </div>
                </div>
                <div
                  className={`p-6 border rounded-lg ${
                    darkMode
                      ? "border-gray-700 bg-gray-800"
                      : "border-gray-200 bg-white"
                  } shadow-sm max-w-xl w-full`}
                >
                  <h3 className="text-2xl font-semibold mb-4 text-center">
                    Currículum de Dos Columnas para Principiantes
                  </h3>
                  <div className="mb-4 flex justify-center">
                    <img
                        src="/curriculum2.webp"
                        alt="Currículum de Dos Columnas para Principiantes"
                        className="w-full h-auto rounded"
                        style={{ maxWidth: "450px" }}
                      />
                  </div>
                  <AccordionGroup
                    items={accordionItemsCard2}
                    darkMode={darkMode}
                  />
                  <div className="mt-6 flex items-center justify-center gap-4">
                    <span className="font-semibold text-lg">$10</span>
                    <Link href="/contacto">
                      <button className="bg-purple-600 text-white py-2 px-6 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                        Pedir plantilla
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
                <div
                  className={`p-6 border rounded-lg ${
                    darkMode
                      ? "border-gray-700 bg-gray-800"
                      : "border-gray-200 bg-white"
                  } shadow-sm max-w-xl w-full`}
                >
                  <h3 className="text-2xl font-semibold mb-4 text-center">
                    Currículum Sencillo para Principiantes en Tecnología
                  </h3>
                  <div className="mb-4 flex justify-center">
                    <img
                        src="/curriculum3.webp"
                        alt="Currículum Sencillo para Principiantes en Tecnología"
                        className="w-full h-auto rounded"
                        style={{ maxWidth: "450px" }}
                      />
                  </div>
                  <AccordionGroup
                    items={accordionItemsCard3}
                    darkMode={darkMode}
                  />
                  <div className="mt-6 flex items-center justify-center gap-4">
                    <span className="font-semibold text-lg">$10</span>
                    <Link href="/contacto">
                      <button className="bg-purple-600 text-white py-2 px-6 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                        Pedir plantilla
                      </button>
                    </Link>
                  </div>
                </div>
                <div
                  className={`p-6 border rounded-lg ${
                    darkMode
                      ? "border-gray-700 bg-gray-800"
                      : "border-gray-200 bg-white"
                  } shadow-sm max-w-xl w-full`}
                >
                  <h3 className="text-2xl font-semibold mb-4 text-center">
                    Currículum Profesional para Principiantes
                  </h3>
                  <div className="mb-4 flex justify-center">
                    <img
                        src="/curriculum.webp"
                        alt="Currículum Profesional para Principiantes"
                        className="w-full h-auto rounded"
                        style={{ maxWidth: "450px" }}
                      />
                  </div>
                  <AccordionGroup
                    items={accordionItemsCard4}
                    darkMode={darkMode}
                  />
                  <div className="mt-6 flex items-center justify-center gap-4">
                    <span className="font-semibold text-lg">$10</span>
                    <Link href="/contacto">
                      <button className="bg-purple-600 text-white py-2 px-6 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                        Pedir plantilla
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
                <div
                  className={`p-6 border rounded-lg ${
                    darkMode
                      ? "border-gray-700 bg-gray-800"
                      : "border-gray-200 bg-white"
                  } shadow-sm max-w-xl w-full`}
                >
                  <h3 className="text-2xl font-semibold mb-4 text-center">
                    Currículum para Estudiantes Universitarios
                  </h3>
                  <div className="mb-4 flex justify-center">
                    <img
                        src="/curriculum2.webp"
                        alt="Currículum para Estudiantes Universitarios"
                        className="w-full h-auto rounded"
                        style={{ maxWidth: "450px" }}
                      />
                  </div>
                  <AccordionGroup
                    items={accordionItemsCard5}
                    darkMode={darkMode}
                  />
                  <div className="mt-6 flex items-center justify-center gap-4">
                    <span className="font-semibold text-lg">$10</span>
                    <Link href="/contacto">
                      <button className="bg-purple-600 text-white py-2 px-6 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                        Pedir plantilla
                      </button>
                    </Link>
                  </div>
                </div>
                <div
                  className={`p-6 border rounded-lg ${
                    darkMode
                      ? "border-gray-700 bg-gray-800"
                      : "border-gray-200 bg-white"
                  } shadow-sm max-w-xl w-full`}
                >
                  <h3 className="text-2xl font-semibold mb-4 text-center">
                    Currículum para Profesionales de Tecnología
                  </h3>
                  <div className="mb-4 flex justify-center">
                    <img
                        src="/curriculum3.webp"
                        alt="Currículum para Profesionales de Tecnología"
                        className="w-full h-auto rounded"
                        style={{ maxWidth: "450px" }}
                      />
                  </div>
                  <AccordionGroup
                    items={accordionItemsCard6}
                    darkMode={darkMode}
                  />
                  <div className="mt-6 flex items-center justify-center gap-4">
                    <span className="font-semibold text-lg">$10</span>
                    <Link href="/contacto">
                      <button className="bg-purple-600 text-white py-2 px-6 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                        Pedir plantilla
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
                <div
                  className={`p-6 border rounded-lg ${
                    darkMode
                      ? "border-gray-700 bg-gray-800"
                      : "border-gray-200 bg-white"
                  } shadow-sm max-w-xl w-full`}
                >
                  <h3 className="text-2xl font-semibold mb-4 text-center">
                    Currículum de Una Columna para Profesionales de Nivel Medio
                  </h3>
                  <div className="mb-4 flex justify-center">
                    <img
                        src="/curriculum.webp"
                        alt="Currículum de Una Columna para Profesionales de Nivel Medio"
                        className="w-full h-auto rounded"
                        style={{ maxWidth: "450px" }}
                      />
                  </div>
                  <AccordionGroup
                    items={accordionItemsCard7}
                    darkMode={darkMode}
                  />
                  <div className="mt-6 flex items-center justify-center gap-4">
                    <span className="font-semibold text-lg">$10</span>
                    <Link href="/contacto">
                      <button className="bg-purple-600 text-white py-2 px-6 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                        Pedir plantilla
                      </button>
                    </Link>
                  </div>
                </div>
                <div
                  className={`p-6 border rounded-lg ${
                    darkMode
                      ? "border-gray-700 bg-gray-800"
                      : "border-gray-200 bg-white"
                  } shadow-sm max-w-xl w-full`}
                >
                  <h3 className="text-2xl font-semibold mb-4 text-center">
                    Currículum de Dos Columnas para Profesionales de Nivel Medio
                  </h3>
                  <div className="mb-4 flex justify-center">
                    <img
                        src="/curriculum2.webp"
                        alt="Currículum de Dos Columnas para Profesionales de Nivel Medio"
                        className="w-full h-auto rounded"
                        style={{ maxWidth: "450px" }}
                      />
                  </div>
                  <AccordionGroup
                    items={accordionItemsCard8}
                    darkMode={darkMode}
                  />
                  <div className="mt-6 flex items-center justify-center gap-4">
                    <span className="font-semibold text-lg">$10</span>
                    <Link href="/contacto">
                      <button className="bg-purple-600 text-white py-2 px-6 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                        Pedir plantilla
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
                <div
                  className={`p-6 border rounded-lg ${
                    darkMode
                      ? "border-gray-700 bg-gray-800"
                      : "border-gray-200 bg-white"
                  } shadow-sm max-w-xl w-full`}
                >
                  <h3 className="text-2xl font-semibold mb-4 text-center">
                    Currículum de Dos Columnas para Profesionales Experimentados
                  </h3>
                  <div className="mb-4 flex justify-center">
                    <img
                        src="/curriculum3.webp"
                        alt="Currículum de Dos Columnas para Profesionales Experimentados"
                        className="w-full h-auto rounded"
                        style={{ maxWidth: "450px" }}
                      />
                  </div>
                  <AccordionGroup
                    items={accordionItemsCard9}
                    darkMode={darkMode}
                  />
                  <div className="mt-6 flex items-center justify-center gap-4">
                    <span className="font-semibold text-lg">$10</span>
                    <Link href="/contacto">
                      <button className="bg-purple-600 text-white py-2 px-6 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                        Pedir plantilla
                      </button>
                    </Link>
                  </div>
                </div>
                <div
                  className={`p-6 border rounded-lg ${
                    darkMode
                      ? "border-gray-700 bg-gray-800"
                      : "border-gray-200 bg-white"
                  } shadow-sm max-w-xl w-full`}
                >
                  <h3 className="text-2xl font-semibold mb-4 text-center">
                    Currículum Elegante de Dos Columnas para Profesionales
                    Experimentados
                  </h3>
                  <div className="mb-4 flex justify-center">
                    <img
                        src="/curriculum.webp"
                        alt="Currículum Elegante de Dos Columnas para Profesionales Experimentados"
                        className="w-full h-auto rounded"
                        style={{ maxWidth: "450px" }}
                      />
                  </div>
                  <AccordionGroup
                    items={accordionItemsCard10}
                    darkMode={darkMode}
                  />
                  <div className="mt-6 flex items-center justify-center gap-4">
                    <span className="font-semibold text-lg">$10</span>
                    <Link href="/contacto">
                      <button className="bg-purple-600 text-white py-2 px-6 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer">
                        Pedir plantilla
                      </button>
                    </Link>
                  </div>
                </div>
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>

        <section {...getSectionStyles(3)}>
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="md:order-1">
                <div className="text-center md:text-left mb-8">
                  <h2 className="text-3xl md:text-4xl font-bold">
                    Cómo usar las plantillas
                  </h2>
                </div>
                <p className="text-center md:text-left max-w-2xl mx-auto md:mx-0 mb-8">
                  Son seis pasos cortos:
                </p>
                <AccordionGroup
                  items={accordionItemsHowToUse}
                  darkMode={darkMode}
                />
              </div>
              <div className="flex justify-center items-center md:order-2">
                <img
                    src="/curriculum2.webp"
                    alt="Ejemplo de currículum con una plantilla"
                    className="w-full rounded-lg shadow-md"
                    style={{ maxWidth: "550px", height: "auto" }}
                  />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
