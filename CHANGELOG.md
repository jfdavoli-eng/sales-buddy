# Changelog — Sales Buddy

Registro do que cada versão entregou, em linguagem de negócio. A entrada mais recente fica no topo.
Cada entrega da V2 acrescenta uma linha em "Em desenvolvimento" no mesmo commit em que é feita.

## [Em desenvolvimento] — V2 (fechamento previsto em 29/01/2027)

### Registro e governança
- Registro da V1: este CHANGELOG, mapa do sistema (`docs/ARQUITETURA.md`), registro de decisões (`docs/DECISOES.md`), instruções para o Claude (`CLAUDE.md`) e cópia da estrutura do banco (`supabase/schema_v1.sql`).
- Testes de regressão dos prompts: 4 casos fictícios, 3 materiais em PDF e o comando `npm run testar-prompts`, que compara modelos em qualidade, tempo e custo (`testes/prompts/`).

- Escolha do modelo de IA: mantido o Sonnet 4.6, depois da comparação com Sonnet 5.5, Opus 5.5 e Haiku 5.5 (relatório em `testes/prompts/resultados/2026-11-26_16h33/`).

### Proteção de dados (LGPD)
- Novo cadastro de pessoas em duas partes: avatar (cargo, papel na decisão, posição no projeto, prioridades, objeções e notas), que a IA usa, e contato (nome, e-mail, LinkedIn), opcional e fora da IA. O mesmo formulário serve para criar, editar e para o cadastro rápido em Eventos, Mocking e Dry Run (03/12).
- Criação rápida de avatar: "Sugerir com IA" a partir de uma frase ou de um perfil colado (o texto não é gravado), ou um clique num dos cinco papéis prontos (03/12).
- "Promotor, neutro e detrator" passaram a aparecer como "Apoia o projeto, Neutro e Resiste ao projeto" (03/12).
- Caso de teste Metalúrgica Andrade ganhou os campos do avatar; os resultados a partir de 03/12 não são diretamente comparáveis aos anteriores nesse caso (03/12).
- A IA deixou de receber nome, e-mail e LinkedIn das pessoas do cliente. Cada pessoa tem um rótulo fixo ("Pessoa A"); os nomes escritos nas anotações são trocados pelos rótulos antes do envio, e a tela troca de volta para o vendedor ler os nomes (02/12).
- Os três prompts deixaram de "ler pessoas": simulam o papel e a posição no projeto e não fazem inferências sobre personalidade, saúde, crenças ou vida pessoal (02/12).
- Toda análise exibe o aviso "Simulação fictícia para treino" (02/12).
- Banco preparado para o avatar: rótulo fixo, papel na decisão, prioridades do cargo e objeções levantadas; o nome passou a ser opcional (migração 003, 02/12).
- Os testes de regressão passaram a acusar qualquer nome real que volte na resposta da IA (02/12).

### Segurança
- Verificação em duas etapas (MFA) opcional, com aplicativo autenticador: o vendedor ativa em Configurações e passa a digitar um código de 6 números no login. Para quem ativou, o banco só entrega dados depois do código (migração 002, 27/11).
- O usuário só pode editar o nome e o idioma do próprio perfil; organização e papel ficaram travados. Saíram duas regras de cadastro que o app não usava (migração 001, 27/11).
- As rotas de IA passaram a ter até 300 segundos para responder (eram 60). No teste de 26/11 o Mocking chegou a 91 segundos (27/11).

### Técnico
- No computador do desenvolvedor, a tela de login mostra o motivo técnico do erro. Em produção, a mensagem continua genérica.
- Os três prompts passaram para `lib/ai/prompts/`, usados pelo app e pelos testes. A montagem do texto enviado à IA virou a função `montarContexto`, separada da busca no banco. Nada mudou para o usuário.

## [1.0] — 23/09/2026

Primeira versão em produção (MVP). Código marcado como `v1.0` no Git.

### Acesso e conta
- Login e cadastro. O cadastro cria automaticamente a organização e o perfil do usuário (11/08).
- A página inicial leva ao dashboard ou ao login, em vez da tela de exemplo do Next.js (22/09).

### Oportunidades
- Lista com filtros por estágio, indicadores, busca e valores em reais; formulário de criação; detalhe com barra de estágios (11/08).
- Marcação da oportunidade como ganha (WON) ou perdida (LOST).
- Campos do deal editáveis na aba Contexto, incluindo contexto financeiro e estratégia por indústria (26/08).

### Pessoas e documentos
- Personas: cadastro, painel lateral, perfil de influência (promotor, neutro, detrator) e experiência pessoal do vendedor (14/08).
- Documentos: envio de PDF, DOCX e PPTX, associação a persona, download e exclusão (14/08).
- Cadastro rápido de persona sem sair da tela, em Eventos, Mocking e Dry Run — decisão D8 (15/09).
- Correção do carregamento infinito na aba Documentos e da lista de personas no seletor (23/09).

### Linha do tempo do deal
- Eventos (reuniões, ligações, e-mails, almoços, notícias e outros) com participantes e feedback do vendedor (31/08).
- Os 15 eventos mais recentes passam a alimentar todas as análises da IA — decisão D10 (31/08).

### Inteligência (IA)
- Primeira versão: Análise Qualitativa e Roteiro de Abordagem (14/08).
- Dry Run: a IA lê um material em PDF pelos olhos do cliente e antecipa questionamentos (25/08).
- Contexto global do que a empresa vende, usado por todas as análises — decisão D5 (25/08).
- Dry Run vinculado a uma reunião, com histórico de versões por evento (02/09).
- Mocking Meeting: simulação das personas e da dinâmica da reunião (02/09).
- Abordagem e Próximos Passos substitui a Análise Qualitativa e o Roteiro — decisão D3 (15/09).
- Regras nos prompts contra afirmações fora do contexto e compromissos comerciais não registrados; data de hoje e eventos agendados no contexto (15/09).

### Painel
- Dashboard com atalhos para as oportunidades (22/09).

### Técnico
- Base do projeto: Next.js, Tailwind, Supabase e API da Anthropic; banco com regras de acesso (RLS) em todas as tabelas (04/08).
- Correção do build de produção na Vercel (22/09).

### Limitações conhecidas da V1
- A IA lê apenas PDF; DOCX e PPTX são aceitos no envio, mas recusados nas análises.
- Sem MFA, sem log de auditoria e sem monitoramento de erros.
- Dados de contato das personas (nome, e-mail, LinkedIn) são enviados à IA. Correção prevista na semana 2 da V2 (adequação à LGPD).
- Interface apenas em português.
