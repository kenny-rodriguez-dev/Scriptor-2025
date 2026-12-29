"use client";
import Link from "next/link";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import DottedSection from "@/app/components/DottedSection";
import Accordion from "@/app/components/Accordion";
import CopyText from "@/app/components/CopyText";
import { useTheme } from "@/app/theme-provider";

// Lo que incluye el kit
const included = [
  { title: "Guía corta", text: "Explica qué poner en cada parte del perfil, en orden." },
  { title: "Titulares", text: "Ejemplos para estudiantes, técnicos, vendedores y desarrolladores." },
  { title: "Resúmenes", text: "Textos con espacios en blanco para que pongas tus datos." },
  { title: "Mensajes", text: "Para saludar, pedir información y responder a una oferta." },
  { title: "Portadas", text: "Imágenes sencillas para cambiarles el nombre y el color." },
  { title: "Ideas para publicar", text: "Temas fáciles, como contar un proyecto o un curso que terminaste." },
];

// Estos tres textos se pueden copiar gratis desde la página
const samples = [
  {
    title: "Titular",
    text: "[Tu profesión] | [Herramienta 1], [herramienta 2] y [herramienta 3] | Busco [tipo de trabajo]",
  },
  {
    title: "Mensaje a un reclutador",
    text: "Hola, [nombre]. Vi la oferta de [puesto] y me interesa.\nTengo experiencia con [herramienta] y vivo en [ciudad].\n¿Te puedo enviar mi currículum por aquí?",
  },
  {
    title: "Mensaje para dar las gracias",
    text: "Hola, [nombre]. Gracias por la entrevista de hoy.\nMe gustó conocer el proyecto de [tema].\nQuedo atento si necesitas algo más.",
  },
];

// Para quién sirve
const people = [
  { title: "Estudiantes", text: "Para mostrar tus cursos y proyectos cuando todavía no tienes experiencia." },
  { title: "Personas que buscan trabajo", text: "Para que tu perfil diga lo mismo que tu currículum." },
  { title: "Freelancers", text: "Para explicar qué haces y enseñar tus trabajos." },
  { title: "Negocios pequeños", text: "Para presentar al dueño y contar qué vende el negocio." },
];

// Preguntas frecuentes
const questions = [
  { question: "¿Sirve si recién abrí mi cuenta?", answer: "Sí. La guía empieza por la foto, el titular y el resumen." },
  { question: "¿Puedo cambiar los textos?", answer: "Sí, y es lo mejor. Son una base para que escribas con tus palabras." },
  { question: "¿En qué formato viene?", answer: "En Word para los textos y en PNG para las portadas." },
  { question: "¿Ustedes cambian mi perfil?", answer: "No. El kit es para hacerlo por tu cuenta. Si prefieres ayuda, mira el servicio de LinkedIn." },
];

// Página del kit de LinkedIn. El precio es de ejemplo
export default function KitPage() {
  const { darkMode } = useTheme();
  const card = `rounded-lg p-6 ${darkMode ? "bg-gray-800" : "bg-white shadow"}`;

  return (
    <>
      <Header />
      <main>
        <DottedSection hero>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <img
              src="/perfil-despues.webp"
              alt="Ejemplo de un perfil de LinkedIn completo"
              className="w-full max-w-lg mx-auto rounded shadow-md"
            />
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Kit de LinkedIn</h1>
              <p className="text-lg mb-6">
                Una guía y varios textos para completar tu perfil por tu cuenta, sin empezar desde cero.
              </p>
              <p className="text-3xl font-bold">$12</p>
              <p className="text-sm mb-6">Precio de ejemplo.</p>
              <Link
                href="/contacto"
                className="inline-block bg-purple-600 text-white px-6 py-3 rounded-md hover:bg-purple-700 transition font-semibold"
              >
                Pedir kit
              </Link>
            </div>
          </div>
        </DottedSection>

        <DottedSection gray>
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">Qué trae</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {included.map((item) => (
              <div key={item.title} className={card}>
                <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                  <CheckCircleIcon color="success" />
                  {item.title}
                </h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </DottedSection>

        <DottedSection>
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-center">Prueba una parte</h2>
          <p className="text-center mb-10">Copia estos textos y cambia lo que está entre corchetes.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {samples.map((item) => (
              <CopyText key={item.title} {...item} />
            ))}
          </div>
        </DottedSection>

        <DottedSection gray>
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">Para quién es</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {people.map((item) => (
              <div key={item.title} className={card}>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </DottedSection>

        <DottedSection>
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">Preguntas sobre el kit</h2>
          <Accordion items={questions} />
          <p className="text-center mt-10">
            ¿Prefieres que lo escribamos contigo?{" "}
            <Link href="/servicios/linkedin" className="text-purple-600 font-semibold hover:underline">
              Mira el servicio de LinkedIn
            </Link>
          </p>
        </DottedSection>
      </main>
      <Footer />
    </>
  );
}
