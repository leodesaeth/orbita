"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { GradeProdutos } from "@/components/CardProduto";
import {
  FAIXAS_PRECO,
  ORDENS,
  PUBLICOS,
  formatarNumero,
  ordenar,
  precoAtual,
  slugify,
  type OrdemId,
} from "@/lib/catalogo";
import type { Produto } from "@/lib/tipos";

type Props = {
  produtos: Produto[];
  titulo: string;
  /** Filtros fixos da rota (ex.: /feminino fixa o público). */
  fixo?: { publico?: string; marca?: string; oferta?: boolean };
};

const semAcento = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function Chip({ ativo, onClick, children }: { ativo: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={ativo}
      className={`h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors ${
        ativo ? "bg-lime text-obsidian" : "bg-white text-obsidian ring-1 ring-inset ring-nevoa hover:ring-obsidian"
      }`}
    >
      {children}
    </button>
  );
}

export function Catalogo({ produtos, titulo, fixo = {} }: Props) {
  const params = useSearchParams();

  const busca = params.get("busca") ?? "";
  const [texto, setTexto] = useState(busca);
  const publico = fixo.publico ?? params.get("publico");
  const marca = fixo.marca ?? params.get("marca");
  const numero = params.get("numero") ? Number(params.get("numero")) : null;
  const faixa = params.get("preco");
  const ordem = (params.get("ordem") as OrdemId) ?? "destaques";

  // Filtros na URL pela History API nativa: atualiza na hora, sem nova consulta ao servidor
  // (o Next.js sincroniza useSearchParams). Só a parte "?..." muda; o caminho fica como está.
  function irPara(qs: string) {
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }
  function definir(chave: string, valor: string | null) {
    const novo = new URLSearchParams(params.toString());
    if (valor === null || valor === "") novo.delete(chave);
    else novo.set(chave, valor);
    irPara(novo.toString());
  }
  function limpar() {
    setTexto("");
    irPara("");
  }
  const alternar = (chave: string, valor: string, atual: string | null) =>
    definir(chave, atual === valor ? null : valor);

  const base = useMemo(
    () => (fixo.oferta ? produtos.filter((p) => p.precoPromocionalCentavos !== null) : produtos),
    [produtos, fixo.oferta],
  );

  const marcasDisponiveis = useMemo(() => {
    const m = new Map<string, string>();
    base.forEach((p) => m.set(slugify(p.marca), p.marca));
    return [...m].sort((a, b) => a[1].localeCompare(b[1]));
  }, [base]);

  const numerosDisponiveis = useMemo(
    () => [...new Set(base.flatMap((p) => p.numeracoes))].sort((a, b) => a - b),
    [base],
  );

  const resultado = useMemo(() => {
    const termo = semAcento(busca.trim());
    const f = FAIXAS_PRECO.find((x) => x.id === faixa);
    const lista = base.filter(
      (p) =>
        (!termo || semAcento(`${p.marca} ${p.modelo} ${p.cor}`).includes(termo)) &&
        (!publico || p.publico === publico || (p.publico === "unissex" && publico !== "infantil")) &&
        (!marca || slugify(p.marca) === marca) &&
        (numero === null || p.numeracoes.includes(numero)) &&
        (!f || (precoAtual(p) >= f.min && precoAtual(p) <= f.max)),
    );
    return ordenar(lista, ordem);
  }, [base, busca, publico, marca, numero, faixa, ordem]);

  const filtrosAtivos =
    (fixo.publico ? 0 : Number(!!publico)) +
    (fixo.marca ? 0 : Number(!!marca)) +
    Number(numero !== null) +
    Number(!!faixa) +
    Number(!!busca);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="titulo-marca text-3xl sm:text-5xl">{titulo}</h1>
          <p className="mt-2 text-sm text-cinza" aria-live="polite">
            {resultado.length} {resultado.length === 1 ? "modelo" : "modelos"}
          </p>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <span className="text-cinza">Ordenar</span>
          <select
            value={ordem}
            onChange={(e) => definir("ordem", e.target.value === "destaques" ? null : e.target.value)}
            className="h-10 rounded-card bg-white px-3 font-semibold ring-1 ring-inset ring-nevoa"
          >
            {ORDENS.map((o) => (
              <option key={o.id} value={o.id}>{o.rotulo}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6 space-y-3">
        <label htmlFor="busca" className="sr-only">Buscar por modelo ou marca</label>
        <input
          id="busca"
          type="search"
          inputMode="search"
          placeholder="Buscar por modelo ou marca"
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value);
            definir("busca", e.target.value);
          }}
          className="h-12 w-full rounded-card bg-white px-4 ring-1 ring-inset ring-nevoa placeholder:text-cinza focus:ring-obsidian"
        />

        {!fixo.publico && (
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0" role="group" aria-label="Público">
            {PUBLICOS.map((p) => (
              <Chip key={p.valor} ativo={publico === p.valor} onClick={() => alternar("publico", p.valor, publico)}>
                {p.rotulo}
              </Chip>
            ))}
          </div>
        )}

        <details className="group rounded-card bg-white ring-1 ring-inset ring-nevoa" open={filtrosAtivos > 0 || undefined}>
          <summary className="flex h-12 cursor-pointer list-none items-center justify-between px-4 font-semibold [&::-webkit-details-marker]:hidden">
            <span>
              Mais filtros
              {filtrosAtivos > 0 && (
                <span className="ml-2 rounded-full bg-obsidian px-2 py-0.5 text-xs text-gelo">{filtrosAtivos}</span>
              )}
            </span>
            <span aria-hidden="true" className="transition-transform group-open:rotate-180">▾</span>
          </summary>
          <div className="space-y-5 px-4 pb-5">
            {!fixo.marca && marcasDisponiveis.length > 1 && (
              <fieldset>
                <legend className="rotulo mb-2 text-cinza">Marca</legend>
                <div className="flex flex-wrap gap-2">
                  {marcasDisponiveis.map(([slug, nome]) => (
                    <Chip key={slug} ativo={marca === slug} onClick={() => alternar("marca", slug, marca)}>
                      {nome}
                    </Chip>
                  ))}
                </div>
              </fieldset>
            )}
            <fieldset>
              <legend className="rotulo mb-2 text-cinza">Numeração</legend>
              <div className="flex flex-wrap gap-2">
                {numerosDisponiveis.map((n) => (
                  <Chip
                    key={n}
                    ativo={numero === n}
                    onClick={() => alternar("numero", String(n), numero === null ? null : String(numero))}
                  >
                    {formatarNumero(n)}
                  </Chip>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="rotulo mb-2 text-cinza">Preço</legend>
              <div className="flex flex-wrap gap-2">
                {FAIXAS_PRECO.map((f) => (
                  <Chip key={f.id} ativo={faixa === f.id} onClick={() => alternar("preco", f.id, faixa)}>
                    {f.rotulo}
                  </Chip>
                ))}
              </div>
            </fieldset>
            {filtrosAtivos > 0 && (
              <button
                type="button"
                onClick={limpar}
                className="text-sm font-semibold underline underline-offset-4"
              >
                Limpar filtros
              </button>
            )}
          </div>
        </details>
      </div>

      <div className="mt-8">
        {resultado.length > 0 ? (
          <GradeProdutos produtos={resultado} prioridade={4} />
        ) : (
          <div className="rounded-card bg-white p-8 text-center ring-1 ring-inset ring-nevoa">
            <p className="text-lg font-semibold">Nenhum tênis encontrado com esses filtros.</p>
            <p className="mt-2 text-cinza">Tente outra numeração ou faixa de preço, ou fale com a loja pelo WhatsApp.</p>
            <button
              type="button"
              onClick={limpar}
              className="mt-4 h-11 rounded-card bg-obsidian px-5 font-semibold text-gelo"
            >
              Ver todos
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
