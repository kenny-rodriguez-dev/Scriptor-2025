import "./globals.css";
import ThemeProvider from "./theme-provider";
import FloatButtons from "./components/FloatButtons";

// Título y descripción de la página
export const metadata = {
  title: "Scriptor | Sitio de demostración",
  description: "Demostración de un sitio web para un servicio de redacción de currículums.",
  icons: {
    icon: "/scriptoricon.png",
  },
};

// Estructura que usan todas las páginas
export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <ThemeProvider>
          {children}
          <FloatButtons />
        </ThemeProvider>
      </body>
    </html>
  );
}
