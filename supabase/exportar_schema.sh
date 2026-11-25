#!/bin/sh
# Exporta a ESTRUTURA do banco (sem nenhum dado de usuário) para supabase/schema_v1.sql.
# Uso, na raiz do projeto:  sh supabase/exportar_schema.sh
# A URI com a senha é digitada só aqui, no seu terminal, e não fica salva em lugar nenhum.

set -e
# Usa o Postgres.app; se não existir, tenta o libpq do Homebrew.
PGBIN="/Applications/Postgres.app/Contents/Versions/latest/bin"
if [ ! -x "$PGBIN/pg_dump" ]; then
  PGBIN="$(brew --prefix libpq 2>/dev/null)/bin"
fi
if [ ! -x "$PGBIN/pg_dump" ]; then
  echo "Não encontrei o pg_dump. Instale o Postgres.app (postgresapp.com) e rode de novo."
  exit 1
fi
OUT="supabase/schema_v1.sql"

printf "Cole a URI do Session pooler (já com a senha) e tecle Enter: "
stty -echo; read -r DB_URL; stty echo; echo

# 1. Tabelas, colunas, restrições, funções, gatilhos e regras de acesso (RLS) do schema public
"$PGBIN/pg_dump" "$DB_URL" --schema-only --schema=public --no-owner --no-privileges -f "$OUT"

# 2. O que o projeto criou fora do schema public
{
  echo ""
  echo "-- ============================================================"
  echo "-- Gatilhos criados pelo projeto na tabela auth.users"
  echo "-- ============================================================"
  "$PGBIN/psql" "$DB_URL" -At -c "select pg_get_triggerdef(t.oid) || ';' from pg_trigger t join pg_class c on c.oid = t.tgrelid join pg_namespace n on n.oid = c.relnamespace where n.nspname = 'auth' and c.relname = 'users' and not t.tgisinternal"
  echo ""
  echo "-- ============================================================"
  echo "-- Regras de acesso do armazenamento de arquivos (storage)"
  echo "-- ============================================================"
  "$PGBIN/psql" "$DB_URL" -At -c "select format('CREATE POLICY %I ON %I.%I AS %s FOR %s TO %s%s%s;', policyname, schemaname, tablename, permissive, cmd, array_to_string(roles, ', '), case when qual is not null then ' USING (' || qual || ')' else '' end, case when with_check is not null then ' WITH CHECK (' || with_check || ')' else '' end) from pg_policies where schemaname = 'storage'"
} >> "$OUT"

echo "Pronto. Linhas em $OUT:"
wc -l "$OUT"
