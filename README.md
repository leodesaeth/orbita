# ORBITA — Seu estilo em movimento

Catálogo digital de tênis multimarcas com contato pelo WhatsApp.
Next.js (App Router) · React · TypeScript · Tailwind CSS · Supabase (a partir da entrega 1.2) · Vercel.

## Estado atual: entrega 1.1 — projeto base

- Identidade aplicada: cores (Obsidian, Grafite, Lime, Branco gelo), fonte Archivo e logo.
- Página provisória para conferir marca, cores e fonte no celular.
- Site fora do Google (`noindex`) até o lançamento.

## Rodar no computador

Requer Node.js 20 ou mais recente.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
npm run lint
```

## Publicar na Vercel

1. Envie esta pasta para um repositório no GitHub.
2. Na Vercel: **Add New → Project → Import** o repositório.
3. Mantenha as opções detectadas (Framework: Next.js) e clique em **Deploy**.

Nenhuma variável de ambiente é necessária nesta entrega.

## Organização

```
src/app/layout.tsx      fonte, metadados, cor do navegador
src/app/globals.css     cores e estilos da marca (tokens do Tailwind)
src/app/page.tsx        página provisória (será a Home na etapa 2)
src/app/icon.svg        ícone da aba
src/app/fonts/          Archivo variável (licença OFL)
src/components/Logo.tsx logo ORBITA
```

## Regras de cor

- **Lime** só como fundo de ação (botão do WhatsApp, filtro ativo, selo de oferta), sempre com texto Obsidian.
  Nunca usar Lime como cor de texto sobre fundo claro.
- Catálogo e produto em fundo Branco gelo; cabeçalho, capa e rodapé em Obsidian.
