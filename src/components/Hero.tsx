import Image from "next/image";
import Link from "next/link";
import { IconeWhatsApp } from "@/components/IconeWhatsApp";
import { capa, marcas } from "@/lib/catalogo";
import { LOJA } from "@/lib/loja";
import type { Produto } from "@/lib/tipos";
import { linkWhatsApp } from "@/lib/whatsapp";

type Props = { destaques: Produto[]; totalModelos: number };

/** Capa da Home: imagem escura em tela cheia, título com "MOVIMENTO." em pincel, destaques à direita. */
export function Hero({ destaques, totalModelos }: Props) {
  const img = LOJA.capa;
  const qtdMarcas = marcas().length;
  const contato = linkWhatsApp("Olá, ORBITA! Vim pelo catálogo e quero ajuda para escolher um tênis.");

  return (
    <section className="relative isolate overflow-hidden bg-obsidian text-gelo">
      {/* Imagem: no celular ocupa o topo; no computador, a metade direita */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[62%] md:inset-y-0 md:left-auto md:h-full md:w-[62%]">
        <Image
          src={img.src}
          alt={img.alt}
          width={img.largura}
          height={img.altura}
          priority
          unoptimized
          sizes="(min-width: 768px) 62vw, 100vw"
          className="h-full w-full object-cover"
          style={{ objectPosition: img.foco }}
        />
        {/* Degradês que fundem a foto no preto */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-obsidian/10 md:bg-gradient-to-r md:from-obsidian md:via-obsidian/55 md:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-t from-obsidian to-transparent md:block" />
      </div>

      <div className="mx-auto grid min-h-[calc(100svh-3.5rem)] max-w-6xl content-end gap-10 px-4 pb-10 pt-[46svh] sm:px-6 md:min-h-[640px] md:grid-cols-[1fr_auto] md:content-center md:items-center md:py-20 lg:min-h-[720px]">
        <div className="max-w-3xl">
          <p className="rotulo flex items-center gap-3 text-lime">
            <span aria-hidden="true" className="h-0.5 w-8 bg-lime" />
            Sneakers &amp; street culture
          </p>

          <h1 className="mt-5">
            <span className="titulo-marca block whitespace-nowrap text-[8.4vw] leading-[0.92] sm:text-6xl lg:text-[4.25rem]">
              Seu estilo em
            </span>
            <span
              className="mt-2 block origin-left -rotate-3 whitespace-nowrap font-pincel text-[13.5vw] uppercase leading-[0.95] tracking-tight text-lime sm:text-8xl lg:text-[7.5rem]"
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
              className="flex h-13 items-center gap-2 rounded-full px-6 text-base font-semibold ring-1 ring-inset ring-gelo/40 hover:ring-gelo"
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

        {/* Destaques: miniaturas compactas no canto inferior direito (ref. 2) */}
        {destaques.length > 0 && (
          <nav aria-label="Tênis em destaque" className="hidden self-end md:block">
            <ul className="grid gap-2.5">
              {destaques.slice(0, 3).map((p) => {
                const f = capa(p);
                return (
                  <li key={p.id}>
                    <Link
                      href={`/produto/${p.slug}`}
                      title={`${p.marca} ${p.modelo} · ${p.cor}`}
                      className="block w-[72px] overflow-hidden rounded-card ring-1 ring-inset ring-gelo/25 transition hover:ring-2 hover:ring-lime"
                    >
                      {f && (
                        <Image
                          src={f.grade}
                          alt={`${p.marca} ${p.modelo} ${p.cor}`}
                          width={72}
                          height={96}
                          unoptimized
                          className="aspect-[3/4] w-full object-cover"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}
