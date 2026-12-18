import type { Metadata } from "next";
import { PaginaCatalogo } from "@/components/PaginaCatalogo";

export const metadata: Metadata = { title: "Tênis masculino", description: "Tênis masculino na ORBITA. Escolha o seu e fale com a loja pelo WhatsApp." };

export default function Page() {
  return <PaginaCatalogo titulo="Masculino" fixo={{ publico: "masculino" }} />;
}
