import Link from "next/link";
import { Logo } from "@/components/Logo";
import { PUBLICOS } from "@/lib/catalogo";
import { LOJA } from "@/lib/loja";

export function Rodape() {
  return (
    <footer className="mt-16 bg-obsidian text-gelo/70">
      <div className="pb-seguro mx-auto grid max-w-6xl gap-8 px-4 pt-10 sm:grid-cols-3 sm:px-6">
        <div>
          <Logo className="text-2xl" />
          <p className="mt-3 text-sm">{LOJA.slogan}</p>
        </div>
        <nav aria-label="Rodapé" className="grid gap-2 text-sm">
          <Link href="/tenis" className="hover:text-gelo">Todos os tênis</Link>
          {PUBLICOS.map((p) => (
            <Link key={p.rota} href={p.rota} className="hover:text-gelo">{p.rotulo}</Link>
          ))}
          <Link href="/ofertas" className="hover:text-gelo">Ofertas</Link>
        </nav>
        <div className="text-sm">
          <p className="font-semibold text-gelo">Atendimento</p>
          <p className="mt-2">Escolha seu modelo e fale com a loja pelo WhatsApp para confirmar numeração e disponibilidade.</p>
        </div>
      </div>
      <p className="mx-auto max-w-6xl px-4 pb-6 pt-8 text-xs text-gelo/40 sm:px-6">
        © ORBITA. Preços e numerações sujeitos a confirmação pelo WhatsApp.
      </p>
    </footer>
  );
}
