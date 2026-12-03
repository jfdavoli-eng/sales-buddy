# Testes de regressão dos prompts — 03/12/2026, 11:36:39

3 chamadas · 1 casos · 1 modelos · custo total estimado US$ 0,170

Casos, pessoas e materiais são fictícios. Os custos são estimativas pelos preços de `testes/prompts/modelos.ts`.

## Resumo por modelo

| Modelo | Chamadas ok | Com problema | Tempo médio (s) | Tokens de saída (média) | Custo total (US$) | Custo médio por chamada (US$) |
| --- | --- | --- | --- | --- | --- | --- |
| sonnet-4-6 | 3 | 0 | 60 | 2718 | 0,170 | 0,057 |

## Custo médio por geração (US$)

Base para a planilha econômica: quanto custa, em média, cada uso de cada gerador.

| Gerador | sonnet-4-6 |
| --- | --- |
| Abordagem e Próximos Passos | 0,048 |
| Dry Run | 0,052 |
| Mocking Meeting | 0,070 |

## Sua avaliação

Leia as respostas abaixo e dê uma nota de 1 (inútil) a 5 (usaria na reunião sem mudar nada). Anote o motivo quando a nota for baixa.

| Caso · gerador | sonnet-4-6 | Comentário |
| --- | --- | --- |
| metalurgica-andrade · Abordagem e Próximos Passos |   |  |
| metalurgica-andrade · Dry Run |   |  |
| metalurgica-andrade · Mocking Meeting |   |  |

## Detalhe das chamadas

| Caso | Gerador | Modelo | Status | Tempo (s) | Tokens de entrada | Tokens de saída | Custo (US$) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| metalurgica-andrade | Abordagem e Próximos Passos | sonnet-4-6 | ok | 49 | 4031 | 2362 | 0,048 |
| metalurgica-andrade | Dry Run | sonnet-4-6 | ok | 51 | 5928 | 2297 | 0,052 |
| metalurgica-andrade | Mocking Meeting | sonnet-4-6 | ok | 80 | 5980 | 3496 | 0,070 |

## Respostas

### Metalúrgica Andrade — ERP na nuvem, em negociação — Abordagem e Próximos Passos

_O que este caso testa: Riqueza de detalhe, dinâmica de grupo e uso do histórico._

#### sonnet-4-6 · ok · 49 s · US$ 0,048

- **leitura do deal:** Deal em risco real. A proposta foi mal recebida: Helena Martins entrou na reunião com o caso Sorocaba como bloqueio e saiu sem ceder; Simone Rocha abriu com 20% de desconto, fora do limite autorizado. Paulo Teixeira, o único aliado técnico, ficou fora da reunião de fechamento. O que decide: se Helena Martins entrar no dia 03/12 ainda sem resposta satisfatória ao risco de implantação, ela pode barrar ou congelar.
- **temperatura:** fria
- **riscos:**
  - **titulo:** Helena Martins pode vetar na reunião de fechamento
    - **detalhe:** Ela saiu da proposta sem sinalizar abertura. O caso Sorocaba e o payback questionado seguem sem resposta formal. Se entrar no dia 03/12 nessa posição, o deal congela.
    - **severidade:** alto
  - **titulo:** Sigma ERP com piloto gratuito de 60 dias na mesa
    - **detalhe:** Paulo Teixeira, aliado técnico, recebeu oferta de piloto sem custo. Sem contrapartida, a Sigma cria vantagem de experiência concreta antes da decisão.
    - **severidade:** alto
  - **titulo:** Proposta acima do orçamento aprovado sem alçada resolvida
    - **detalhe:** Orçamento é R$ 1,5 milhão; proposta é R$ 1,8 milhão. Acima disso vai ao conselho. Esse caminho não foi acordado com ninguém e pode travar o cronograma.
    - **severidade:** medio
