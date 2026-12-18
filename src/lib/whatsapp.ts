import { LOJA } from "@/lib/loja";
import { formatarNumero, formatarPreco, precoAtual } from "@/lib/catalogo";
import type { Produto } from "@/lib/tipos";

/** Mensagem pronta que identifica o produto (e a numeração, se escolhida). */
export function mensagemProduto(p: Produto, numeracao: number | null) {
  const linhas = [
    "Olá, ORBITA! Vi este tênis no catálogo e quero saber mais:",
    `${p.marca} ${p.modelo} · ${p.cor}`,
    numeracao !== null
      ? `Numeração: ${formatarNumero(numeracao)}`
      : "Quais numerações vocês têm disponíveis?",
    `Preço: ${formatarPreco(precoAtual(p))}`,
    `${LOJA.siteUrl}/produto/${p.slug}`,
  ];
  return linhas.join("\n");
}

/** Link do WhatsApp com a mensagem preenchida. */
export function linkWhatsApp(texto: string) {
  const base = LOJA.whatsapp ? `https://wa.me/${LOJA.whatsapp}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(texto)}`;
}
