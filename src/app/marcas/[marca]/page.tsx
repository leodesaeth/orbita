import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaginaCatalogo } from "@/components/PaginaCatalogo";
import { marcas } from "@/lib/catalogo";

export function generateStaticParams() {
  return marcas().map((m) => ({ marca: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/marcas/[marca]">): Promise<Metadata> {
  const { marca } = await params;
  const nome = marcas().find((m) => m.slug === marca)?.nome ?? "Marca";
  return { title: `Tênis ${nome}`, description: `Tênis ${nome} na ORBITA.` };
}

export default async function Page({ params }: PageProps<"/marcas/[marca]">) {
  const { marca } = await params;
  const m = marcas().find((x) => x.slug === marca);
  if (!m) notFound();
  return <PaginaCatalogo titulo={m.nome} fixo={{ marca: m.slug }} />;
}