- **abertura:** Ricardo Andrade, antes de entrar nas condições, quero retomar dois pontos que ficaram abertos na última reunião — o risco de implantação que a Helena Martins levantou e o cronograma de aprovação, dado que o valor está acima do orçamento de 2027. Faz sentido resolver isso hoje?
- **abordagem por persona:**
  - **persona:** Ricardo Andrade
    - **papel:** Patrocinador com poder de desempate e visão estratégica de longo prazo.
    - **angulo:** Conectar o ERP à organização da empresa para a possível venda em 3 anos: rastreabilidade, auditoria, dados limpos. Pedir que ele declare o cronograma esperado para fechar — isso pressiona Helena Martins e Simone Rocha.
    - **evitar:** Entrar em tecnicismo de migração ou desconto antes de ele reafirmar o compromisso estratégico.
  - **persona:** Helena Martins
    - **papel:** Decisora financeira com poder de veto; principal bloqueio ativo.
    - **angulo:** Endereçar Sorocaba com fatos concretos antes de qualquer negociação de preço: o que mudou na metodologia, quais marcos contratuais protegem o cliente. Propor SLA de implantação com penalidade como garantia — só se a Nuvia puder assumir esse compromisso.
    - **evitar:** Defender a premissa de 8% de redução de estoque sem dados revisados; pressionar com prazo antes de ela se sentir ouvida.
  - **persona:** Simone Rocha
    - **papel:** Conduz a negociação formal; proxy de preço, não de valor.
    - **angulo:** Ancorar o desconto no limite real (12%) como posição final documentada. Oferecer contrapartida não-financeira se possível — prazo de pagamento, marco de onboarding — para fechar a rodada sem nova concessão.
    - **evitar:** Abrir espaço para uma terceira rodada de desconto; negociar preço antes de Helena Martins liberar o risco de implantação.
- **perguntas:**
  - **pergunta:** Ricardo Andrade, pensando na organização da empresa para os próximos anos, qual é o prazo mínimo para você começar a ver resultado visível desse projeto?
    - **para:** Ricardo Andrade
    - **objetivo:** Criar urgência legítima e pressão de cronograma pelo patrocinador.
  - **pergunta:** Helena Martins, o que precisaria ser diferente na proposta de implantação para que o risco de atraso deixasse de ser um bloqueio para você?
    - **para:** Helena Martins
    - **objetivo:** Descobrir qual garantia concreta desbloquearia o veto dela.
  - **pergunta:** Simone Rocha, além do percentual de desconto, tem alguma condição de pagamento ou de cronograma que tornaria o fechamento mais simples hoje?
    - **para:** Simone Rocha
    - **objetivo:** Identificar se há margem de manobra além do desconto.
- **objecoes:**
  - **objecao:** O projeto de Sorocaba atrasou dois meses. Como eu sei que desta vez vai ser diferente?
    - **quem:** Helena Martins
    - **resposta:** O atraso em Sorocaba aconteceu por X — e mudamos Y desde então. Estou propondo incluir no contrato marcos com penalidade se não cumprirmos. Se quiser, posso trazer essa redação antes de assinar. O que você precisaria ver para considerar esse risco endereçado?
  - **objecao:** O desconto de 12% está longe do que a gente precisa. A Sigma está sendo mais competitiva.
    - **quem:** Simone Rocha
    - **resposta:** 12% é o limite que consigo aprovar sem escalar. Acima disso o negócio muda de estrutura para os dois lados. O que posso explorar é condição de pagamento ou escopo de onboarding — me diga o que pesa mais para fechar hoje.
  - **objecao:** O valor está acima do orçamento aprovado. Vamos ter que levar ao conselho.
    - **quem:** Helena Martins
    - **resposta:** Entendo. Duas saídas possíveis: estruturamos o contrato com pagamento que respeite o limite de 2027 e dilui o restante, ou a Ricardo Andrade endossa a pauta pro conselho agora, com cronograma. Qual dos dois caminhos faz mais sentido para vocês?
