# Mapa do sistema — Sales Buddy

Retrato da versão 1.0 (23/09/2026). Atualize este arquivo sempre que uma tela, rota, tabela ou prompt for criado ou removido.

## Visão geral

```
Navegador do vendedor
   │  telas em Next.js (pasta app/)
   ├──────────────► Supabase: login, banco de dados e arquivos
   │                (cada consulta passa pelas regras de acesso, RLS)
   └──► Rotas de IA no servidor (app/api/, rodando na Vercel)
           │  usam o login do próprio vendedor, então o RLS continua valendo
           ├──► Supabase: lê oportunidade, personas, eventos e documentos
           └──► API da Anthropic (Claude): gera as análises
```

A chave da Anthropic existe só no servidor. O navegador nunca a vê.

## Telas

| Endereço | Arquivo | O que faz |
| --- | --- | --- |
| `/` | `app/page.tsx` | Leva ao dashboard (logado) ou ao login |
| `/login`, `/signup` | `app/login/page.tsx`, `app/signup/page.tsx` | Acesso e cadastro |
| `/login/verificacao` | `app/login/verificacao/page.tsx` | Segunda etapa do login, para quem ativou o MFA |
| `/dashboard` | `app/dashboard/page.tsx` | Atalhos para as oportunidades |
| `/opportunities` | `app/opportunities/page.tsx` | Lista com filtros, indicadores e busca |
| `/opportunities/new` | `app/opportunities/new/page.tsx` | Nova oportunidade |
| `/opportunities/[id]` | `app/opportunities/[id]/page.tsx` | Detalhe com barra de estágios, WON/LOST e quatro abas |
| `/configuracoes` | `app/configuracoes/page.tsx` e `VerificacaoDuasEtapas.tsx` | Contexto global do que a empresa vende; ativar ou desativar o MFA |

### Abas do detalhe da oportunidade

| Aba | Componentes |
| --- | --- |
| Contexto | `ContextoTab.tsx` — campos do deal, financeiros, experiência pessoal, estratégia por indústria |
| Cadastros | `CadastrosTab.tsx`, que reúne `PersonasTab.tsx` (pessoas: avatar e contato, criadas e editadas em `FormularioPessoa.tsx`) e `DocumentosTab.tsx` |
| Eventos | `EventosTab.tsx` — linha do tempo do deal |
| Inteligência | `InteligenciaHub.tsx`, com `AbordagemPanel.tsx`, `DryRunPanel.tsx`, `MockingMeetingPanel.tsx` e o histórico `AiHistory.tsx` |

Componentes compartilhados: `FormularioPessoa.tsx`, o formulário de pessoa (avatar, contato, sugestão pela IA e papéis prontos), e `NovaPersonaRapida.tsx`, que o usa em versão compacta em Eventos, Mocking e Dry Run (D8). Papéis prontos, posições e o nome de exibição ficam em `lib/pessoas.ts`.

## Rotas de IA

Todas em `app/api/`, com limite de 300 segundos por chamada, o máximo do plano Hobby da Vercel com Fluid compute (meta de resposta: 45 s).

| Rota | Gera | Tipo gravado em `ai_outputs` | Limite de resposta |
| --- | --- | --- | --- |
| `/api/abordagem` | Abordagem e Próximos Passos (D3) | `abordagem` | padrão de 4.000 tokens |
| `/api/dry-run` | Dry Run de um material em PDF | `dryrun` | 8.000 tokens |
| `/api/mocking-meeting` | Mocking Meeting | `mocking` | 8.000 tokens |
| `/api/sugerir-avatar` | Sugestão dos campos do avatar a partir de uma frase ou de um perfil colado. Não grava nada | — | 1.000 tokens |

O texto de cada prompt e a montagem da mensagem ficam em `lib/ai/prompts/` (`abordagem.ts`, `dry-run.ts` e `mocking-meeting.ts`). As rotas e os testes de regressão usam os mesmos arquivos.

## Núcleo da IA — `lib/ai/server.ts`

| Peça | Função |
| --- | --- |
| `MODEL` | Modelo usado por todas as rotas. Na V1.0: `claude-sonnet-4-6` |
| `supabaseFromRequest` | Cria o acesso ao banco com o login do vendedor, para o RLS valer |
| `carregarContexto` | Busca no banco a oportunidade, as pessoas, os 15 eventos mais recentes (D10) e o contexto global de produto |
| `montarContexto` | Transforma esses dados no texto enviado à IA, com cada pessoa como avatar (lista fechada de campos) e todos os nomes trocados pelos rótulos. Separada da busca para os testes usarem a mesma formatação |
| `lib/ai/pseudonimo.ts` | Troca nomes por rótulos antes da IA e rótulos por nomes na tela (usado também pelo histórico em `AiHistory.tsx`) |
| `carregarPdf` | Baixa o PDF do armazenamento (limite de 10 MB) |
| `chamarModelo` | Chama a Anthropic com o modelo escolhido e devolve texto, motivo de parada e tokens usados |
| `gerarJson` | Usa `chamarModelo` com o modelo do app e devolve a resposta em JSON |
| `salvarOutput` | Grava o resultado em `ai_outputs`, ligado ou não a um evento |

