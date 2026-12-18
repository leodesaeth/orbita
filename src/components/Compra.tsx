"use client";

import { useState } from "react";
import { IconeWhatsApp } from "@/components/IconeWhatsApp";
import { esgotado, formatarNumero } from "@/lib/catalogo";
import type { Produto } from "@/lib/tipos";
import { linkWhatsApp, mensagemProduto } from "@/lib/whatsapp";

/** Seletor de numeração + botão de WhatsApp (fixo na base da tela no celular). */
export function Compra({ produto }: { produto: Produto }) {
  const [numero, setNumero] = useState<number | null>(null);
  const semEstoque = esgotado(produto);
  const href = linkWhatsApp(mensagemProduto(produto, numero));

  return (
    <div>
      {semEstoque ? (
        <p className="rounded-card bg-white p-4 text-sm ring-1 ring-inset ring-nevoa">
          <strong>Esgotado no momento.</strong> Chame no WhatsApp para saber quando chega.
        </p>
      ) : (
        <fieldset>
          <legend className="flex w-full items-baseline justify-between">
            <span className="rotulo text-cinza">Escolha a numeração</span>
            {numero === null && <span className="text-xs text-cinza">opcional</span>}
          </legend>
          <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6">
            {produto.numeracoes.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={numero === n}
                onClick={() => setNumero(numero === n ? null : n)}
                className={`h-12 rounded-card text-base font-semibold transition-colors ${
                  numero === n
                    ? "bg-obsidian text-gelo"
                    : "bg-white ring-1 ring-inset ring-nevoa hover:ring-obsidian"
                }`}
              >
                {formatarNumero(n)}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="pb-seguro fixed inset-x-0 bottom-0 z-20 bg-gelo/95 px-4 pt-3 shadow-[0_-4px_16px_rgba(16,18,22,0.08)] backdrop-blur md:static md:mt-6 md:bg-transparent md:p-0 md:shadow-none">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 w-full items-center justify-center gap-2 rounded-card bg-lime text-base font-bold text-obsidian hover:brightness-95"
        >
          <IconeWhatsApp />
          {semEstoque
            ? "Avise-me pelo WhatsApp"
            : numero !== null
              ? `Chamar no WhatsApp · nº ${formatarNumero(numero)}`
              : "Chamar no WhatsApp"}
        </a>
      </div>
    </div>
  );
}