- **proximos passos:**
  - **acao:** Confirmar internamente se a Nuvia pode oferecer cláusula de penalidade por atraso de implantação.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Ter resposta clara de sim ou não antes do dia 03/12.
  - **acao:** Ligar para Ricardo Andrade antes da reunião e pedir que ele reafirme prioridade do projeto para Helena Martins.
    - **com quem:** Ricardo Andrade
    - **prazo:** imediato
    - **sinal de sucesso:** Ricardo Andrade confirma que vai entrar na reunião com posição de fechar.
  - **acao:** Preparar redação de resposta ao Sorocaba: o que mudou na metodologia, sem inventar fatos não confirmados.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Material pronto para apresentar verbalmente ou por escrito na reunião do dia 03/12.
  - **acao:** Levar para a reunião proposta alternativa de estrutura financeira que caiba no limite de R$ 1,5 mi em 2027.
    - **com quem:** Helena Martins
    - **prazo:** esta_semana
    - **sinal de sucesso:** Helena Martins aceita discutir a estrutura sem escalar ao conselho imediatamente.
  - **acao:** Após a reunião do dia 03/12, contatar Paulo Teixeira para entender se o piloto da Sigma avançou.
    - **com quem:** Paulo Teixeira
    - **prazo:** proximas_semanas
    - **sinal de sucesso:** Paulo Teixeira confirma status da oferta da Sigma e se mantém neutro ou favorável à Nuvia.
- **lacunas:**
  - Qual foi a causa real do atraso em Sorocaba e o que mudou na metodologia desde então — sem isso, qualquer resposta a Helena Martins é vaga.
  - Se a Nuvia pode ou não oferecer cláusula de penalidade por atraso — esse compromisso foi sugerido como caminho, mas precisa de confirmação interna antes da reunião.
  - Se existe estrutura de contrato que concentre pagamento dentro dos R$ 1,5 mi de 2027 sem comprometer a margem do projeto.

### Metalúrgica Andrade — ERP na nuvem, em negociação — Dry Run

_O que este caso testa: Riqueza de detalhe, dinâmica de grupo e uso do histórico._

#### sonnet-4-6 · ok · 51 s · US$ 0,052

- **resumo:** A proposta chega a uma negociação final com a CFO que já rejeitou as premissas de payback, que levantou o atraso de Sorocaba e que resiste ao projeto. O material não responde nenhuma dessas objeções. O total de R$ 1,8 milhão ultrapassa o orçamento aprovado de R$ 1,5 milhão — isso sozinho pode travar a reunião antes de qualquer negociação de escopo ou prazo.
- **ajustes prioritarios:**
  - Seção 4: preparar resposta oral para o gap de R$ 300 mil acima do orçamento aprovado antes de entrar na sala.
  - Seção 1: substituir '200 indústrias' por ao menos um case metalúrgico nomeado com dado de prazo comprovado.
  - Seção 4: trazer memória de cálculo da premissa de 8% de redução de estoque — fonte, período, operação comparável.
  - Seção 5: preparar uma estrutura alternativa de entrada em 2027 dentro de R$ 1,5 milhão, caso Helena Martins exija aprovação do conselho como bloqueio.
- **pontos fracos:**
  - **ponto:** Total de R$ 1,8 milhão excede o orçamento aprovado de R$ 1,5 milhão (Seção 4).
    - **por que:** Helena Martins, que já resiste ao projeto, tem argumento concreto para escalar ao conselho ou congelar a decisão. Com o histórico de ter barrado o projeto de BI por estouro, ela vai usar isso como saída política, não como negociação.
    - **como reforcar:** Mapeie antes da reunião se é possível estruturar um primeiro ano dentro de R$ 1,5 milhão — por exemplo, postergando usuários de Sorocaba ou separando implantação de licença no fluxo de caixa. Confirme com sua área comercial se isso é viável antes de propor.
  - **ponto:** Premissa de 8% de redução de estoque no payback não tem sustentação (Seção 4 e e-mail de 15/10).
    - **por que:** Helena Martins já contestou esse número por escrito. Chegar à negociação final sem revisar a premissa sinaliza que a Nuvia ignorou a objeção — o que piora a posição de quem resiste e dá a Simone Rocha munição para pedir desconto como compensação pelo 'risco de premissa errada'.
    - **como reforcar:** Traga a memória de cálculo: de onde vem o 8%, em qual tipo de operação metalúrgica foi observado e em quanto tempo. Se não houver caso comparável no seu portfólio, reduza a premissa para um número defensável e recalcule o payback antes da reunião.
  - **ponto:** Atraso de 2 meses em Sorocaba em 2023 não é endereçado em lugar nenhum (Seção 1 e reunião de 05/11).
    - **por que:** Helena Martins trouxe o atraso explicitamente na última reunião e disse que não aceita risco de implantação. A Seção 1 afirma 'nossa metodologia garante implantações no prazo' — com esse histórico, essa frase vai soar como provocação para a CFO.
    - **como reforcar:** Prepare uma abertura proativa: reconheça o atraso de 2023, explique o que mudou na metodologia desde então e ofereça um mecanismo concreto de mitigação — por exemplo, penalidade contratual por marco atrasado ou reunião de governança quinzenal com a diretoria. Não deixe esse ponto ser levantado pela Helena Martins primeiro.
  - **ponto:** Piloto gratuito da Sigma ERP não é mencionado nem neutralizado (linha do tempo de 12/11).
    - **por que:** Simone Rocha, que conduz a negociação formal e já pediu 20% de desconto, tem um argumento de ancoragem real: o concorrente oferece 60 dias sem custo. A proposta não oferece nenhum equivalente de baixo risco para o cliente.
    - **como reforcar:** Prepare uma resposta que diferencie piloto de 60 dias de módulo fiscal versus implantação das 3 fábricas com rastreabilidade automotiva. Se sua empresa permitir um acesso técnico demonstrativo — sandbox com dados da Andrade, por exemplo — confirme a viabilidade internamente antes de oferecer na sala.
