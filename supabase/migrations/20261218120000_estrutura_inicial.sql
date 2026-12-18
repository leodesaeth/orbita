-- ORBITA — entrega 1.2: estrutura inicial do banco e segurança.
-- 3 tabelas (products, store_settings, admins), regras RLS e bucket de mídia.
-- Regra geral: qualquer pessoa lê o que está ativo; só contas da tabela admins escrevem.

-- ---------------------------------------------------------------------------
-- Função de verificação de administrador
-- Fica num schema "private", que não é exposto pela API do Supabase.
-- ---------------------------------------------------------------------------
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon, authenticated;

-- ---------------------------------------------------------------------------
-- admins: lista das contas que podem editar o catálogo
-- ---------------------------------------------------------------------------
create table public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
comment on table public.admins is 'Contas com permissão de editar o catálogo. Alterada só pelo painel do Supabase.';

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins a where a.user_id = (select auth.uid())
  );
$$;
revoke all on function private.is_admin() from public;
grant execute on function private.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------------------
-- products: cada linha é um tênis em uma cor
-- ---------------------------------------------------------------------------
create table public.products (
  id               uuid primary key default gen_random_uuid(),
  slug             text not null unique
                     check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 120),
  brand            text not null check (char_length(btrim(brand)) between 1 and 60),
  model            text not null check (char_length(btrim(model)) between 1 and 80),
  color            text not null check (char_length(btrim(color)) between 1 and 60),
  model_key        text not null check (model_key ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  audience         text not null check (audience in ('masculino', 'feminino', 'infantil', 'unissex')),
  price_cents      integer not null check (price_cents > 0),
  sale_price_cents integer check (sale_price_cents > 0 and sale_price_cents < price_cents),
  sizes            numeric(3,1)[] not null default '{}'
                     check (cardinality(sizes) <= 40),
  media            jsonb not null default '[]'::jsonb check (jsonb_typeof(media) = 'array'),
  og_image         text,
  description      text check (char_length(description) <= 600),
  is_active        boolean not null default true,
  is_featured      boolean not null default false,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
comment on table public.products is 'Catálogo: cada linha é um modelo em uma cor. Preços em centavos.';

create index products_active_created_idx on public.products (is_active, created_at desc);
create index products_model_key_idx on public.products (model_key);

create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger products_set_updated_at
  before update on public.products
  for each row execute function private.set_updated_at();

-- ---------------------------------------------------------------------------
-- store_settings: uma única linha com os dados da loja
-- ---------------------------------------------------------------------------
create table public.store_settings (
  id          smallint primary key default 1 check (id = 1),
  whatsapp    text check (whatsapp ~ '^55[0-9]{10,11}$'),  -- 55 + DDD + número, só dígitos
  address     text check (char_length(address) <= 200),
  hours       text check (char_length(hours) <= 200),
  instagram   text check (instagram ~ '^[A-Za-z0-9._]{1,30}$'),
  hero_image  text,
  updated_at  timestamptz not null default now()
);
comment on table public.store_settings is 'Dados da loja (linha única): WhatsApp, endereço, horário, Instagram, capa.';

create trigger store_settings_set_updated_at
  before update on public.store_settings
  for each row execute function private.set_updated_at();

insert into public.store_settings (id) values (1);

-- ---------------------------------------------------------------------------
-- Permissões de tabela: tira os acessos padrão e concede só o necessário
-- ---------------------------------------------------------------------------
revoke all on table public.products, public.store_settings, public.admins from anon, authenticated;

grant select on table public.products to anon, authenticated;
grant insert, update, delete on table public.products to authenticated;

grant select on table public.store_settings to anon, authenticated;
grant update on table public.store_settings to authenticated;

grant select on table public.admins to authenticated;

-- ---------------------------------------------------------------------------
-- RLS (Row Level Security)
-- ---------------------------------------------------------------------------
alter table public.products       enable row level security;
alter table public.store_settings enable row level security;
alter table public.admins         enable row level security;

-- products
create policy "Público lê produtos ativos; admin lê todos"
  on public.products for select
  to anon, authenticated
  using (is_active or (select private.is_admin()));

create policy "Admin cadastra produtos"
  on public.products for insert
  to authenticated
  with check ((select private.is_admin()));

create policy "Admin edita produtos"
  on public.products for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

create policy "Admin exclui produtos"
  on public.products for delete
  to authenticated
  using ((select private.is_admin()));

-- store_settings
create policy "Público lê dados da loja"
  on public.store_settings for select
  to anon, authenticated
  using (true);

create policy "Admin edita dados da loja"
  on public.store_settings for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

-- admins: cada conta vê só a própria linha; ninguém escreve pela API
create policy "Conta vê a própria linha de admin"
  on public.admins for select
  to authenticated
  using (user_id = (select auth.uid()));

-- ---------------------------------------------------------------------------
-- Storage: bucket público de mídia (fotos e vídeos)
-- Leitura por URL pública; envio, troca e exclusão só para admin.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('midia', 'midia', true, 26214400,  -- 25 MB
        array['image/jpeg', 'image/webp', 'video/mp4', 'video/quicktime'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create policy "Admin lista arquivos de mídia"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'midia' and (select private.is_admin()));

create policy "Admin envia arquivos de mídia"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'midia' and (select private.is_admin()));

create policy "Admin substitui arquivos de mídia"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'midia' and (select private.is_admin()))
  with check (bucket_id = 'midia' and (select private.is_admin()));

create policy "Admin exclui arquivos de mídia"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'midia' and (select private.is_admin()));
