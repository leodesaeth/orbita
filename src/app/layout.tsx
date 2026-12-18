import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Cabecalho } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";
import { LOJA } from "@/lib/loja";
import "./globals.css";

// Archivo (licença OFL) servida pelo próprio site: um único arquivo variável
// com peso e largura, ~90 KB, sem depender do Google Fonts.
const archivo = localFont({
  src: "./fonts/archivo-variable.woff2",
  weight: "100 900",
  variable: "--font-archivo",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

// Knewave (licença OFL): letra de pincel usada só no destaque "MOVIMENTO." da capa. ~17 KB.
const pincel = localFont({
  src: "./fonts/knewave.woff2",
  weight: "400",
  variable: "--font-knewave",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(LOJA.siteUrl),
  title: {
    default: "ORBITA — Seu estilo em movimento",
    template: "%s · ORBITA",
  },
  description:
    "Catálogo de tênis masculinos, femininos e infantis das melhores marcas. Escolha o seu e fale com a loja pelo WhatsApp.",
  applicationName: "ORBITA",
  // Fora do Google até o lançamento. Removido na entrega 6.1.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#101216",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${pincel.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <Cabecalho />
        <main className="flex-1">{children}</main>
        <Rodape />
      </body>
    </html>
  );
}
