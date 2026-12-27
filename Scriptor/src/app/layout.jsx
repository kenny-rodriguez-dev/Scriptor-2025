import "./globals.css";
import ThemeProvider from "./theme-provider";
import FloatButtons from "./components/FloatButtons";

export const metadata = {
  title: "Scriptor | Sitio de demostración",
  description: "Demostración de un sitio web para un servicio de redacción de currículums.",
  icons: {
    icon: "/scriptoricon.png",
  },
};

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