- **questionamentos esperados:**
  - **pergunta:** Vocês ficaram 2 meses atrasados em Sorocaba em 2023. Por que desta vez seria diferente?
    - **quem:** Helena Martins
    - **resposta sugerida:** É uma pergunta justa e preferimos não esquivar. Em 2023 o escopo de fiscal foi redefinido na fase de execução sem um processo formal de mudança — isso consumiu o buffer. Hoje temos controle de mudança contratual por marco e [confirme internamente se existe algum mecanismo de governança adicional que possa oferecer antes de mencioná-lo aqui].
  - **pergunta:** A Sigma está oferecendo um piloto de 60 dias sem custo. Por que eu pagaria R$ 1,8 milhão sem antes ver o sistema funcionando?
    - **quem:** Simone Rocha
    - **resposta sugerida:** O piloto da Sigma é de módulo isolado; o risco real é o go-live nas 3 fábricas com rastreabilidade automotiva. Podemos propor uma etapa de validação técnica paga dentro do contrato, com saída no primeiro marco, se isso reduz a percepção de risco — confirme com sua área se isso é viável antes da reunião.
  - **pergunta:** O orçamento aprovado é de R$ 1,5 milhão. Para R$ 1,8 milhão preciso levar ao conselho. Vocês têm alguma estrutura que caiba no que temos aprovado?
    - **quem:** Helena Martins
    - **resposta sugerida:** Precisamos analisar qual configuração de escopo ou fluxo de caixa chegaria a R$ 1,5 milhão no primeiro ano. Posso trazer uma simulação até [data concreta]? Não quero propor um número aqui sem ter a conta fechada.
- **risco desconto:**
  - **probabilidade:** alta
  - **justificativa:** Simone Rocha já pediu 20% formalmente e costuma fazer três rodadas. Com o gap de orçamento como pressão adicional da Helena Martins, o desconto vira moeda de aprovação política, não só comercial.
  - **como defender:** Ancore em valor, não em preço: o desconto máximo autorizado é 12% — use-o apenas se vier com contrapartida (pagamento antecipado de licença, redução de escopo acordada, ou prazo de assinatura até o fechamento da reunião). Não abra desconto na primeira rodada.
- **pontos fortes:**
  - Pagamento da implantação atrelado a 6 marcos de entrega reduz o risco financeiro percebido e é argumento direto para Helena Martins.
  - Rastreabilidade de lote nativa é exigência dos clientes automotivos da Andrade — diferencial concreto que a Seção 2 menciona e deve ser enfatizado.
  - Histórico real de atendimento à fábrica de Sorocaba em 2023 comprova conhecimento do ambiente da Andrade — use isso para mostrar que não há curva de aprendizado do cliente.
