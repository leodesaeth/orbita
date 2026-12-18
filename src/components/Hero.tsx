import Image from "next/image";
import Link from "next/link";
import { IconeWhatsApp } from "@/components/IconeWhatsApp";
import { capa, marcas, produtoPorSlug } from "@/lib/catalogo";
import { LOJA } from "@/lib/loja";
import type { Produto } from "@/lib/tipos";
import { linkWhatsApp } from "@/lib/whatsapp";

type Props = { destaques: Produto[]; totalModelos: number };

/**
 * Capa da Home. Imagem: cenário criado + tênis real recortado.
 * Computador: a cena ocupa a capa inteira e o texto fica sobre o lado escuro.
 * Celular: a cena (versão quase quadrada) fica no topo e o texto logo abaixo.
 */
export function Hero({ destaques, totalModelos }: Props) {
  const { desktop, mobile, alt, produtoSlug } = LOJA.capa;
  const produtoDaCapa = produtoPorSlug(produtoSlug);
  const qtdMarcas = marcas().length;
  const contato = linkWhatsApp("Olá, ORBITA! Vim pelo catálogo e quero ajuda para escolher um tênis.");
  const miniaturas = destaques.filter((p) => p.slug !== produtoSlug).slice(0, 3);

  return (
    <section className="relative isolate overflow-hidden bg-obsidian text-gelo">
      {/* Imagem: uma versão para cada tamanho de tela */}
      <div className="relative aspect-[10/9] w-full md:aspect-video xl:absolute xl:inset-0 xl:-z-10 xl:aspect-auto">
        <picture>
          <source media="(min-width: 768px)" srcSet={desktop.src} width={desktop.largura} height={desktop.altura} />
          <img
            src={mobile.src}
            width={mobile.largura}
            height={mobile.altura}
            alt={alt}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover xl:object-[70%_50%]"
          />
        </picture>
        {/* Fusão com o preto: embaixo no celular; à esquerda e embaixo no computador */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-obsidian to-transparent xl:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-obsidian via-obsidian/70 via-35% to-transparent to-65% xl:block" />
        <div className="absolute inset-x-0 bottom-0 hidden h-32 bg-gradient-to-t from-obsidian/90 to-transparent xl:block" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 pb-10 sm:px-6 xl:flex xl:min-h-[700px] xl:items-center xl:py-20">
        <div className="-mt-10 max-w-3xl xl:mt-0">
          <p className="rotulo flex items-center gap-3 text-lime">
            <span aria-hidden="true" className="h-0.5 w-8 bg-lime" />
            Sneakers &amp; street culture
          </p>

          <h1 className="mt-5">
            <span className="titulo-marca block whitespace-nowrap text-[8.4vw] leading-[0.92] sm:text-6xl xl:text-[4.25rem]">
              Seu estilo em
            </span>
            <span
              className="mt-2 block origin-left -rotate-3 whitespace-nowrap font-pincel text-[13.5vw] uppercase leading-[0.95] tracking-tight text-lime sm:text-8xl xl:text-[7.5rem]"
              style={{ textShadow: "0 6px 30px rgba(197, 240, 74, 0.18)" }}
            >
              Movimento.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base text-gelo/80 sm:text-lg">
            Tênis para todos os momentos. Marcas, estilos e atitude em um só lugar.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/tenis"
              className="flex h-13 items-center rounded-full bg-lime px-7 text-base font-bold text-obsidian hover:brightness-95"
            >
              Ver catálogo
            </Link>
            <a
              href={contato}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-13 items-center gap-2 rounded-full bg-obsidian/40 px-6 text-base font-semibold ring-1 ring-inset ring-gelo/40 backdrop-blur hover:ring-gelo"
            >
              <IconeWhatsApp tamanho={20} />
              Fale conosco
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gelo/75">
            <li className="flex items-center gap-2">
              <IconeWhatsApp tamanho={18} />
              Atendimento pelo WhatsApp
            </li>
            <li className="flex items-center gap-2 sm:border-l sm:border-gelo/20 sm:pl-6">
              <strong className="text-gelo">{totalModelos}</strong> modelos no catálogo
            </li>
            <li className="flex items-center gap-2 sm:border-l sm:border-gelo/20 sm:pl-6">
              <strong className="text-gelo">{qtdMarcas}</strong> marcas
            </li>
          </ul>
        </div>
      </div>

      {/* Canto inferior direito (computador): o tênis da capa + outros destaques */}
      <div className="absolute bottom-6 right-0 hidden w-full xl:block">
        <div className="mx-auto flex max-w-6xl items-end justify-end gap-3 px-6">
          {produtoDaCapa && (
            <Link
              href={`/produto/${produtoDaCapa.slug}`}
              className="mr-2 rounded-full bg-obsidian/70 px-4 py-2 text-sm font-semibold ring-1 ring-inset ring-gelo/20 backdrop-blur hover:ring-lime"
            >
              Em destaque: {produtoDaCapa.marca} {produtoDaCapa.modelo} <span aria-hidden="true">→</span>
            </Link>
          )}
          {miniaturas.map((p) => {
            const f = capa(p);
            return (
              f && (
                <Link
                  key={p.id}
                  href={`/produto/${p.slug}`}
                  title={`${p.marca} ${p.modelo} · ${p.cor}`}
                  className="block w-14 overflow-hidden rounded-card ring-1 ring-inset ring-gelo/25 transition hover:ring-2 hover:ring-lime"
                >
                  <Image
                    src={f.grade}
                    alt={`${p.marca} ${p.modelo} ${p.cor}`}
                    width={56}
                    height={75}
                    unoptimized
                    className="aspect-[3/4] w-full object-cover"
                  />
                </Link>
              )
            );
          })}
        </div>
      </div>
    </section>
  );
}
