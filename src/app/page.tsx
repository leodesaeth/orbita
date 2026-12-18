import { Logo } from "@/components/Logo";

// Entrega 1.1 — página provisória para validar marca, cores e tipografia
// no celular. Será substituída pela Home real na etapa 2.

const paleta = [
  { nome: "Preto Obsidian", hex: "#101216", papel: "Marca, títulos, preço", classe: "bg-obsidian text-gelo" },
  { nome: "Grafite", hex: "#292D33", papel: "Superfícies escuras", classe: "bg-grafite text-gelo" },
  { nome: "Orbit Lime", hex: "#C5F04A", papel: "Somente ação", classe: "bg-lime text-obsidian" },
  { nome: "Branco gelo", hex: "#F5F5F0", papel: "Fundo do catálogo", classe: "bg-gelo text-obsidian ring-1 ring-inset ring-nevoa" },
];

export default function Home() {
  return (
    <>
      <header className="bg-obsidian">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
          <Logo className="text-2xl sm:text-3xl" />
          <span className="rotulo text-gelo/60">Em breve</span>
        </div>
      </header>

      <main className="flex-1">
        <section className="bg-obsidian text-gelo">
          <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-24 sm:pt-16">
            <p className="rotulo text-lime">Tênis multimarcas</p>
            <h1 className="titulo-marca mt-4 text-[10.5vw] sm:text-7xl lg:text-8xl">
              Seu estilo
              <br />
              em movimento.
            </h1>
            <p className="mt-6 max-w-md text-base text-gelo/75 sm:text-lg">
              Masculino, feminino e infantil. Escolha o seu modelo e fale direto
              com a loja pelo WhatsApp.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <p className="rotulo text-cinza">Prévia da identidade · provisória</p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            O catálogo está sendo montado.
          </h2>
          <p className="mt-2 max-w-prose text-cinza">
            Esta página existe para conferir marca, cores e fonte no seu
            celular. Ela será substituída pela vitrine na próxima etapa.
          </p>

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {paleta.map((cor) => (
              <li key={cor.hex} className={`rounded-card p-4 ${cor.classe}`}>
                <span className="block text-sm font-semibold">{cor.nome}</span>
                <span className="mt-6 block font-mono text-xs opacity-80">{cor.hex}</span>
                <span className="block text-xs opacity-80">{cor.papel}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-card bg-white p-5 ring-1 ring-inset ring-nevoa">
              <p className="rotulo text-cinza">Tipografia · Archivo</p>
              <p className="titulo-marca mt-3 text-4xl">Air Max 90</p>
              <p className="rotulo mt-4 text-cinza">Nike</p>
              <p className="mt-1 font-medium">Air Max 90 · Branco/Preto</p>
              <p className="mt-2 text-lg font-bold">
                R$ 599,90{" "}
                <span className="text-sm font-normal text-cinza line-through">R$ 699,90</span>
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-card bg-white p-5 ring-1 ring-inset ring-nevoa">
              <div>
                <p className="rotulo text-cinza">Botão de ação</p>
                <p className="mt-3 text-cinza">
                  O Lime aparece só aqui: no botão que leva ao WhatsApp.
                </p>
              </div>
              <span
                aria-disabled="true"
                className="mt-6 flex h-12 w-full items-center justify-center rounded-card bg-lime font-semibold text-obsidian"
              >
                Exemplo: Chamar no WhatsApp
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-obsidian text-gelo/60">
        <div className="pb-seguro mx-auto flex max-w-6xl items-center justify-between px-4 pt-6 text-sm sm:px-6">
          <Logo className="text-lg" />
          <span>Seu estilo em movimento.</span>
        </div>
      </footer>
    </>
  );
}
