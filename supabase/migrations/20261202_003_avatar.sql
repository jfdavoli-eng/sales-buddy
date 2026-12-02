-- =============================================================================
-- Migração 003 — 02/12/2026 — Avatar: rótulo fixo e campos profissionais
-- =============================================================================
--
-- Adequação à LGPD (decisões de 19/11 e 02/12/2026). Cada pessoa do deal passa
-- a ter duas partes na mesma linha da tabela personas:
--   - Contato (como em um CRM): nome, cargo, e-mail, LinkedIn. Nunca vai à IA.
--   - Avatar (o que a IA vê): rótulo fixo, cargo, papel na decisão, posição em
--     relação ao projeto, prioridades do cargo, objeções já levantadas e notas.
--
-- O que muda:
--   1. Coluna rotulo ("Pessoa A", "Pessoa B"...): nunca muda e é única dentro
--      da oportunidade. O app troca os nomes pelos rótulos antes de enviar
--      textos à IA e troca de volta na tela.
--   2. Rótulos para as pessoas que já existem, na ordem em que foram criadas.
--   3. Gatilho que dá o próximo rótulo livre a cada pessoa nova.
--   4. Campos novos do avatar: decision_role, role_priorities, raised_objections.
--   5. O nome deixa de ser obrigatório: dá para ter um avatar sem contato.
--
-- A posição em relação ao projeto reaproveita influence_profile
-- (promotor = apoia, neutro = neutro, detrator = resiste). Só a tela muda.
--
-- Como aplicar: Supabase > SQL Editor > colar este arquivo inteiro > Run.
-- É seguro rodar de novo: o resultado é o mesmo.
-- =============================================================================

begin;

-- 4 e 5. Campos novos e nome opcional
alter table public.personas
  add column if not exists rotulo text,
  add column if not exists decision_role text,
  add column if not exists role_priorities text,
  add column if not exists raised_objections text,
  alter column full_name drop not null;

alter table public.personas drop constraint if exists personas_decision_role_check;
alter table public.personas add constraint personas_decision_role_check
  check (decision_role is null or decision_role in
    ('decisor_financeiro', 'decisor_tecnico', 'usuario_operacao', 'compras', 'patrocinador', 'outro'));

-- 2. Rótulos para quem já existe
update public.personas p
set rotulo = 'Pessoa ' || case when x.n <= 26 then chr(64 + x.n::int) else x.n::text end
from (
  select id, row_number() over (partition by opportunity_id order by created_at, id) as n
  from public.personas
) x
where p.id = x.id
  and p.rotulo is null;

alter table public.personas alter column rotulo set not null;

alter table public.personas drop constraint if exists personas_rotulo_unico;
alter table public.personas add constraint personas_rotulo_unico unique (opportunity_id, rotulo);

-- 3. Próximo rótulo livre para cada pessoa nova
create or replace function public.atribuir_rotulo_persona()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  n int;
begin
  if new.rotulo is null or new.rotulo = '' then
    select count(*) + 1 into n from public.personas where opportunity_id = new.opportunity_id;
    loop
      new.rotulo := 'Pessoa ' || case when n <= 26 then chr(64 + n) else n::text end;
      exit when not exists (
        select 1 from public.personas
        where opportunity_id = new.opportunity_id and rotulo = new.rotulo
      );
      n := n + 1;
    end loop;
  end if;
  return new;
end;
$$;

drop trigger if exists personas_rotulo on public.personas;
create trigger personas_rotulo
  before insert on public.personas
  for each row execute function public.atribuir_rotulo_persona();

commit;

-- -----------------------------------------------------------------------------
-- Conferência (rode depois, separadamente). Esperado: nenhuma linha com
-- rotulo vazio, e os rótulos em sequência dentro de cada oportunidade.
-- -----------------------------------------------------------------------------
-- select opportunity_id, rotulo, job_title, created_at
-- from public.personas
-- order by opportunity_id, created_at;
