// Dados da loja. Na etapa 4 passam a vir da tabela store_settings (painel).

export const LOJA = {
  nome: "ORBITA",
  slogan: "Seu estilo em movimento.",
  /**
   * Número do WhatsApp só com dígitos: 55 + DDD + número (ex.: "5511999999999").
   * Enquanto for null, o botão abre o WhatsApp para o cliente escolher o contato.
   */
  whatsapp: null as string | null,
  /**
   * Imagem de fundo da capa (hero). Provisória: foto real da loja.
   * Será trocada pela imagem criada para a capa quando ficar pronta.
   */
  capa: {
    src: "/exemplo/nike-air-max-azul-1.jpg",
    largura: 1200,
    altura: 1600,
    alt: "Tênis em destaque sobre a caixa, com a parede de tênis da loja ao fundo",
    /** Ponto de foco do recorte (CSS object-position). */
    foco: "50% 55%",
  },
  /** Endereço público do site, usado nas prévias de link. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};
