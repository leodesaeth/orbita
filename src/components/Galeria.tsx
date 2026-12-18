"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Midia } from "@/lib/tipos";

/** Galeria deslizante (scroll-snap) com miniaturas. O vídeo só carrega ao tocar. */
export function Galeria({ midia, nome }: { midia: Midia[]; nome: string }) {
  const trilho = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);

  function irPara(i: number) {
    const el = trilho.current;
    if (!el) return;
    const alvo = Math.max(0, Math.min(midia.length - 1, i));
    el.scrollTo({ left: alvo * el.clientWidth, behavior: "smooth" });
  }

  return (
    <div>
      <div className="relative">
        <div
          ref={trilho}
          onScroll={(e) => {
            const el = e.currentTarget;
            setAtual(Math.round(el.scrollLeft / el.clientWidth));
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") irPara(atual + 1);
            if (e.key === "ArrowLeft") irPara(atual - 1);
          }}
          tabIndex={0}
          aria-label={`Fotos de ${nome}`}
          aria-roledescription="galeria"
          className="flex snap-x snap-mandatory overflow-x-auto rounded-card bg-nevoa [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {midia.map((m, i) => (
            <div key={i} className="aspect-[3/4] w-full min-w-0 shrink-0 snap-center">
              {m.tipo === "foto" ? (
                <Image
                  src={m.src}
                  alt={m.alt}
                  width={m.largura}
                  height={m.altura}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  priority={i === 0}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              ) : (
                <video
                  src={m.src}
                  poster={m.capa}
                  controls
                  playsInline
                  preload="none"
                  className="h-full w-full bg-obsidian object-cover"
                />
              )}
            </div>
          ))}
        </div>

        {midia.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => irPara(atual - 1)}
              disabled={atual === 0}
              aria-label="Foto anterior"
              className="absolute left-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-gelo/90 text-xl text-obsidian shadow disabled:opacity-0 sm:flex"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => irPara(atual + 1)}
              disabled={atual === midia.length - 1}
              aria-label="Próxima foto"
              className="absolute right-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-gelo/90 text-xl text-obsidian shadow disabled:opacity-0 sm:flex"
            >
              ›
            </button>
            <p className="absolute bottom-3 right-3 rounded-full bg-obsidian/80 px-2.5 py-1 text-xs font-semibold text-gelo">
              {atual + 1}/{midia.length}
            </p>
          </>
        )}
      </div>

      {midia.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6">
          {midia.map((m, i) => (
            <button
              key={i}
              type="button"
              onClick={() => irPara(i)}
              aria-label={`Ver ${m.tipo === "foto" ? "foto" : "vídeo"} ${i + 1}`}
              aria-current={atual === i}
              className={`aspect-[3/4] overflow-hidden rounded-card bg-nevoa ring-2 ring-inset transition ${
                atual === i ? "ring-obsidian" : "ring-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={m.tipo === "foto" ? m.grade : m.capa}
                alt=""
                width={120}
                height={160}
                unoptimized
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
