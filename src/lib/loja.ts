// Dados da loja. Na etapa 4 passam a vir da tabela store_settings (painel).

export const LOJA = {
  nome: "ORBITA",
  slogan: "Seu estilo em movimento.",
  /**
   * Número do WhatsApp só com dígitos: 55 + DDD + número (ex.: "5511999999999").
   * Enquanto for null, o botão abre o WhatsApp para o cliente escolher o contato.
   */
  whatsapp: null as string | null,
  /** Endereço público do site, usado nas prévias de link. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};
