"use client";
import { useState } from "react";
import Link from "next/link";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import DottedSection from "@/app/components/DottedSection";
import CopyText from "@/app/components/CopyText";
import { useTheme } from "@/app/theme-provider";

// Puntos de cada lista
const listas = {
  Currículum: {
    titulo: "Revisa tu currículum",
    puntos: [
      "Mi correo y mi teléfono están bien escritos",
      "Los enlaces abren",
      "El perfil tiene tres o cuatro líneas",
      "Lo más reciente está primero",
      "Todas las fechas tienen el mismo formato",
      "Usé palabras de la oferta que sí puedo explicar",
      "Lo leyó otra persona",
      "Lo guardé en PDF con mi nombre",
    ],
  },
  LinkedIn: {
    titulo: "Revisa tu perfil de LinkedIn",
    puntos: [
      "Tengo una foto reciente donde se me ve la cara",
      "El titular dice mi profesión",
      "La ciudad es la correcta",
      "El resumen cuenta qué hago y qué busco",
      "Las fechas son las mismas que en mi currículum",
      "Agregué mis habilidades principales",
      "Puse enlaces a mis proyectos",
    ],
  },
  Carta: {
    titulo: "Revisa tu carta",
    puntos: [
      "El nombre de la empresa es el correcto",
      "Dice a qué puesto postulo",
      "Cuenta un ejemplo mío",
      "Cabe en una página",
      "Termina con mis datos de contacto",
    ],
  },
};

// Textos para copiar
const textos = {
  Currículum: [
    {
      title: "Verbos para contar lo que hiciste",
      text: "Organicé, atendí, vendí, diseñé, programé, reparé, enseñé, calculé, revisé, coordiné, instalé, redacté, analicé, mejoré, ordené, preparé.",
    },
    {
      title: "Perfil para completar",
      text: "[Profesión] con [tiempo] de experiencia en [área]. He trabajado con [herramientas]. Busco un puesto de [cargo] en [ciudad o remoto].",
    },
  ],
  LinkedIn: [
    {
      title: "Resumen para completar",
      text: "Soy [profesión] y vivo en [ciudad].\nTrabajo con [herramientas].\nMi último proyecto fue [proyecto], donde hice [tarea].\nMe interesa [tipo de trabajo].",
    },
    {
      title: "Invitación para conectar",
      text: "Hola, [nombre]. Estudié en la misma universidad y me interesa tu área. Me gustaría tenerte entre mis contactos.",
    },
  ],
  Carta: [
    {
      title: "Carta para completar",
      text: "Hola, [nombre o equipo]:\n\nMe interesa el puesto de [cargo] que publicaron en [lugar].\n\nEn [empresa o proyecto] hice [tarea] y aprendí [tema].\n\nMe gusta que su empresa [motivo].\n\nPueden escribirme a [correo].\n\n[Tu nombre]",
    },
    {
      title: "Correo para enviar el currículum",
      text: "Asunto: Postulación a [puesto] - [tu nombre]\n\nBuenos días:\n\nAdjunto mi currículum para el puesto de [cargo].\nGracias por su tiempo.\n\n[Tu nombre]\n[Teléfono]",
    },
  ],
};

// Lista para marcar. Muestra cuántos puntos van listos
function Checklist({ titulo, puntos }) {
  const { darkMode } = useTheme();
  const [marcados, setMarcados] = useState([]);

  const cambiar = (punto) =>
    setMarcados((antes) =>
      antes.includes(punto) ? antes.filter((p) => p !== punto) : [...antes, punto]
    );

  return (
    <div className={`rounded-lg p-6 ${darkMode ? "bg-gray-800" : "bg-white shadow"}`}>
      <h3 className="text-xl font-bold mb-1">{titulo}</h3>
      <p className="mb-4 text-sm">
        {marcados.length} de {puntos.length} listos
      </p>
      <ul className="space-y-3">
        {puntos.map((punto) => (
          <li key={punto}>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={marcados.includes(punto)}
                onChange={() => cambiar(punto)}
                className="mt-1 w-4 h-4 shrink-0 accent-purple-600"
              />
              <span className={marcados.includes(punto) ? "line-through opacity-70" : ""}>{punto}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Listas y textos gratis, separados por tema
export default function EmpleoPage() {
  const { darkMode } = useTheme();
  const [tema, setTema] = useState("Currículum");

  return (
    <>
      <Header />
      <main>
        <DottedSection hero>
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Recursos para buscar empleo</h1>
            <p className="text-lg md:text-xl mb-8">
              Listas para revisar y textos para copiar. Todo es gratis.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {Object.keys(listas).map((t) => (
                <button
                  key={t}
                  onClick={() => setTema(t)}
                  className={`px-6 py-3 rounded-md font-semibold transition cursor-pointer hover:bg-purple-600 hover:text-white ${
                    tema === t
                      ? "bg-purple-600 text-white"
                      : darkMode ? "bg-gray-700 text-white" : "bg-gray-200 text-gray-800"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </DottedSection>

        <DottedSection gray>
          <div className="grid lg:grid-cols-3 gap-6">
            <Checklist key={tema} {...listas[tema]} />
            {textos[tema].map((item) => (
              <CopyText key={item.title} {...item} />
            ))}
          </div>
        </DottedSection>

        <DottedSection>
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Sigue leyendo</h2>
            <p className="mb-8">En el blog hay consejos cortos sobre cada tema.</p>
            <Link
              href="/recursos/blog"
              className="inline-block bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 transition font-semibold"
            >
              Ir al blog
            </Link>
          </div>
        </DottedSection>
      </main>
      <Footer />
    </>
  );
}
