import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { GradeProdutos } from "@/components/CardProduto";
import { Compra } from "@/components/Compra";
import { Galeria } from "@/components/Galeria";
import { Preco } from "@/components/Preco";
import {
  PUBLICOS,
  capa,
  formatarNumero,
  formatarPreco,
  outrasCores,
  precoAtual,
  produtoPorSlug,
  relacionados,
  slugify,
  todosProdutos,
} from "@/lib/catalogo";

export function generateStaticParams() {
  return todosProdutos().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/produto/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = produtoPorSlug(slug);
  if (!p) return { title: "Produto não encontrado" };

  // Prévia no WhatsApp: título com nome e preço; imagem = foto de capa.
  const titulo = `${p.marca} ${p.modelo} ${p.cor} — ${formatarPreco(precoAtual(p))}`;
  const numeros = p.numeracoes.length
    ? `Numerações: ${p.numeracoes.map(formatarNumero).join(", ")}.`
    : "Esgotado no momento.";
  const descricao = `${numeros} ORBITA · Seu estilo em movimento.`;
  const foto = capa(p);

  return {
    title: { absolute: titulo },
    description: descricao,
    openGraph: {
      title: titulo,
      description: descricao,
      type: "website",
      locale: "pt_BR",
      siteName: "ORBITA",
      url: `/produto/${p.slug}`,
      images: foto ? [{ url: foto.src, width: foto.largura, height: foto.altura, alt: foto.alt }] : [],
    },
  };
}

export default async function Page({ params }: PageProps<"/produto/[slug]">) {
  const { slug } = await params;
  const p = produtoPorSlug(slug);
  if (!p) notFound();

  const publico = PUBLICOS.find((x) => x.valor === p.publico);
  const cores = outrasCores(p);
  const parecidos = relacionados(p);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-6 sm:px-6 md:pb-10 md:pt-10">
      <nav aria-label="Caminho" className="mb-4 text-sm text-cinza">
        <ol className="flex flex-wrap items-center gap-1">
          <li><Link href="/tenis" className="hover:text-obsidian">Tênis</Link></li>
          {publico && (
            <>
              <li aria-hidden="true">/</li>
              <li><Link href={publico.rota} className="hover:text-obsidian">{publico.rotulo}</Link></li>
            </>
          )}
          <li aria-hidden="true">/</li>
          <li><Link href={`/marcas/${slugify(p.marca)}`} className="hover:text-obsidian">{p.marca}</Link></li>
        </ol>
      </nav>

      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <Galeria midia={p.midia} nome={`${p.marca} ${p.modelo}`} />

        <div className="md:sticky md:top-24 md:self-start">
          <p className="rotulo text-cinza">{p.marca}</p>
          <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">{p.modelo}</h1>
          <p className="mt-1 text-lg text-cinza">{p.cor}</p>
          <div className="mt-5">
            <Preco produto={p} grande />
          </div>

          {cores.length > 0 && (
            <div className="mt-6">
              <p className="rotulo mb-2 text-cinza">Outras cores</p>
              <ul className="flex flex-wrap gap-3">
                {cores.map((c) => {
                  const f = capa(c);
                  return (
                    <li key={c.id}>
                      <Link
                        href={`/produto/${c.slug}`}
                        className="block w-24 rounded-card bg-white p-1.5 ring-1 ring-inset ring-nevoa hover:ring-obsidian"
                      >
                        {f && (
                          <Image
                            src={f.grade}
                            alt=""
                            width={120}
                            height={160}
                            unoptimized
                            className="aspect-[3/4] w-full rounded object-cover"
                          />
                        )}
                        <span className="mt-1 block text-xs font-medium leading-tight">{c.cor}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="mt-8">
            <Compra produto={p} />
          </div>

          {p.descricao && (
            <div className="mt-8 border-t border-nevoa pt-6">
              <h2 className="rotulo text-cinza">Sobre o modelo</h2>
              <p className="mt-2 max-w-prose leading-relaxed">{p.descricao}</p>
            </div>
          )}
          <p className="mt-6 text-sm text-cinza">
            Disponibilidade e formas de pagamento são confirmadas pelo WhatsApp.
          </p>
        </div>
      </div>

      {parecidos.length > 0 && (
        <section className="mt-16" aria-labelledby="parecidos">
          <h2 id="parecidos" className="titulo-marca text-2xl sm:text-3xl">Você também pode gostar</h2>
          <div className="mt-6">
            <GradeProdutos produtos={parecidos} />
          </div>
        </section>
      )}
    </div>
  );
}
