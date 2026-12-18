import { descontoPct, emOferta, formatarPreco, precoAtual } from "@/lib/catalogo";
import type { Produto } from "@/lib/tipos";

export function Preco({ produto, grande = false }: { produto: Produto; grande?: boolean }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-2">
      <span className={grande ? "text-3xl font-bold" : "text-base font-bold"}>
        {formatarPreco(precoAtual(produto))}
      </span>
      {emOferta(produto) && (
        <>
          <span className={`text-cinza line-through ${grande ? "text-base" : "text-xs"}`}>
            <span className="sr-only">de </span>
            {formatarPreco(produto.precoCentavos)}
          </span>
          {grande && (
            <span className="rounded bg-lime px-2 py-0.5 text-sm font-bold text-obsidian">
              -{descontoPct(produto)}%
            </span>
          )}
        </>
      )}
    </p>
  );
}
