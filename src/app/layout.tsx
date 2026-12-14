import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import { themeInitScript } from "@/components/ThemeToggle";
import "./globals.css";

// Una sola familia variable: el eje de ancho condensa las cifras cuando se vuelven dato.
const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: "Carlos Muñoz, Data & BI Solutions Lead",
  description:
    "Portafolio de Carlos Muñoz Carrasco, consultor senior en datos en Santiago de Chile: informes Power BI, arquitectura y gobernanza de datos.",
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={instrument.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
