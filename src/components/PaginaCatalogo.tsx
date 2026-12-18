import { Suspense } from "react";
import { GradeProdutos } from "@/components/CardProduto";
import { Catalogo } from "@/components/Catalogo";
import { ordenar, slugify, todosProdutos } from "@/lib/catalogo";

type Props = {
  titulo: string;
  fixo?: { publico?: string; marca?: string; oferta?: boolean };
};

/** Página de catálogo: a grade já vem pronta no HTML; os filtros ligam no navegador. */
export function PaginaCatalogo({ titulo, fixo }: Props) {
  const produtos = todosProdutos();
  const iniciais = ordenar(
    produtos.filter(
      (p) =>
        (!fixo?.publico || p.publico === fixo.publico || (p.publico === "unissex" && fixo.publico !== "infantil")) &&
        (!fixo?.marca || slugify(p.marca) === fixo.marca) &&
        (!fixo?.oferta || p.precoPromocionalCentavos !== null),
    ),
    "destaques",
  );

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
          <h1 className="titulo-marca text-3xl sm:text-5xl">{titulo}</h1>
          <div className="mt-8">
            <GradeProdutos produtos={iniciais} prioridade={4} />
          </div>
        </div>
      }
    >
      <Catalogo produtos={produtos} titulo={titulo} fixo={fixo} />
    </Suspense>
  );
}
