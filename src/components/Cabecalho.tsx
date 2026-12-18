import Link from "next/link";
import { Logo } from "@/components/Logo";
import { IconeWhatsApp } from "@/components/IconeWhatsApp";
import { PUBLICOS } from "@/lib/catalogo";
import { linkWhatsApp } from "@/lib/whatsapp";

const LINKS = [...PUBLICOS.map((p) => ({ href: p.rota, rotulo: p.rotulo })), { href: "/ofertas", rotulo: "Ofertas" }];

function IconeBusca() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" strokeLinecap="round" />
    </svg>
  );
}

export function Cabecalho() {
  return (
    <header className="sticky top-0 z-30 bg-obsidian text-gelo">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4 sm:h-16 sm:px-6">
        {/* Menu do celular: sem JavaScript, abre e fecha com <details>. */}
        <details className="group relative md:hidden">
          <summary
            className="-ml-2 flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-card [&::-webkit-details-marker]:hidden"
            aria-label="Abrir menu"
          >
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path className="group-open:hidden" d="M4 7h16M4 12h16M4 17h16" />
              <path className="hidden group-open:block" d="M6 6l12 12M18 6 6 18" />
            </svg>
          </summary>
          <nav className="absolute left-0 top-12 w-64 rounded-card bg-grafite p-2 shadow-xl" aria-label="Categorias">
            <Link href="/tenis" className="block rounded-card px-4 py-3 font-semibold hover:bg-obsidian">
              Todos os tênis
            </Link>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="block rounded-card px-4 py-3 hover:bg-obsidian">
                {l.rotulo}
              </Link>
            ))}
          </nav>
        </details>

        <Link href="/" aria-label="ORBITA, página inicial" className="text-2xl sm:text-3xl">
          <Logo />
        </Link>

        <nav className="ml-6 hidden items-center gap-1 md:flex" aria-label="Categorias">
          <Link href="/tenis" className="rounded-card px-3 py-2 text-sm font-semibold hover:bg-grafite">
            Todos
          </Link>
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-card px-3 py-2 text-sm font-semibold hover:bg-grafite">
              {l.rotulo}
            </Link>
          ))}
        </nav>

        <Link
          href="/tenis#busca"
          className="ml-auto flex h-11 w-11 items-center justify-center rounded-card hover:bg-grafite"
          aria-label="Buscar tênis"
        >
          <IconeBusca />
        </Link>
        <a
          href={linkWhatsApp("Olá, ORBITA! Vim pelo catálogo e quero ajuda para escolher um tênis.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Fale conosco pelo WhatsApp"
          className="flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-lime px-3 text-sm font-bold text-obsidian hover:brightness-95 lg:px-4"
        >
          <IconeWhatsApp tamanho={20} />
          <span className="hidden lg:inline">Fale conosco</span>
        </a>
      </div>
    </header>
  );
}
