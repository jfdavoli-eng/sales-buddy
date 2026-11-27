-- =============================================================================
-- Migração 002 — 27/11/2026 — Banco exige o código de quem ativou o MFA
-- =============================================================================
--
-- O MFA é opcional (decisão de 27/11/2026). Para quem ativou, esta migração
-- faz o BANCO recusar dados enquanto o código do aplicativo não for digitado.
-- Sem isso, a proteção ficaria só na tela, e uma senha vazada daria acesso
-- aos dados por fora do app.
--
-- Como funciona:
--   - A função mfa_ok() responde "sim" quando o usuário não ativou o MFA, ou
--     quando ativou e já digitou o código nesta sessão (nível aal2).
--   - Uma regra RESTRITIVA em cada tabela e nos arquivos exige mfa_ok().
--     Regra restritiva soma-se às regras existentes: o acesso continua
--     limitado à própria organização, e agora também ao código digitado.
--
-- Efeito para quem não ativou o MFA: nenhum.
--
-- Como aplicar: Supabase > SQL Editor > colar este arquivo inteiro > Run.
-- É seguro rodar de novo: o resultado é o mesmo.
-- =============================================================================

begin;

-- 1. A função que decide
create or replace function public.mfa_ok()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(auth.jwt() ->> 'aal', 'aal1') = 'aal2'
      or not exists (
        select 1
        from auth.mfa_factors f
        where f.user_id = auth.uid()
          and f.status = 'verified'
      );
$$;

-- 2. Uma regra restritiva em cada tabela do app
drop policy if exists "exige verificação em duas etapas" on public.organizations;
create policy "exige verificação em duas etapas" on public.organizations
  as restrictive for all to authenticated
  using ((select public.mfa_ok())) with check ((select public.mfa_ok()));

drop policy if exists "exige verificação em duas etapas" on public.profiles;
create policy "exige verificação em duas etapas" on public.profiles
  as restrictive for all to authenticated
  using ((select public.mfa_ok())) with check ((select public.mfa_ok()));

drop policy if exists "exige verificação em duas etapas" on public.opportunities;
create policy "exige verificação em duas etapas" on public.opportunities
  as restrictive for all to authenticated
  using ((select public.mfa_ok())) with check ((select public.mfa_ok()));

drop policy if exists "exige verificação em duas etapas" on public.personas;
create policy "exige verificação em duas etapas" on public.personas
  as restrictive for all to authenticated
  using ((select public.mfa_ok())) with check ((select public.mfa_ok()));

drop policy if exists "exige verificação em duas etapas" on public.documents;
create policy "exige verificação em duas etapas" on public.documents
  as restrictive for all to authenticated
  using ((select public.mfa_ok())) with check ((select public.mfa_ok()));

drop policy if exists "exige verificação em duas etapas" on public.events;
create policy "exige verificação em duas etapas" on public.events
  as restrictive for all to authenticated
  using ((select public.mfa_ok())) with check ((select public.mfa_ok()));

drop policy if exists "exige verificação em duas etapas" on public.event_personas;
create policy "exige verificação em duas etapas" on public.event_personas
  as restrictive for all to authenticated
  using ((select public.mfa_ok())) with check ((select public.mfa_ok()));

drop policy if exists "exige verificação em duas etapas" on public.ai_outputs;
create policy "exige verificação em duas etapas" on public.ai_outputs
  as restrictive for all to authenticated
  using ((select public.mfa_ok())) with check ((select public.mfa_ok()));

-- 3. A mesma regra nos arquivos (armazenamento "documents")
drop policy if exists "documents exige verificação em duas etapas" on storage.objects;
create policy "documents exige verificação em duas etapas" on storage.objects
  as restrictive for all to authenticated
  using (bucket_id <> 'documents' or (select public.mfa_ok()))
  with check (bucket_id <> 'documents' or (select public.mfa_ok()));

commit;

-- -----------------------------------------------------------------------------
-- Conferência (rode depois, separadamente). Esperado: 9 linhas.
-- -----------------------------------------------------------------------------
-- select schemaname, tablename
-- from pg_policies
-- where policyname like '%exige verificação em duas etapas%'
-- order by 1, 2;

-- -----------------------------------------------------------------------------
-- Desfazer (só em emergência, se o app parar de mostrar dados):
-- -----------------------------------------------------------------------------
-- drop policy if exists "exige verificação em duas etapas" on public.organizations;
-- drop policy if exists "exige verificação em duas etapas" on public.profiles;
-- drop policy if exists "exige verificação em duas etapas" on public.opportunities;
-- drop policy if exists "exige verificação em duas etapas" on public.personas;
-- drop policy if exists "exige verificação em duas etapas" on public.documents;
-- drop policy if exists "exige verificação em duas etapas" on public.events;
-- drop policy if exists "exige verificação em duas etapas" on public.event_personas;
-- drop policy if exists "exige verificação em duas etapas" on public.ai_outputs;
-- drop policy if exists "documents exige verificação em duas etapas" on storage.objects;
