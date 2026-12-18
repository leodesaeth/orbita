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
   * Imagem da capa (hero): cenário criado + tênis real da loja recortado (Nike Air Max).
   * Duas versões: horizontal (computador) e quase quadrada (celular).
   */
  capa: {
    desktop: { src: "/capa/capa-desktop.jpg", largura: 1920, altura: 1080 },
    mobile: { src: "/capa/capa-mobile.jpg", largura: 1080, altura: 972 },
    alt: "Tênis Nike Air Max azul-marinho e branco sobre uma base de concreto, com grafite verde-lime na parede",
    /** Produto que aparece na imagem (o selo "Em destaque" leva até ele). */
    produtoSlug: "nike-air-max-azul-marinho-branco",
  },
  /** Endereço público do site, usado nas prévias de link. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};