- **faltou informacao:**
  - Fonte e metodologia da premissa de 8% de redução de estoque: sem isso, não é possível sugerir como defender o payback para Helena Martins.
  - O que mudou na metodologia de implantação desde o atraso de 2023: necessário para construir a resposta ao principal bloqueio da Helena Martins.
  - Se existe alguma estrutura comercial que caiba em R$ 1,5 milhão no primeiro ano (escopo reduzido, postergação de fábricas, separação de fluxo de caixa): crítico dado o orçamento aprovado.
  - Se a empresa autoriza algum acesso técnico demonstrativo (sandbox) para neutralizar o piloto gratuito da Sigma ERP.
  - Posição e papel de Ricardo Andrade na reunião de 03/12: consta como participante, mas não há registro de como ele influencia Helena Martins quando ela resiste.

### Metalúrgica Andrade — ERP na nuvem, em negociação — Mocking Meeting

_O que este caso testa: Riqueza de detalhe, dinâmica de grupo e uso do histórico._

#### sonnet-4-6 · ok · 80 s · US$ 0,070

- **leitura da sala:** Ricardo Andrade quer fechar e tem pressa estratégica — venda em 3 anos exige empresa organizada já. Helena Martins entrou na reunião como freio oficial: tem munição real (atraso de Sorocaba) e orçamento como limite formal (R$ 1,5 mi vs R$ 1,8 mi propostos). Simone Rocha opera o desconto como função. O risco central é Helena Martins usar o orçamento como veto técnico antes que Ricardo Andrade imponha o avanço.
- **abertura sugerida:** Obrigado pela agenda, Ricardo Andrade. Viemos hoje para fechar — cronograma e condições. Antes de entrar nos números, quero endereçar diretamente o ponto que ficou em aberto na última reunião, porque ele é justo e vocês merecem uma resposta clara sobre Sorocaba.
- **personas:**
  - **nome:** Ricardo Andrade
    - **postura:** Chega querendo encerrar o assunto e assinar — mas vai segurar o impulso se Helena Martins levantar o veto de orçamento na frente dele.
    - **voz:** Fala pouco, usa frases curtas, interrompe quando a conversa enrola. Quando quer encerrar uma objeção, olha para o outro lado da mesa. Pressão vira impaciência visível, não agressividade.
    - **o que busca:** Garantia de que o projeto entrega antes do horizonte de venda da empresa — e que ele não vai ter que defender um estouro de orçamento para o conselho.
    - **objecoes:**
      - **fala:** Dezoito meses é muito. Se começarmos em janeiro, isso me leva a julho de 2028 — eu preciso que a empresa esteja arrumada antes disso.
        - **por tras:** Ele tem uma janela de saída e 18 meses comprime o tempo útil para mostrar resultado a um comprador potencial.
        - **resposta:** Reconheça a pressão de prazo e mostre que Joinville entra em produção no mês 9 — resultado visível antes de um ano. Não prometa encurtar o cronograma total sem validar internamente.
      - **fala:** Se a Sigma tem piloto gratuito, por que a gente está aqui pagando R$ 1,8 milhão sem ver nada funcionando?
        - **por tras:** Ele ouviu do mercado sobre o piloto da Sigma e quer saber se está pagando por segurança ou por nome.
        - **resposta:** Diferencie: piloto de 60 dias não migra dado real nem valida processo produtivo. A fase de diagnóstico da Nuvia é o equivalente — com entrega comprometida em contrato.
    - **sinais:** Se Ricardo Andrade começar a checar o relógio ou redirecionar a palavra para ele mesmo, está perdendo a paciência com a obstrução de Helena Martins. Aproveite — ele vai querer fechar. Se ficar em silêncio prolongado, está esperando Helena Martins dar o veredito antes de se expor.
  - **nome:** Helena Martins
    - **postura:** Chega preparada para usar dois vetos concretos: o atraso de Sorocaba como risco de execução e o teto de R$ 1,5 mi como limite formal — sem precisar parecer difícil, só técnica.
    - **voz:** Vocabulário de controladoria: 'premissa', 'exposição', 'baseline', 'contigência'. Faz perguntas que já têm resposta embutida. Não eleva o tom — o silêncio dela depois de uma resposta ruim é mais perigoso que qualquer objeção direta.
    - **o que busca:** Não quer barrar o projeto — quer não ser responsabilizada se der errado. Precisa de um mecanismo contratual que transfira risco de prazo para a Nuvia antes de dizer sim.
    - **objecoes:**
      - **fala:** Em 2023 vocês atrasaram dois meses em Sorocaba. Agora estamos falando de três fábricas e 18 meses. Como eu justifico para o conselho que desta vez é diferente?
        - **por tras:** Ela quer cobertura — um argumento que ela possa levar para cima caso o projeto atrase de novo. Não é sobre o passado, é sobre o futuro dela.
        - **resposta:** Reconheça o atraso sem minimizar. Ofereça um mecanismo concreto — por exemplo, marcos contratuais com cláusula de desempenho — mas só confirme o que sua empresa já autorizou. Não invente garantia.
      - **fala:** O orçamento aprovado é R$ 1,5 milhão. R$ 1,8 milhão vai ao conselho. Isso muda o processo de aprovação inteiro — e o prazo junto.
        - **por tras:** O veto de orçamento é o instrumento mais limpo que ela tem. Se funcionar, o projeto para sem que ela precise dizer não ao CEO.
        - **resposta:** Antes da reunião: defina se há estrutura para caber em R$ 1,5 mi no primeiro ano (ex.: licença fracionada, implantação iniciando em 2027). Sem isso definido, não entre nesse ponto sem saída na sala.
      - **fala:** A premissa de 8% de redução de estoque — de onde vem esse número? Porque aqui a gente nunca viu isso acontecer dentro do prazo previsto.
        - **por tras:** Ela já registrou por e-mail que considera a premissa otimista. Está construindo um histórico de questionamentos para usar se precisar travar formalmente.
        - **resposta:** Não defenda o número como absoluto. Ofereça rever a premissa com os dados de estoque dela — o payback sobe, mas a credibilidade também. Proposta honesta vale mais que payback bonito aqui.
    - **sinais:** Se Helena Martins começar a tomar notas, está construindo registro — cuidado com o que é dito como informal. Se ela parar de fazer perguntas, interpretação ambígua: ou aceitou ou desistiu de vez. Olhe para Ricardo Andrade — se ela olhar para ele antes de responder algo, está checando se ele vai impor o avanço.
  - **nome:** Simone Rocha
    - **postura:** Chega com o pedido de 20% já na cabeça — sabe que não vai conseguir, mas vai fazer três rodadas antes de aceitar qualquer número.
    - **voz:** Linguagem de processo: 'minha alçada', 'o que consigo levar', 'a Sigma veio com outra proposta'. Não é hostil — é funcional. O desconto não é pessoal, é a métrica pela qual ele é avaliado internamente.
    - **o que busca:** Conseguir uma concessão documentada que ele possa registrar como resultado da negociação. Não precisa ser 20% — precisa ser algo que justifique sua função na reunião.
    - **objecoes:**
      - **fala:** A Sigma veio com piloto gratuito e proposta abaixo da de vocês. Pra eu fechar com a Nuvia, preciso de pelo menos 20% de desconto pra justificar a escolha aqui dentro.
        - **por tras:** Está usando a Sigma como alavanca. O que ele realmente precisa é de um argumento para registrar que fez seu trabalho de negociação.
        - **resposta:** Não reaja ao número 20%. Pergunte o que a proposta da Sigma cobre — escopo, fábricas, usuários, integração de qualidade. Redirecione para valor total, não percentual. O desconto máximo autorizado é 12% — não ultrapasse.
      - **fala:** E o parcelamento da implantação — dá pra fazer em mais parcelas? Seis vezes concentra muito caixa no primeiro semestre.
        - **por tras:** Pode estar tentando abrir uma segunda frente de concessão caso o desconto não avance. Ou genuinamente tem problema de fluxo de caixa no primeiro semestre.
        - **resposta:** A implantação não pode ser parcelada em mais de 6 vezes — restrição registrada. Não negocie isso. Explore se o início do cronograma pode ser ajustado para aliviar o fluxo sem mudar as parcelas.
    - **sinais:** Se Simone Rocha parar de mencionar a Sigma, o argumento de alavanca esgotou — ele está pronto para fechar em algum número. Se ele pedir para sair da sala para 'verificar algo', provavelmente está escalando internamente — boa notícia.
