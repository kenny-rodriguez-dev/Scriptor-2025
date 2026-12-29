"use client";
import { useState } from "react";
import { useTheme } from "@/app/theme-provider";

// Texto con un botón para copiarlo
export default function CopyText({ title, text }) {
  const { darkMode } = useTheme();
  const [message, setMessage] = useState("Copiar");

  // Copia el texto y avisa que ya se copió
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Copiado");
    } catch {
      // Algunos navegadores no dejan copiar con el botón
      setMessage("Selecciona el texto y cópialo");
    }
    setTimeout(() => setMessage("Copiar"), 2000);
  };

  return (
    <div className={`rounded-lg p-6 flex flex-col ${darkMode ? "bg-gray-800" : "bg-white shadow"}`}>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="whitespace-pre-line mb-6 grow">{text}</p>
      <button
        onClick={copy}
        className="self-start bg-purple-600 text-white px-5 py-2 rounded-md hover:bg-purple-700 transition font-semibold cursor-pointer"
      >
        {message}
      </button>
    </div>
  );
}
