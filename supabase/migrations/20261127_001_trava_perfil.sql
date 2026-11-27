-- =============================================================================
-- Migração 001 — 27/11/2026 — Trava organização e papel no perfil do usuário
-- =============================================================================
--
-- Problema: a regra "editar próprio perfil" deixava o usuário mudar qualquer
-- coluna do próprio perfil, inclusive a organização e o papel. Um vendedor
-- poderia se promover a gestor, ou se mudar para outra organização se soubesse
-- o código dela. Ver docs/ARQUITETURA.md, "Pontos de atenção".
--
-- O que muda:
--   1. O usuário só pode editar o nome e o idioma do próprio perfil.
--   2. A regra de edição passa a conferir também o resultado da edição.
--   3. Saem duas regras de cadastro que o app não usa. Quem cria a organização
--      e o perfil no cadastro é o gatilho on_auth_user_created (função
--      handle_new_user), que roda com permissão própria e não depende delas.
--
-- Como aplicar: Supabase > SQL Editor > colar este arquivo inteiro > Run.
-- É seguro rodar de novo: o resultado é o mesmo.
-- =============================================================================

begin;

-- 1. Edição do perfil só no nome e no idioma
revoke update on public.profiles from anon, authenticated;
grant update (full_name, language) on public.profiles to authenticated;

-- 2. A regra de edição confere quem edita e o resultado
drop policy if exists "editar próprio perfil" on public.profiles;
create policy "editar próprio perfil" on public.profiles
  for update to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

-- 3. Regras de cadastro que o app não usa
drop policy if exists "criar organização no cadastro" on public.organizations;
drop policy if exists "criar próprio perfil" on public.profiles;

commit;

-- -----------------------------------------------------------------------------
-- Conferência (rode depois, separadamente). O resultado esperado é:
--   organizacao_editavel = false, papel_editavel = false, nome_editavel = true
-- -----------------------------------------------------------------------------
-- select
--   has_column_privilege('authenticated', 'public.profiles', 'organization_id', 'UPDATE') as organizacao_editavel,
--   has_column_privilege('authenticated', 'public.profiles', 'role', 'UPDATE')            as papel_editavel,
--   has_column_privilege('authenticated', 'public.profiles', 'full_name', 'UPDATE')       as nome_editavel;
