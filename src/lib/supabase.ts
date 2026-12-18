import { createClient } from "@supabase/supabase-js";

// Cliente público do Supabase: usa só a chave publicável.
// O que ele pode ler ou gravar é decidido pelas regras RLS no banco.
// A chave secreta não é usada em nenhum lugar deste projeto.

export function supabasePublico() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const chave = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !chave) {
    throw new Error(
      "Faltam NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY no .env.local (veja .env.example).",
    );
  }
  return createClient(url, chave, { auth: { persistSession: false } });
}