- **dinamica:**
  - **momento:** Primeiros 10 minutos — logo após a abertura.
    - **o que acontece:** Helena Martins entra com o ponto de Sorocaba antes que o vendedor termine o contexto. Ricardo Andrade vai deixar ela falar — não vai interromper a CFO em público.
    - **como conduzir:** Não tente desviar. Enfrente diretamente: reconheça o atraso, explique o que mudou na metodologia, e proponha um mecanismo contratual. Feito isso, devolva a palavra para Ricardo Andrade.
  - **momento:** Meados da reunião — quando o orçamento de R$ 1,5 mi for citado por Helena Martins.
    - **o que acontece:** Simone Rocha vai aproveitar o teto de orçamento de Helena Martins para reforçar o pedido de desconto — as agendas se alinham momentaneamente contra o vendedor.
    - **como conduzir:** Separe os temas. Responda o orçamento para Helena Martins (estrutura de pagamento entre anos, se viável) e o desconto para Simone Rocha separadamente. Não deixe os dois se fundirem num único bloqueio.
  - **momento:** Quando Simone Rocha mencionar a Sigma e o piloto gratuito.
    - **o que acontece:** Ricardo Andrade vai reagir — internamente ele quer fechar com a Nuvia, mas não pode ignorar um argumento de preço na frente da CFO. Pode pedir que o vendedor 'justifique a diferença'.
    - **como conduzir:** Dirija a resposta para Ricardo Andrade, não para Simone Rocha. Mostre o que o escopo da Nuvia cobre que um piloto de 60 dias não valida — especialmente integração com sistema de qualidade e migração de dados reais.
  - **momento:** Final da reunião — se chegar sem decisão clara.
    - **o que acontece:** Helena Martins vai propor 'levar para análise' — frase que, nesse contexto, significa que ela vai controlar o próximo passo. Ricardo Andrade vai aceitar para não forçar conflito com a CFO na sala.
    - **como conduzir:** Antes que isso aconteça, peça a Ricardo Andrade que defina o critério de decisão em voz alta: 'o que precisaria estar resolvido para vocês fecharem ainda em dezembro?' Coloca o critério na mesa antes do impasse.
