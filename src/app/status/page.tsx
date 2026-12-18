import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { supabasePublico } from "@/lib/supabase";

// Página técnica: confirma que o site consegue ler o banco com a chave pública.
// A consulta roda a cada acesso (connection()), nunca fica em cache.

export const metadata: Metadata = { title: "Status" };

type Checagem = { nome: string; ok: boolean; detalhe: string };

async function checar(): Promise<Checagem[]> {
  let db;
  try {
    db = supabasePublico();
  } catch (e) {
    return [{ nome: "Configuração", ok: false, detalhe: (e as Error).message }];
  }

  const loja = await db.from("store_settings").select("id").limit(1);
  const produtos = await db.from("products").select("id", { count: "exact", head: true });
  const admins = await db.from("admins").select("user_id").limit(1);

  return [
    {
      nome: "Conexão com o banco",
      ok: !loja.error && (loja.data?.length ?? 0) === 1,
      detalhe: loja.error ? loja.error.message : "Dados da loja lidos com a chave pública.",
    },
    {
      nome: "Catálogo",
      ok: !produtos.error,
      detalhe: produtos.error
        ? produtos.error.message
        : `${produtos.count ?? 0} produto(s) ativo(s) visível(is) ao público.`,
    },
    {
      nome: "Lista de admins protegida",
      // Só conta como ok um bloqueio de permissão (42501) ou nenhuma linha visível.
      // Falha de rede ou outro erro não pode parecer "protegido".
      ok: admins.error ? admins.error.code === "42501" : (admins.data?.length ?? 0) === 0,
      detalhe: admins.error
        ? admins.error.code === "42501"
          ? "Acesso negado ao visitante, como esperado."
          : admins.error.message
        : "Nenhuma linha visível ao visitante, como esperado.",
    },
  ];
}

export default function Status() {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-10">
      <p className="rotulo text-cinza">ORBITA · status técnico</p>
      <Suspense fallback={<p className="mt-2 text-cinza">Consultando o banco…</p>}>
        <Resultado />
      </Suspense>
    </main>
  );
}

async function Resultado() {
  await connection();
  const checagens = await checar();
  const tudoOk = checagens.every((c) => c.ok);

  return (
    <>
      <h1 className="mt-2 text-2xl font-bold">
        {tudoOk ? "Tudo certo com o banco." : "Há um problema na conexão."}
      </h1>
      <ul className="mt-6 space-y-3">
        {checagens.map((c) => (
          <li key={c.nome} className="rounded-card bg-white p-4 ring-1 ring-inset ring-nevoa">
            <p className="font-semibold">
              <span aria-hidden="true">{c.ok ? "✓ " : "✗ "}</span>
              {c.nome}
              <span className="sr-only">{c.ok ? ": ok" : ": falhou"}</span>
            </p>
            <p className="mt-1 text-sm text-cinza">{c.detalhe}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
