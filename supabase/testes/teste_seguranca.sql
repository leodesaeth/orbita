-- ORBITA — teste de segurança (RLS). Cole no SQL Editor do Supabase e clique em Run.
-- Resultado esperado: 20 linhas, todas com ok = true.
-- Não deixa nada gravado: as gravações do admin são desfeitas na hora,
-- e os dados de teste são apagados no fim.
--
-- Simula três pessoas:
--   visitante = sem login (papel anon)
--   logado    = conta logada que NÃO está em admins
--   admin     = conta logada que está em admins

reset role;
create temp table if not exists resultado (ordem int, pessoa text, teste text, ok boolean);
truncate resultado;
grant insert on resultado to anon, authenticated;

-- Limpa restos de uma execução anterior interrompida
delete from public.products where slug in ('teste-ativo', 'teste-inativo');
delete from auth.users where id in ('00000000-0000-0000-0000-00000000000a',
                                    '00000000-0000-0000-0000-00000000000b');

-- Dados de teste
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'admin-teste@orbita.invalid'),
  ('00000000-0000-0000-0000-00000000000b', 'logado-teste@orbita.invalid');
insert into public.admins (user_id) values ('00000000-0000-0000-0000-00000000000a');
insert into public.products (slug, brand, model, color, model_key, audience, price_cents, is_active)
values ('teste-ativo', 'Teste', 'Ativo', 'Preto', 'teste-ativo', 'unissex', 10000, true),
       ('teste-inativo', 'Teste', 'Inativo', 'Preto', 'teste-inativo', 'unissex', 10000, false);

-- ------------------------------------------------------------------ visitante
select set_config('request.jwt.claims', '', false);
set role anon;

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

-- ------------------------------------------------------------------ logado sem ser admin
reset role;
select set_config('request.jwt.claims',
  '{"sub":"00000000-0000-0000-0000-00000000000b","role":"authenticated"}', false);
set role authenticated;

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

-- ------------------------------------------------------------------ admin
-- Cada gravação do admin é desfeita logo em seguida (raise 'desfazer'):
-- o teste confirma que ela foi aceita sem deixar nada no banco.
reset role;
select set_config('request.jwt.claims',
  '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated"}', false);
set role authenticated;

do $$
declare n int; ok boolean;
begin
  select count(*) into n from public.products where slug = 'teste-inativo';
  insert into resultado values (16, 'admin', 'Vê produto inativo', n = 1);

  begin
    insert into public.products (slug, brand, model, color, model_key, audience, price_cents)
    values ('teste-admin', 'Teste', 'Admin', 'Preto', 'teste-admin', 'unissex', 20000);
    raise exception 'desfazer';
  exception when others then ok := (sqlerrm = 'desfazer');
  end;
  insert into resultado values (17, 'admin', 'Cadastra produto', ok);

  begin
    update public.products set price_cents = 15000 where slug = 'teste-ativo';
    get diagnostics n = row_count;
    if n = 1 then raise exception 'desfazer'; end if;
    ok := false;
  exception when others then ok := (sqlerrm = 'desfazer');
  end;
  insert into resultado values (18, 'admin', 'Altera preço', ok);

  begin
    update public.store_settings set whatsapp = '5511999999999';
    get diagnostics n = row_count;
    if n = 1 then raise exception 'desfazer'; end if;
    ok := false;
  exception when others then ok := (sqlerrm = 'desfazer');
  end;
  insert into resultado values (19, 'admin', 'Altera WhatsApp da loja', ok);

  begin
    insert into storage.objects (bucket_id, name) values ('midia', 'teste-admin.jpg');
    raise exception 'desfazer';
  exception when others then ok := (sqlerrm = 'desfazer');
  end;
  insert into resultado values (20, 'admin', 'Envia arquivo', ok);
end $$;

-- ------------------------------------------------------------------ limpeza
reset role;
select set_config('request.jwt.claims', '', false);
delete from public.products where slug in ('teste-ativo', 'teste-inativo');
delete from auth.users where id in ('00000000-0000-0000-0000-00000000000a',
                                    '00000000-0000-0000-0000-00000000000b');

select ordem, pessoa, teste, ok from resultado order by ordem;