- **risco de descarrilamento:**
  - **gatilho:** Helena Martins citar o teto de R$ 1,5 mi como bloqueio formal antes que Ricardo Andrade se comprometa publicamente com o projeto — se isso acontecer sem resposta preparada, o CEO não vai contrariar a CFO na sala.
  - **como evitar:** Antes da reunião, defina se há uma estrutura de pagamento que caiba em R$ 1,5 mi no primeiro ano fiscal. Se houver, apresente como opção — não como concessão. Se não houver, prepare Ricardo Andrade antes da reunião para que ele entre alinhado sobre como tratar o veto de orçamento.
- **faltou informacao:**
  - Se existe estrutura de pagamento que permita caber em R$ 1,5 mi no primeiro ano (ex.: licença iniciando apenas no segundo semestre de 2027 ou implantação com cronograma deslocado) — sem isso, o veto de orçamento de Helena Martins não tem resposta na sala.
  - O que mudou na metodologia de implantação desde o atraso de Sorocaba em 2023 — sem um argumento concreto e autorizado, a resposta sobre risco de execução fica vaga.
  - Se há algum mecanismo contratual de garantia de prazo (cláusula de desempenho, SLA de marcos, multa por atraso) que a Nuvia pode oferecer — Helena Martins vai pedir cobertura formal.
  - O escopo real da proposta da Sigma ERP: o vendedor sabe do piloto gratuito, mas não tem informação sobre preço, escopo ou prazo da concorrente — comparar sem isso é arriscado.
  - O desconto máximo é 12%, mas não está claro se ele se aplica sobre implantação, licença ou ambos — definir isso antes evita imprecisão na hora de responder Simone Rocha.
