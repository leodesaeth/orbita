-- ORBITA — teste de segurança (RLS). Não altera nada: tudo roda dentro de uma
-- transação desfeita no fim. Cada linha do resultado deve mostrar ok = true.
--
-- Simula três pessoas:
--   visitante  = sem login (papel anon)
--   logado     = conta logada que NÃO está em admins
--   admin      = conta logada que está em admins

begin;

create temp table resultado (ordem int, pessoa text, teste text, ok boolean) on commit drop;
grant insert on resultado to anon, authenticated;

-- Dados de teste (apagados no rollback)
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'admin-teste@orbita.invalid'),
  ('00000000-0000-0000-0000-00000000000b', 'logado-teste@orbita.invalid');
insert into public.admins (user_id) values ('00000000-0000-0000-0000-00000000000a');
insert into public.products (slug, brand, model, color, model_key, audience, price_cents, is_active)
values ('teste-ativo', 'Teste', 'Ativo', 'Preto', 'teste-ativo', 'unissex', 10000, true),
       ('teste-inativo', 'Teste', 'Inativo', 'Preto', 'teste-inativo', 'unissex', 10000, false);

-- ---------------------------------------------------------------- visitante
set local role anon;
select set_config('request.jwt.claims', '', true);

do $$
declare n int; ok boolean;
begin
  select count(*) into n from public.products where slug = 'teste-ativo';
  insert into resultado values (1, 'visitante', 'Vê produto ativo', n = 1);

  select count(*) into n from public.products where slug = 'teste-inativo';
  insert into resultado values (2, 'visitante', 'Não vê produto inativo', n = 0);

  begin
    insert into public.products (slug, brand, model, color, model_key, audience, price_cents)
    values ('invasao', 'X', 'X', 'X', 'x', 'unissex', 1);
    ok := false;
  exception when others then ok := true;
  end;
  insert into resultado values (3, 'visitante', 'Não cadastra produto', ok);

  begin
    update public.products set price_cents = 1 where slug = 'teste-ativo';
    get diagnostics n = row_count; ok := (n = 0);
  exception when others then ok := true;
  end;
  insert into resultado values (4, 'visitante', 'Não altera preço', ok);

  select count(*) into n from public.store_settings;
  insert into resultado values (5, 'visitante', 'Lê dados da loja', n = 1);

  begin
    update public.store_settings set whatsapp = '5511999999999';
    get diagnostics n = row_count; ok := (n = 0);
  exception when others then ok := true;
  end;
  insert into resultado values (6, 'visitante', 'Não altera WhatsApp da loja', ok);

  begin
    select count(*) into n from public.admins; ok := (n = 0);
  exception when others then ok := true;
  end;
  insert into resultado values (7, 'visitante', 'Não vê lista de admins', ok);

  begin
    insert into storage.objects (bucket_id, name) values ('midia', 'invasao.jpg');
    ok := false;
  exception when others then ok := true;
  end;
  insert into resultado values (8, 'visitante', 'Não envia arquivo', ok);
end $$;

-- ---------------------------------------------------------------- logado sem ser admin
reset role;
set local role authenticated;
select set_config('request.jwt.claims',
  '{"sub":"00000000-0000-0000-0000-00000000000b","role":"authenticated"}', true);

do $$
declare n int; ok boolean;
begin
  select count(*) into n from public.products where slug = 'teste-inativo';
  insert into resultado values (9, 'logado', 'Não vê produto inativo', n = 0);

  begin
    insert into public.products (slug, brand, model, color, model_key, audience, price_cents)
    values ('invasao', 'X', 'X', 'X', 'x', 'unissex', 1);
    ok := false;
  exception when others then ok := true;
  end;
  insert into resultado values (10, 'logado', 'Não cadastra produto', ok);

  begin
    update public.products set price_cents = 1 where slug = 'teste-ativo';
    get diagnostics n = row_count; ok := (n = 0);
  exception when others then ok := true;
  end;
  insert into resultado values (11, 'logado', 'Não altera preço', ok);

  begin
    delete from public.products where slug = 'teste-ativo';
    get diagnostics n = row_count; ok := (n = 0);
  exception when others then ok := true;
  end;
  insert into resultado values (12, 'logado', 'Não exclui produto', ok);

  begin
    update public.store_settings set whatsapp = '5511999999999';
    get diagnostics n = row_count; ok := (n = 0);
  exception when others then ok := true;
  end;
  insert into resultado values (13, 'logado', 'Não altera WhatsApp da loja', ok);

  begin
    insert into public.admins (user_id) values ('00000000-0000-0000-0000-00000000000b');
    ok := false;
  exception when others then ok := true;
  end;
  insert into resultado values (14, 'logado', 'Não se torna admin sozinho', ok);

  begin
    insert into storage.objects (bucket_id, name) values ('midia', 'invasao.jpg');
    ok := false;
  exception when others then ok := true;
  end;
  insert into resultado values (15, 'logado', 'Não envia arquivo', ok);
end $$;

-- ---------------------------------------------------------------- admin
reset role;
set local role authenticated;
select set_config('request.jwt.claims',
  '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated"}', true);

do $$
declare n int; ok boolean;
begin
  select count(*) into n from public.products where slug = 'teste-inativo';
  insert into resultado values (16, 'admin', 'Vê produto inativo', n = 1);

  begin
    insert into public.products (slug, brand, model, color, model_key, audience, price_cents)
    values ('teste-admin', 'Teste', 'Admin', 'Preto', 'teste-admin', 'unissex', 20000);
    ok := true;
  exception when others then ok := false;
  end;
  insert into resultado values (17, 'admin', 'Cadastra produto', ok);

  update public.products set price_cents = 15000 where slug = 'teste-ativo';
  get diagnostics n = row_count;
  insert into resultado values (18, 'admin', 'Altera preço', n = 1);

  update public.store_settings set whatsapp = '5511999999999';
  get diagnostics n = row_count;
  insert into resultado values (19, 'admin', 'Altera WhatsApp da loja', n = 1);

  begin
    insert into storage.objects (bucket_id, name) values ('midia', 'teste-admin.jpg');
    ok := true;
  exception when others then ok := false;
  end;
  insert into resultado values (20, 'admin', 'Envia arquivo', ok);
end $$;

reset role;
select ordem, pessoa, teste, ok from resultado order by ordem;

rollback;
