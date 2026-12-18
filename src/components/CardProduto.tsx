import Image from "next/image";
import Link from "next/link";
import { Preco } from "@/components/Preco";
import { capa, descontoPct, emOferta, esgotado } from "@/lib/catalogo";
import type { Produto } from "@/lib/tipos";

export function CardProduto({ produto, prioridade = false }: { produto: Produto; prioridade?: boolean }) {
  const foto = capa(produto);
  return (
    <Link href={`/produto/${produto.slug}`} className="group block focus-visible:outline-offset-4">
      <div className="relative aspect-[3/4] overflow-hidden rounded-card bg-nevoa">
        {foto && (
          <Image
            src={foto.grade}
            alt={foto.alt}
            width={foto.largura}
            height={foto.altura}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            priority={prioridade}
            unoptimized
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute left-2 top-2 flex flex-col items-start gap-1">
          {emOferta(produto) && (
            <span className="rounded bg-lime px-2 py-0.5 text-xs font-bold text-obsidian">
              -{descontoPct(produto)}%
            </span>
          )}
          {esgotado(produto) && (
            <span className="rounded bg-obsidian px-2 py-0.5 text-xs font-bold text-gelo">Esgotado</span>
          )}
        </div>
      </div>
      <div className="mt-3 space-y-0.5">
        <p className="rotulo text-cinza">{produto.marca}</p>
        <h3 className="line-clamp-2 text-sm font-medium leading-snug sm:text-base">
          {produto.modelo} <span className="text-cinza">· {produto.cor}</span>
        </h3>
        <Preco produto={produto} />
      </div>
    </Link>
  );
}

export function GradeProdutos({ produtos, prioridade = 0 }: { produtos: Produto[]; prioridade?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
      {produtos.map((p, i) => (
        <li key={p.id}>
          <CardProduto produto={p} prioridade={i < prioridade} />
        </li>
      ))}
    </ul>
  );
}
