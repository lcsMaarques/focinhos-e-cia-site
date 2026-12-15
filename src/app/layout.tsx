import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Bricolage_Grotesque } from "next/font/google";
import { empresa } from "@/content/site";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-display", weight: ["500", "700", "800"] });
const texto = Atkinson_Hyperlegible({ subsets: ["latin"], variable: "--f-texto", weight: ["400", "700"] });

const titulo = "Focinhos & Cia | Pet shop em São Mateus, Juiz de Fora";

export const metadata: Metadata = {
  metadataBase: new URL(empresa.url),
  title: titulo,
  description: empresa.descricao,
  alternates: { canonical: "/" },
  openGraph: { title: titulo, description: empresa.descricao, url: "/", siteName: empresa.nome, locale: "pt_BR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#1B2A4A" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${texto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
