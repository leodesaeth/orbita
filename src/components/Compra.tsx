"use client";

import { useState } from "react";
import { esgotado, formatarNumero } from "@/lib/catalogo";
import type { Produto } from "@/lib/tipos";
import { linkWhatsApp, mensagemProduto } from "@/lib/whatsapp";

function IconeWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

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
