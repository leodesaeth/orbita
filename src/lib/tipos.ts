// Formato de um produto, igual à tabela `products` planejada no Supabase
// (ver aba "Arquitetura final" do documento). Cada cor de um modelo é um produto.

export type Publico = "masculino" | "feminino" | "infantil" | "unissex";

export type Midia =
  | {
      tipo: "foto";
      /** Arquivo de detalhe (até 1600 px). */
      src: string;
      /** Arquivo de grade (600 px). Na etapa 4 é gerado no envio. */
      grade: string;
      largura: number;
      altura: number;
      alt: string;
    }
  | {
      tipo: "video";
      src: string;
      capa: string;
      duracaoSegundos: number;
    };

export type Produto = {
  id: string;
  slug: string;
  marca: string;
  modelo: string;
  cor: string;
  /** Liga as cores do mesmo modelo ("Outras cores"). */
  chaveModelo: string;
  publico: Publico;
  /** Em centavos: R$ 699,90 = 69990. */
  precoCentavos: number;
  precoPromocionalCentavos: number | null;
  numeracoes: number[];
  /** Ordem importa: a primeira foto é a capa. */
  midia: Midia[];
  descricao: string | null;
  ativo: boolean;
  destaque: boolean;
  criadoEm: string;
  /** true = dados provisórios, ainda não conferidos pela loja. */
  exemplo?: boolean;
};
