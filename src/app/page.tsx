import Image from "next/image";
import Link from "next/link";
import { GradeProdutos } from "@/components/CardProduto";
import { PUBLICOS, capa, emOferta, marcas, ordenar, todosProdutos } from "@/lib/catalogo";
import { LOJA } from "@/lib/loja";

function Secao({ titulo, href, children }: { titulo: string; href?: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 sm:pt-20">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="titulo-marca text-2xl sm:text-4xl">{titulo}</h2>
        {href && (
          <Link href={href} className="shrink-0 text-sm font-semibold underline underline-offset-4">
            Ver todos
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  const produtos = todosProdutos();
  const destaques = ordenar(produtos.filter((p) => p.destaque), "destaques").slice(0, 8);
  const novidades = ordenar(produtos, "recentes").slice(0, 8);
  const ofertas = produtos.filter(emOferta).slice(0, 8);
  const fotoCapa = destaques[0] ? capa(destaques[0]) : null;

  return (
    <>
      {/* Capa */}
      <section className="bg-obsidian text-gelo">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-10 pt-8 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:pb-16 md:pt-14">
          <div>
            <p className="rotulo text-lime">Tênis multimarcas</p>
            <h1 className="titulo-marca mt-4 text-[10.5vw] sm:text-7xl lg:text-8xl">
              Seu estilo
              <br />
              em movimento.
            </h1>
            <p className="mt-5 max-w-md text-base text-gelo/75 sm:text-lg">
              Masculino, feminino e infantil. Escolha o seu modelo e fale direto com a loja pelo WhatsApp.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/tenis"
                className="flex h-12 items-center rounded-card bg-gelo px-6 font-bold text-obsidian hover:bg-white"
              >
                Ver catálogo
              </Link>
              {ofertas.length > 0 && (
                <Link
                  href="/ofertas"
                  className="flex h-12 items-center rounded-card px-6 font-bold ring-1 ring-inset ring-gelo/30 hover:ring-gelo"
                >
                  Ofertas
                </Link>
              )}
            </div>
          </div>
          {fotoCapa && destaques[0] && (
            <Link
              href={`/produto/${destaques[0].slug}`}
              className="relative block aspect-[4/5] overflow-hidden rounded-card md:aspect-[3/4]"
            >
              <Image
                src={fotoCapa.src}
                alt={fotoCapa.alt}
                width={fotoCapa.largura}
                height={fotoCapa.altura}
                priority
                unoptimized
                sizes="(min-width: 768px) 40vw, 100vw"
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded bg-obsidian/85 px-3 py-1.5 text-sm font-semibold">
                {destaques[0].marca} {destaques[0].modelo}
              </span>
            </Link>
          )}
        </div>
      </section>

      {/* Atalhos por público */}
      <nav aria-label="Comprar por público" className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <ul className="grid grid-cols-3 gap-2 sm:gap-4">
          {PUBLICOS.map((p) => (
            <li key={p.valor}>
              <Link
                href={p.rota}
                className="flex h-16 items-center justify-center rounded-card bg-grafite text-sm font-bold uppercase tracking-wide text-gelo hover:bg-obsidian sm:h-24 sm:text-lg"
              >
                {p.rotulo}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {destaques.length > 0 && (
        <Secao titulo="Destaques" href="/tenis">
          <GradeProdutos produtos={destaques} />
        </Secao>
      )}

      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 sm:pt-20" aria-labelledby="marcas">
        <h2 id="marcas" className="rotulo text-cinza">Marcas</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {marcas(produtos).map((m) => (
            <li key={m.slug}>
              <Link
                href={`/marcas/${m.slug}`}
                className="titulo-marca flex h-14 items-center rounded-card bg-white px-6 text-xl ring-1 ring-inset ring-nevoa hover:ring-obsidian"
              >
                {m.nome}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Secao titulo="Novidades" href="/tenis?ordem=recentes">
        <GradeProdutos produtos={novidades} />
      </Secao>

      {ofertas.length > 0 && (
        <Secao titulo="Ofertas" href="/ofertas">
          <GradeProdutos produtos={ofertas} />
        </Secao>
      )}

      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 sm:pt-20">
        <div className="rounded-card bg-obsidian p-6 text-gelo sm:p-10">
          <p className="titulo-marca text-2xl sm:text-4xl">Achou o seu?</p>
          <p className="mt-3 max-w-lg text-gelo/75">
            Abra o produto, escolha a numeração e toque em “Chamar no WhatsApp”. A mensagem já vai com o modelo,
            a cor e o tamanho.
          </p>
          <Link
            href="/tenis"
            className="mt-6 inline-flex h-12 items-center rounded-card bg-lime px-6 font-bold text-obsidian"
          >
            Ver todos os tênis
          </Link>
        </div>
      </section>

      <p className="sr-only">{LOJA.slogan}</p>
    </>
  );
}
