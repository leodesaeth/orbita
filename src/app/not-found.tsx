import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <p className="rotulo text-cinza">Erro 404</p>
      <h1 className="titulo-marca mt-3 text-4xl">Página não encontrada</h1>
      <p className="mt-4 text-cinza">Esse modelo pode ter saído do catálogo. Veja os tênis disponíveis.</p>
      <Link href="/tenis" className="mt-8 inline-flex h-12 items-center rounded-card bg-obsidian px-6 font-bold text-gelo">
        Ver catálogo
      </Link>
    </div>
  );
}
