import { produtosExemplo } from "@/data/produtos-exemplo";
import type { Midia, Produto, Publico } from "@/lib/tipos";

// Fonte dos produtos. Hoje: dados provisórios do código.
// Na etapa 3 esta função passa a ler a tabela products do Supabase.
export function todosProdutos(): Produto[] {
  return produtosExemplo.filter((p) => p.ativo);
}

export function produtoPorSlug(slug: string) {
  return todosProdutos().find((p) => p.slug === slug) ?? null;
}

export const PUBLICOS: { valor: Publico; rotulo: string; rota: string }[] = [
  { valor: "masculino", rotulo: "Masculino", rota: "/masculino" },
  { valor: "feminino", rotulo: "Feminino", rota: "/feminino" },
  { valor: "infantil", rotulo: "Infantil", rota: "/infantil" },
];

export const FAIXAS_PRECO = [
  { id: "ate-299", rotulo: "Até R$ 299", min: 0, max: 29999 },
  { id: "300-499", rotulo: "R$ 300 a 499", min: 30000, max: 49999 },
  { id: "500-799", rotulo: "R$ 500 a 799", min: 50000, max: 79999 },
  { id: "800-mais", rotulo: "R$ 800 ou mais", min: 80000, max: Infinity },
] as const;

export const ORDENS = [
  { id: "destaques", rotulo: "Destaques" },
  { id: "recentes", rotulo: "Mais recentes" },
  { id: "menor-preco", rotulo: "Menor preço" },
  { id: "maior-preco", rotulo: "Maior preço" },
] as const;

export type OrdemId = (typeof ORDENS)[number]["id"];

export const slugify = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function marcas(produtos = todosProdutos()) {
  const mapa = new Map<string, string>();
  for (const p of produtos) mapa.set(slugify(p.marca), p.marca);
  return [...mapa].map(([slug, nome]) => ({ slug, nome })).sort((a, b) => a.nome.localeCompare(b.nome));
}

export const precoAtual = (p: Produto) => p.precoPromocionalCentavos ?? p.precoCentavos;
export const emOferta = (p: Produto) => p.precoPromocionalCentavos !== null;
export const descontoPct = (p: Produto) =>
  p.precoPromocionalCentavos === null
    ? 0
    : Math.round((1 - p.precoPromocionalCentavos / p.precoCentavos) * 100);

export const esgotado = (p: Produto) => p.numeracoes.length === 0;

export const fotos = (p: Produto) =>
  p.midia.filter((m): m is Extract<Midia, { tipo: "foto" }> => m.tipo === "foto");

export const capa = (p: Produto) => fotos(p)[0] ?? null;

export const formatarPreco = (centavos: number) =>
  (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export const formatarNumero = (n: number) => n.toLocaleString("pt-BR");

export const nomeCompleto = (p: Produto) => `${p.marca} ${p.modelo} · ${p.cor}`;

export function ordenar(produtos: Produto[], ordem: OrdemId) {
  const lista = [...produtos];
  const recentes = (a: Produto, b: Produto) => Date.parse(b.criadoEm) - Date.parse(a.criadoEm);
  switch (ordem) {
    case "menor-preco":
      return lista.sort((a, b) => precoAtual(a) - precoAtual(b));
    case "maior-preco":
      return lista.sort((a, b) => precoAtual(b) - precoAtual(a));
    case "recentes":
      return lista.sort(recentes);
    default:
      return lista.sort((a, b) => Number(b.destaque) - Number(a.destaque) || recentes(a, b));
  }
}

export function relacionados(p: Produto, limite = 4) {
  return ordenar(
    todosProdutos().filter((o) => o.id !== p.id),
    "destaques",
  )
    .sort((a, b) => Number(b.publico === p.publico) - Number(a.publico === p.publico))
    .slice(0, limite);
}

export const outrasCores = (p: Produto) =>
  todosProdutos().filter((o) => o.chaveModelo === p.chaveModelo && o.id !== p.id);
