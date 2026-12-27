"use client";
import { useState } from "react";
import { useTheme } from "@/app/theme-provider";

// Lista de preguntas. Solo se queda abierta una a la vez
export default function Accordion({ items }) {
  const { darkMode } = useTheme();
  const [open, setOpen] = useState(null);

  return (
    <div className="max-w-3xl mx-auto space-y-3">
      {items.map((item, i) => (
        <div
          key={item.question}
          className={`rounded-md ${darkMode ? "bg-gray-800" : "bg-white shadow"}`}
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="w-full flex justify-between items-center gap-4 p-4 text-left font-semibold cursor-pointer hover:text-purple-600 transition-colors"
          >
            {item.question}
            <span className="text-purple-600 font-bold">{open === i ? "-" : "+"}</span>
          </button>
          <div
            className={`overflow-hidden transition-all duration-500 px-4 ${
              open === i ? "max-h-60 opacity-100 pb-4" : "max-h-0 opacity-0"
            }`}
          >
            <p>{item.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
