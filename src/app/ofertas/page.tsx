import type { Metadata } from "next";
import { PaginaCatalogo } from "@/components/PaginaCatalogo";

export const metadata: Metadata = { title: "Ofertas", description: "Tênis em oferta na ORBITA." };

export default function Page() {
  return <PaginaCatalogo titulo="Ofertas" fixo={{ oferta: true }} />;
}
