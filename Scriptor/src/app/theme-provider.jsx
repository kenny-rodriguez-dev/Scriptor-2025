"use client";

import { createContext, useState, useEffect, useContext } from "react";

const ThemeContext = createContext();

// Guardo si el tema es claro u oscuro para usarlo en todas las páginas
export default function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  // Cambia entre claro y oscuro
  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Para usar el tema en otras partes
export function useTheme() {
  return useContext(ThemeContext);
}
