"use client";
import { useTheme } from "@/app/theme-provider";

// Sección con el fondo de puntos. La uso para no repetir los mismos estilos
export default function DottedSection({ gray = false, hero = false, children }) {
  const { darkMode } = useTheme();
  const dot = darkMode ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)";
  const background = darkMode
    ? gray ? "bg-gray-900" : "bg-black"
    : gray ? "bg-gray-100" : "bg-white";

  return (
    <section
      className={`${background} ${darkMode ? "text-white" : "text-gray-800"} ${
        hero ? "pt-40 pb-20" : "py-16"
      }`}
      style={{
        backgroundImage: `repeating-radial-gradient(circle, ${dot} 0, ${dot} 2px, transparent 2px, transparent 40px)`,
        backgroundSize: "40px 40px",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6 max-w-6xl">{children}</div>
    </section>
  );
}
