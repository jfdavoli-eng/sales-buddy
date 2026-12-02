@AGENTS.md

# Sales Buddy — instruções para o Claude

Leia isto antes de mexer no código. Vale para qualquer sessão nova.

## O projeto

Sales Buddy é o "segundo cérebro do vendedor B2B": o vendedor registra oportunidades, pessoas e a linha do tempo do deal, e a IA prepara reuniões (Abordagem, Dry Run e Mocking Meeting). O vendedor é o usuário principal, não o gestor.

- Mapa do sistema: `docs/ARQUITETURA.md`
- Por que as coisas são como são: `docs/DECISOES.md`
- O que cada versão entregou: `CHANGELOG.md`
- Estrutura do banco: `supabase/schema_v1.sql` e, a partir da V2, os arquivos em `supabase/migrations/`

## Como trabalhar com o Juliano

- Tudo em português.
- Explicar a decisão antes de escrever o código, de forma didática, com os caminhos completos dos arquivos.
- Entregar arquivos completos, nunca colar código no terminal com `cat <<EOF` (dá erro de sintaxe em JSX).
- Uma entrega por vez; ele aprova cada tela ou função antes da próxima.
- Ele testa no próprio Mac e manda print da tela.

## Regras do código

- Toda rota de IA usa `supabaseFromRequest` (em `lib/ai/server.ts`) para o RLS continuar valendo. Nunca usar chave de serviço.
- Depois de um `update` no Supabase, encadear `.select()` para detectar quando o RLS bloqueou e nada foi gravado.
- Tabela nova: criar as regras de RLS na mesma migração, com SELECT, INSERT, UPDATE e DELETE, e também a regra restritiva "exige verificação em duas etapas" (ver migração 002). O armazenamento de arquivos também é isolado por organização.
- Tela nova que exige login: depois de conferir o usuário, chamar `precisaVerificacao` (`lib/mfa.ts`) e mandar para `/login/verificacao` quando for o caso.
- Os valores de `output_type` precisam bater com a restrição do banco.
- Não declarar componente React dentro de outro componente.
- Conferir com `wc -l` que todo arquivo salvo não ficou vazio. Nomes de arquivo diferenciam maiúsculas.

## Proteção de dados (LGPD)

- Nunca acrescentar ao contexto da IA nome, e-mail, telefone ou LinkedIn de pessoas. A IA vê só o avatar (`avatarParaTexto` em `lib/ai/server.ts`), e todo texto passa por `pseudonimizar`. Texto novo digitado pelo vendedor e enviado à IA também precisa passar por `contexto.pseudonimizar`.
- Toda resposta de IA mostrada na tela passa por `restaurarNomes` (`lib/ai/pseudonimo.ts`).
- Os prompts não fazem inferências sobre personalidade, saúde, crenças ou vulnerabilidades de pessoas reais.
- Ao mexer em `carregarContexto`, lembrar que ele lê todas as colunas: coluna nova vai para a IA, a menos que seja excluída.

## Toda entrega termina com

1. Uma linha nova em "Em desenvolvimento" no `CHANGELOG.md`.
2. Se o banco mudou: um arquivo novo em `supabase/migrations/`.
3. Se uma tela, rota, tabela ou prompt mudou: `docs/ARQUITETURA.md` atualizado.
4. Se houve escolha relevante: uma linha em `docs/DECISOES.md`.
5. Se um prompt mudou: rodar os testes de regressão dos prompts.
6. Um commit com mensagem em português dizendo o que mudou.
