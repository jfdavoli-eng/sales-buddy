# Sales Buddy

O segundo cérebro do vendedor B2B. Next.js, Supabase e API da Anthropic, publicado na Vercel.

## Onde está cada coisa

| Documento | Para quê |
| --- | --- |
| `CHANGELOG.md` | O que cada versão entregou |
| `docs/ARQUITETURA.md` | Telas, rotas, tabelas e como a IA é chamada |
| `docs/DECISOES.md` | Por que cada caminho foi escolhido |
| `CLAUDE.md` | Instruções que o Claude lê antes de mexer no código |
| `supabase/schema_v1.sql` | Estrutura do banco na versão 1.0 |

## Rodar no seu computador

1. Crie o arquivo `.env.local` na raiz com `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` e `ANTHROPIC_API_KEY`. Ele nunca vai para o Git.
2. `npm install`
3. `npm run dev` e abra http://localhost:3000

## Versões

Cada versão fechada é marcada no Git (`v1.0`, `v2.0`). Para ver como o código estava numa versão: `git checkout v1.0`. Para voltar ao trabalho atual: `git checkout main`.