Atenção: a oportunidade é lida com todas as colunas (`select('*')`), então uma coluna nova de oportunidade vai para a IA automaticamente. As pessoas, não: só os campos do avatar listados em `avatarParaTexto` chegam à IA. Nome, e-mail e LinkedIn nunca vão. Os prompts usam regras comuns sobre pessoas em `lib/ai/prompts/pessoas.ts`.

## Banco de dados (Supabase)

| Tabela | Guarda |
| --- | --- |
| `organizations` | A empresa do usuário e o contexto global de produto (`product_context`) |
| `profiles` | O usuário, sua organização e papel (vendedor ou gestor) |
| `opportunities` | Os deals |
| `personas` | As pessoas de cada deal: contato (nome, cargo, e-mail, LinkedIn) e avatar (rótulo fixo, papel na decisão, posição no projeto, prioridades, objeções, notas) |
| `documents` | Os arquivos enviados (o arquivo em si fica no armazenamento `documents`) |
| `events` | A linha do tempo de cada deal |
| `event_personas` | Quem participou de cada evento |
| `ai_outputs` | Cada análise gerada pela IA, com histórico de versões |

A estrutura completa, com colunas, regras e gatilhos, está em `supabase/schema_v1.sql`, exportada em 25/11/2026 com `sh supabase/exportar_schema.sh`. Cada mudança posterior fica em um arquivo numerado em `supabase/migrations/`.

### Como o acesso funciona

- **Cadastro:** o gatilho `on_auth_user_created` chama a função `handle_new_user`, que cria uma organização nova e o perfil do usuário como `gestor` dessa organização.
- **De quem é cada dado:** as funções `auth_org_id()` e `user_org_id()` (as duas fazem a mesma coisa) leem a organização no perfil do usuário logado. `auth_is_gestor()` diz se ele é gestor.
- **Oportunidades:** o vendedor vê as que criou; o gestor vê todas da organização. Só o dono edita ou apaga.
- **Personas, documentos, eventos, participantes e análises:** o acesso segue o da oportunidade a que pertencem.
- **Verificação em duas etapas (MFA):** opcional. Para quem ativou, a função `mfa_ok()` e uma regra restritiva em cada tabela e nos arquivos exigem o código do aplicativo (nível `aal2`) antes de entregar qualquer dado (migração 002). Na tela, `lib/mfa.ts` manda para `/login/verificacao` quem ainda não digitou o código. Celular perdido: o administrador apaga o fator em Authentication > Users, no painel do Supabase.
- **Arquivos:** ficam no armazenamento `documents`, numa pasta com o código da organização. As regras só liberam a pasta da própria organização.
- **Apagar uma oportunidade** apaga em cascata personas, documentos, eventos e análises no banco. Os arquivos no armazenamento não são apagados por essa cascata.

### Pontos de atenção encontrados na exportação

| Ponto | Risco | Quando tratar |
| --- | --- | --- |
| A regra "editar próprio perfil" permitia ao usuário mudar a própria organização e o próprio papel | Quem soubesse o código de outra organização poderia se mover para ela; qualquer vendedor poderia se promover a gestor | Resolvido em 27/11/2026 (migração 001) |
| As regras "criar organização no cadastro" e "criar próprio perfil" não eram usadas pelo app (o gatilho já faz isso) | Permitiam criar organizações soltas | Resolvido em 27/11/2026 (migração 001) |
| Arquivos ficam no armazenamento depois que a oportunidade é apagada | Dados sobram após a exclusão (LGPD) | Item de retenção, semana 3 |
| O Mocking Meeting levou 71 e 91 segundos em dois dos três casos do teste de 26/11; as rotas de IA têm limite de 60 segundos | Em deals ricos, a geração pode ser interrompida antes de terminar | Resolvido em 27/11/2026: limite subiu para 300 s |
| O gestor vê todas as oportunidades da organização | Precisa ser compatível com a decisão de que cada vendedor vê só as suas | Ao desenhar o compartilhamento, semana 4 |

## Testes de regressão dos prompts

Em `testes/prompts/`. Rodam os geradores com casos fictícios em vários modelos e geram um relatório de qualidade, tempo e custo. Instruções em `testes/prompts/LEIAME.md`.

## Variáveis de ambiente

| Nome | Onde fica |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | `.env.local` (fora do Git) e painel da Vercel |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `.env.local` e painel da Vercel |
| `ANTHROPIC_API_KEY` | `.env.local` e painel da Vercel. Nunca no navegador |
