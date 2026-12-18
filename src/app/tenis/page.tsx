import type { Metadata } from "next";
import { PaginaCatalogo } from "@/components/PaginaCatalogo";

export const metadata: Metadata = { title: "Tênis", description: "Todos os tênis da ORBITA: masculinos, femininos e infantis." };

export default function Page() {
  return <PaginaCatalogo titulo="Todos os tênis" />;
}
