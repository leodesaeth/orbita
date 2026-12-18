import type { Midia, Produto } from "@/lib/tipos";

// ⚠️ DADOS PROVISÓRIOS — criados para o projeto não travar.
// Nomes, cores, preços, numerações e públicos são suposições e precisam ser
// conferidos pela loja. As fotos são reais (enviadas pela loja).
// Na etapa 3 estes produtos vão para o Supabase e passam a ser editados pelo painel.

const foto = (arquivo: string, alt: string): Midia => ({
  tipo: "foto",
  src: `/exemplo/${arquivo}`,
  grade: `/exemplo/${arquivo}`,
  largura: 960,
  altura: 1280,
  alt,
});

export const produtosExemplo: Produto[] = [
  {
    id: "exemplo-1",
    slug: "adidas-adi2000-branco-cinza-preto",
    marca: "adidas",
    modelo: "ADI2000",
    cor: "Branco/Cinza/Preto",
    chaveModelo: "adidas-adi2000",
    publico: "masculino",
    precoCentavos: 59990, // provisório
    precoPromocionalCentavos: null,
    numeracoes: [38, 39, 40, 41, 42, 43], // provisório
    midia: [
      foto("adidas-adi2000-1.jpg", "adidas ADI2000 branco, cinza e preto, vista lateral sobre a caixa"),
      foto("adidas-adi2000-2.jpg", "adidas ADI2000, vista de três quartos com os cadarços largos"),
      foto("adidas-adi2000-3.jpg", "Par de adidas ADI2000 em frente à caixa"),
      foto("adidas-adi2000-4.jpg", "adidas ADI2000, vista lateral interna"),
    ],
    descricao:
      "Visual skate dos anos 2000, com cadarços largos, solado preto robusto e as três listras em contraste. (Descrição provisória.)",
    ativo: true,
    destaque: true,
    criadoEm: "2026-12-17T12:00:00-03:00",
    exemplo: true,
  },
  {
    id: "exemplo-2",
    slug: "adidas-forum-low-branco-cinza-azul",
    marca: "adidas",
    modelo: "Forum Low",
    cor: "Branco/Cinza/Azul",
    chaveModelo: "adidas-forum-low",
    publico: "feminino",
    precoCentavos: 54990, // provisório
    precoPromocionalCentavos: 47990, // provisório — serve para testar a exibição de oferta
    numeracoes: [34, 35, 36, 37, 38, 39], // provisório
    midia: [
      foto("adidas-forum-low-1.jpg", "adidas Forum Low branco, cinza e azul, vista lateral sobre a caixa"),
      foto("adidas-forum-low-2.jpg", "adidas Forum Low, vista de três quartos com a tira no tornozelo"),
      foto("adidas-forum-low-3.jpg", "adidas Forum Low na mão, mostrando as listras azuis"),
    ],
    descricao:
      "Clássico do basquete dos anos 80 em versão cano baixo, com tira no tornozelo e listras azuis. (Descrição provisória.)",
    ativo: true,
    destaque: false,
    criadoEm: "2026-12-16T12:00:00-03:00",
    exemplo: true,
  },
  {
    id: "exemplo-3",
    slug: "nike-dunk-low-branco-marrom",
    marca: "Nike",
    modelo: "Dunk Low",
    cor: "Branco/Marrom",
    chaveModelo: "nike-dunk-low",
    publico: "feminino",
    precoCentavos: 79990, // provisório
    precoPromocionalCentavos: null,
    numeracoes: [34, 35, 36, 37, 38, 39], // provisório
    midia: [
      foto("nike-dunk-low-1.jpg", "Nike Dunk Low branco e marrom, vista lateral sobre a caixa"),
      foto("nike-dunk-low-2.jpg", "Par de Nike Dunk Low em frente à caixa"),
      foto("nike-dunk-low-3.jpg", "Nike Dunk Low sobre a caixa, vista de três quartos"),
      foto("nike-dunk-low-4.jpg", "Nike Dunk Low, vista frontal de três quartos"),
    ],
    descricao:
      "Ícone do basquete que virou clássico de rua, em branco com marrom. (Descrição provisória.)",
    ativo: true,
    destaque: true,
    criadoEm: "2026-12-15T12:00:00-03:00",
    exemplo: true,
  },
];

/** Formata centavos como "R$ 599,90". */
export const formatarPreco = (centavos: number) =>
  (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
