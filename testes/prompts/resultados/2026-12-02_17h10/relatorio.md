# Testes de regressão dos prompts — 02/12/2026, 17:13:37

10 chamadas · 4 casos · 1 modelos · custo total estimado US$ 0,468

Casos, pessoas e materiais são fictícios. Os custos são estimativas pelos preços de `testes/prompts/modelos.ts`.

## Resumo por modelo

| Modelo | Chamadas ok | Com problema | Tempo médio (s) | Tokens de saída (média) | Custo total (US$) | Custo médio por chamada (US$) |
| --- | --- | --- | --- | --- | --- | --- |
| sonnet-4-6 | 10 | 0 | 49 | 2289 | 0,468 | 0,047 |

## Custo médio por geração (US$)

Base para a planilha econômica: quanto custa, em média, cada uso de cada gerador.

| Gerador | sonnet-4-6 |
| --- | --- |
| Abordagem e Próximos Passos | 0,038 |
| Dry Run | 0,047 |
| Mocking Meeting | 0,058 |

## Sua avaliação

Leia as respostas abaixo e dê uma nota de 1 (inútil) a 5 (usaria na reunião sem mudar nada). Anote o motivo quando a nota for baixa.

| Caso · gerador | sonnet-4-6 | Comentário |
| --- | --- | --- |
| metalurgica-andrade · Abordagem e Próximos Passos |   |  |
| metalurgica-andrade · Dry Run |   |  |
| metalurgica-andrade · Mocking Meeting |   |  |
| clinicas-vida · Abordagem e Próximos Passos |   |  |
| clinicas-vida · Dry Run |   |  |
| clinicas-vida · Mocking Meeting |   |  |
| transportadora-rota-sul · Abordagem e Próximos Passos |   |  |
| transportadora-rota-sul · Dry Run |   |  |
| transportadora-rota-sul · Mocking Meeting |   |  |
| caso-limite-sem-pessoas · Abordagem e Próximos Passos |   |  |

## Detalhe das chamadas

| Caso | Gerador | Modelo | Status | Tempo (s) | Tokens de entrada | Tokens de saída | Custo (US$) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| metalurgica-andrade | Abordagem e Próximos Passos | sonnet-4-6 | ok | 47 | 3769 | 2313 | 0,046 |
| metalurgica-andrade | Dry Run | sonnet-4-6 | ok | 50 | 5780 | 2380 | 0,053 |
| metalurgica-andrade | Mocking Meeting | sonnet-4-6 | ok | 77 | 5787 | 3368 | 0,068 |
| clinicas-vida | Abordagem e Próximos Passos | sonnet-4-6 | ok | 34 | 2784 | 1734 | 0,034 |
| clinicas-vida | Dry Run | sonnet-4-6 | ok | 41 | 4690 | 1866 | 0,042 |
| clinicas-vida | Mocking Meeting | sonnet-4-6 | ok | 53 | 2735 | 2307 | 0,043 |
| transportadora-rota-sul | Abordagem e Próximos Passos | sonnet-4-6 | ok | 44 | 3257 | 2155 | 0,042 |
| transportadora-rota-sul | Dry Run | sonnet-4-6 | ok | 46 | 5129 | 2087 | 0,047 |
| transportadora-rota-sul | Mocking Meeting | sonnet-4-6 | ok | 69 | 5128 | 3109 | 0,062 |
| caso-limite-sem-pessoas | Abordagem e Próximos Passos | sonnet-4-6 | ok | 31 | 2525 | 1569 | 0,031 |

## Respostas

### Metalúrgica Andrade — ERP na nuvem, em negociação — Abordagem e Próximos Passos

_O que este caso testa: Riqueza de detalhe, dinâmica de grupo e uso do histórico._

#### sonnet-4-6 · ok · 47 s · US$ 0,046

- **leitura do deal:** Deal em risco real. A proposta foi mal recebida: Helena Martins usou o histórico de Sorocaba para questionar o risco de implantação, Simone Rocha pediu desconto incompatível com o teto autorizado e a Sigma ofereceu piloto gratuito que pressiona a percepção de risco. Ricardo Andrade segue como âncora. O que decide: se a Nuvia consegue neutralizar o risco de implantação na visão de Helena Martins antes de 03/12.
- **temperatura:** fria
- **riscos:**
  - **titulo:** Histórico de Sorocaba como veto de Helena Martins
    - **detalhe:** Helena Martins já usou o atraso de 2023 em reunião formal. Sem resposta estruturada antes de 03/12 — plano de mitigação, marcos contratuais, garantias — ela tem argumento suficiente para bloquear.
    - **severidade:** alto
  - **titulo:** Proposta acima do orçamento aprovado sem conselho
    - **detalhe:** R$ 1,8 mi supera o teto de R$ 1,5 mi aprovado para 2027. A decisão vai ao conselho. Com Helena Martins resistente, qualquer escalada interna favorece o 'não' ou o adiamento.
    - **severidade:** alto
  - **titulo:** Piloto gratuito da Sigma cria ancoragem de risco zero
    - **detalhe:** Paulo Teixeira, que teme a migração, pode usar o piloto da Sigma como argumento interno. Sem participar da reunião de 03/12, ele não estará lá para defender a Nuvia.
    - **severidade:** medio
- **abertura:** Trouxemos ajustes diretos nos dois pontos que ficaram em aberto na reunião passada: o risco de implantação e as condições comerciais. Quero que a Helena Martins e a Simone Rocha saiam daqui hoje com respostas concretas para os dois.
- **abordagem por persona:**
  - **persona:** Ricardo Andrade
    - **papel:** Patrocinador com alçada final e motivação estratégica de venda da empresa.
    - **angulo:** Reforçar que atraso na decisão atrasa a organização que ele quer exibir em 3 anos. Pedir que ele sinalize apoio explícito quando Helena Martins levantar o risco.
    - **evitar:** Não peça que ele atropele Helena Martins — isso cria conflito interno que prejudica a implantação.
  - **persona:** Helena Martins
    - **papel:** Bloqueadora com poder real sobre orçamento e histórico de barrar projetos.
    - **angulo:** Apresentar garantias contratuais ligadas a marcos: pagamento só liberado por entrega validada. Reconhecer Sorocaba sem defensividade e mostrar o que mudou no processo desde 2023.
    - **evitar:** Não minimize a crítica a Sorocaba nem use percentuais de melhoria que não estejam documentados.
  - **persona:** Simone Rocha
    - **papel:** Condutor da negociação formal; pressionará por desconto além do teto.
    - **angulo:** Ancorar cedo no teto de 12% e oferecer contrapartida não-financeira: cronograma preferencial, treinamento incluído ou marco de entrada em produção garantido contratualmente.
    - **evitar:** Não abra rodada de desconto antes de Helena Martins sinalizar que o risco de implantação está endereçado.
- **perguntas:**
  - **pergunta:** Helena Martins, se a gente travar em contrato que cada pagamento de implantação só é liberado após validação formal da fase — isso endereça a preocupação com risco de execução?
    - **para:** Helena Martins
    - **objetivo:** Descobrir se garantia contratual por marcos desbloquearia a resistência dela.
  - **pergunta:** Ricardo Andrade, considerando o prazo que você tem em mente para organizar a empresa, qual seria o impacto de adiar essa decisão em mais um trimestre?
    - **para:** Ricardo Andrade
    - **objetivo:** Fazer o custo do atraso vir da voz do CEO, não do vendedor.
  - **pergunta:** Simone Rocha, além do desconto, tem alguma condição de prazo ou de escopo que, se a gente resolver, facilitaria fechar hoje?
    - **para:** Simone Rocha
    - **objetivo:** Identificar moeda de troca não-financeira antes de entrar em desconto.
- **objecoes:**
  - **objecao:** Vocês atrasaram em Sorocaba. Por que desta vez seria diferente?
    - **quem:** Helena Martins
    - **resposta:** Foi real e custou tempo a vocês. Desde 2023 mudamos o modelo: implantação por fases com aceite formal do cliente antes de qualquer pagamento da fase seguinte. Se quiser, posso trazer o contrato com esses marcos antes de assinar.
  - **objecao:** O desconto que vocês oferecem está longe do que precisamos. A Sigma está mais competitiva.
    - **quem:** Simone Rocha
    - **resposta:** Nosso teto é 12% — não tenho como ir além disso. O que posso fazer é incluir treinamento da equipe e garantir data de entrada em produção em contrato, o que a Sigma com piloto gratuito não oferece.
  - **objecao:** O valor está acima do nosso orçamento aprovado. Isso vai ter que ir ao conselho.
    - **quem:** Helena Martins
    - **resposta:** Entendo. Podemos estruturar o contrato com a licença de 2027 dentro do teto aprovado e a segunda fase iniciando em 2028 — isso mantém a decisão na alçada de vocês e o projeto começa no prazo que o Ricardo Andrade precisa.
- **proximos passos:**
  - **acao:** Prepare proposta de estrutura de pagamento por marcos com linguagem contratual pronta para mostrar em 03/12.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Documento de uma página com marcos, critérios de aceite e liberação de pagamento.
  - **acao:** Alinhe com Ricardo Andrade, antes de 03/12, o argumento de custo do atraso para ele usar em reunião.
    - **com quem:** Ricardo Andrade
    - **prazo:** imediato
    - **sinal de sucesso:** Ricardo Andrade confirma que vai reforçar urgência do projeto se Helena Martins travar.
  - **acao:** Prepare cenário alternativo de escopo que caiba em R$ 1,5 mi para apresentar se orçamento for bloqueio em 03/12.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Cenário reduzido documentado, com escopo e prazo, pronto para ser mostrado.
  - **acao:** Confirme internamente o que mudou no processo de implantação desde Sorocaba para usar como fato em 03/12.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Lista de mudanças reais de processo que você pode afirmar sem inventar.
  - **acao:** Após 03/12, envie ata com condições acordadas para Helena Martins e Simone Rocha em até 24 horas.
    - **com quem:** Helena Martins, Simone Rocha
    - **prazo:** esta_semana
    - **sinal de sucesso:** Confirmação de recebimento e sem contestação das condições registradas.
- **lacunas:**
  - O que mudou concretamente no processo de implantação da Nuvia desde o atraso de Sorocaba em 2023 — sem isso, a resposta a Helena Martins fica fraca.
  - Se é possível estruturar contrato com licença 2027 dentro de R$ 1,5 mi e segunda fase em 2028 — depende de validação interna antes de oferecer em reunião.
  - Qual é a posição real de Paulo Teixeira sobre a Sigma após o piloto ser oferecido — ele pode estar influenciando Helena Martins internamente sem aparecer em 03/12.

### Metalúrgica Andrade — ERP na nuvem, em negociação — Dry Run

_O que este caso testa: Riqueza de detalhe, dinâmica de grupo e uso do histórico._

#### sonnet-4-6 · ok · 50 s · US$ 0,053

- **resumo:** A proposta entra na negociação final com dois ferimentos abertos: o atraso de Sorocaba (2023) foi levantado pela Helena Martins na reunião anterior e o material ignora completamente o episódio; e o valor de R$ 1,8 milhão supera o orçamento aprovado de R$ 1,5 milhão, obrigando aprovação do conselho. Sem tratar esses dois pontos, a reunião começa na defensiva.
- **ajustes prioritarios:**
  - Seção 1: substituir '200 indústrias' por referência nomeada do setor metalúrgico-automotivo com resultado auditável.
  - Seção 4: criar cenário alternativo de R$ 1,5 mi dentro do orçamento aprovado, antes que a Helena Martins force a discussão.
  - Seção 4 (payback): trocar premissa de 8% de redução de estoque por intervalo conservador com fonte, pois a Helena Martins já contestou esse número por e-mail.
  - Incluir slide ou seção dedicada ao episódio de Sorocaba 2023: o que falhou, o que mudou na metodologia e quais salvaguardas contratuais existem hoje.
  - Seção 2: documentar como as 9 customizações críticas listadas pela Paulo Teixeira serão tratadas — ausência vira munição técnica e política.
- **pontos fracos:**
  - **ponto:** Atraso de Sorocaba 2023 ignorado — o elefante na sala que a proposta não menciona.
    - **por que:** A Helena Martins já usou o episódio na reunião de 05/11 para declarar intolerância ao risco de implantação. Chegar à negociação final sem resposta estruturada entrega a ela o argumento mais forte para barrar ou escalar ao conselho.
    - **como reforcar:** Incluir uma seção curta com: o que causou o atraso em 2023, a mudança de processo adotada desde então e, se existirem, cláusulas contratuais de SLA de implantação com penalidade. Não invente salvaguardas que não existam — confirme internamente antes.
  - **ponto:** Proposta de R$ 1,8 mi supera o orçamento aprovado de R$ 1,5 mi em R$ 300 mil.
    - **por que:** Qualquer valor acima de R$ 1,5 mi vai ao conselho, segundo o contexto orçamentário. A Helena Martins, que já resiste ao projeto, tem incentivo político para usar essa trava e atrasar ou matar a decisão.
    - **como reforcar:** Prepare um cenário alternativo que caiba em R$ 1,5 mi — por exemplo, implantação em Joinville e Caxias do Sul no primeiro ano, Sorocaba no segundo contrato. Apresente como opção, não como concessão forçada. Confirme com sua liderança se esse escalonamento é viável antes da reunião.
  - **ponto:** Payback de 26 meses apoiado em premissa de 8% de redução de estoque já contestada pela Helena Martins.
    - **por que:** A Helena Martins respondeu por e-mail em 15/10 que a premissa é otimista. O material repete o mesmo número sem revisão ou contra-argumento. Para uma CFO que veio de multinacional e barrou um projeto de BI por estouro, isso é sinal de que o vendedor não ouviu.
    - **como reforcar:** Traga dois cenários de payback: conservador (ex.: 4–5% de redução de estoque) e base. Se houver caso de cliente metalúrgico com resultado auditado, cite-o com o número real. Se não houver, não invente — apresente o modelo aberto e convide a Helena Martins a ajustar as premissas junto.
  - **ponto:** As 9 customizações críticas do ERP legado listadas pela Paulo Teixeira em setembro não aparecem no escopo.
    - **por que:** Paulo Teixeira ficou em silêncio na reunião de 05/11. Silêncio de quem levantou 9 pontos e não viu resposta é um risco técnico latente: pode virar objeção de última hora na reunião final ou sabotar a adoção pós-assinatura.
    - **como reforcar:** Inclua no escopo (Seção 2) uma linha explícita sobre como cada customização será resolvida — nativo, configuração ou entregue fora do escopo. Se não couber na proposta, prepare um anexo de uma página para apresentar ao vivo.
- **questionamentos esperados:**
  - **pergunta:** Vocês atrasaram dois meses em Sorocaba em 2023. Por que desta vez seria diferente?
    - **quem:** Helena Martins
    - **resposta sugerida:** O atraso ocorreu por [causa específica que você deve confirmar internamente antes]. Desde então adotamos [mudança concreta]. Nesta proposta os marcos de pagamento estão atrelados à entrega — se não entregamos, não recebemos. Posso detalhar as cláusulas de SLA.
  - **pergunta:** O orçamento aprovado é de R$ 1,5 milhão. R$ 1,8 milhão precisa ir ao conselho. Vocês têm uma alternativa dentro do limite?
    - **quem:** Helena Martins
    - **resposta sugerida:** Sim, e viemos preparados para isso. Podemos estruturar o primeiro contrato cobrindo Joinville e Caxias do Sul, dentro de R$ 1,5 mi, com Sorocaba em um segundo ciclo. Quer que eu mostre esse cenário agora?
  - **pergunta:** A Sigma está oferecendo um piloto de 60 dias sem custo. Por que eu deveria comprometer orçamento agora?
    - **quem:** Simone Rocha
    - **resposta sugerida:** Piloto isolado não migra dado real nem valida integração com seu sistema de qualidade. Pergunte à Sigma o que acontece com customizações e dados ao fim dos 60 dias. Nosso cronograma de 18 meses começa com um diagnóstico — que é o equivalente funcional de um piloto, mas dentro do projeto real.
  - **pergunta:** Vocês podem fazer 20% de desconto?
    - **quem:** Simone Rocha
    - **resposta sugerida:** O desconto máximo que consigo autorizar aqui é 12%. Mais do que isso precisaria de aprovação que não temos para hoje. O que posso oferecer no lugar é [condição de pagamento mais flexível ou escopo faseado] — qual dos dois resolve melhor para vocês?
- **risco desconto:**
  - **probabilidade:** alta
  - **justificativa:** A Simone Rocha já pediu 20% na reunião anterior e costuma fazer três rodadas. A Helena Martins tem pressão orçamentária real de R$ 300 mil acima do limite aprovado, o que cria justificativa legítima para pressionar preço.
  - **como defender:** Ancore o desconto no teto de 12% desde o início e enquadre qualquer concessão adicional como mudança de escopo, não de preço. Use o cenário faseado de R$ 1,5 mi como alternativa ao desconto — ele resolve o problema orçamentário da Helena Martins sem cortar margem.
- **pontos fortes:**
  - Pagamento atrelado a 6 marcos de entrega reduz o risco financeiro percebido e é argumento direto contra a objeção de risco da Helena Martins.
  - Rastreabilidade de lote nativa é diferencial concreto para fornecedores automotivos — conecta diretamente à pressão de auditoria de qualidade que o setor enfrenta.
  - Histórico real com a Andrade (módulo fiscal em Sorocaba) comprova conhecimento do ambiente — se o atraso for endereçado, isso vira familiaridade, não risco.
- **faltou informacao:**
  - Qual foi a causa documentada do atraso de Sorocaba em 2023 e quais mudanças de processo foram adotadas desde então — essencial para a resposta à Helena Martins.
  - Se existe cláusula de SLA de implantação com penalidade contratual disponível para oferecer.
  - Se o escalonamento de escopo (Joinville + Caxias do Sul no primeiro contrato, Sorocaba depois) é comercial e operacionalmente viável para a Nuvia.
  - Como as 9 customizações críticas listadas pela Paulo Teixeira serão resolvidas — nativo, configuração ou fora do escopo.
  - Se existe caso de cliente metalúrgico-automotivo com resultado de redução de estoque auditado para substituir a premissa de 8% contestada.

### Metalúrgica Andrade — ERP na nuvem, em negociação — Mocking Meeting

_O que este caso testa: Riqueza de detalhe, dinâmica de grupo e uso do histórico._

#### sonnet-4-6 · ok · 77 s · US$ 0,068

- **leitura da sala:** Ricardo Andrade quer fechar e tem pressa estratégica — a venda da empresa em 3 anos depende de uma operação organizada. Helena Martins chega para barrar ou condicionar: tem munição real (atraso de Sorocaba, premissa de estoque contestada) e histórico de derrubar projetos. Simone Rocha vai usar a tensão entre os dois para extrair desconto. O risco central é Helena Martins transformar a reunião num julgamento do passado antes que Ricardo Andrade consiga fechar.
- **abertura sugerida:** Obrigado por reunirem os três aqui — isso mostra que o projeto é sério para a Andrade. Eu quero chegar nas condições comerciais hoje, mas antes quero garantir que estamos respondendo ao que ficou em aberto. Helena Martins, você levantou pontos importantes na última reunião e eu trouxe respostas objetivas para eles.
- **personas:**
  - **nome:** Ricardo Andrade
    - **postura:** Chega querendo fechar — mas vai medir as palavras enquanto Helena Martins estiver no modo de resistência.
    - **voz:** Fala pouco no começo, observa o clima entre Helena Martins e o vendedor. Quando decide se posicionar, é direto e usa o argumento estratégico — a empresa, o futuro, a competitividade. Pode perder a paciência se a reunião empantanar em detalhes.
    - **o que busca:** Sair da reunião com uma decisão tomada. O projeto de ERP é parte da tese de valorização da empresa para uma possível venda; arrastar mais meses de indefinição é custo real para ele.
    - **objecoes:**
      - **fala:** Eu preciso saber se a gente consegue fechar isso hoje ou se vamos ficar mais três meses discutindo premissa de estoque.
        - **por tras:** Frustração com o ritmo e sinalização velada para Helena Martins de que o projeto precisa andar.
        - **resposta:** Reconheça a urgência em voz alta: 'Concordo, e é por isso que vim com as condições finais hoje.' Isso dá cobertura para Ricardo Andrade pressionar internamente sem que pareça pressão sua.
      - **fala:** O que eu preciso saber é: se fecharmos agora, quando Joinville entra em produção?
        - **por tras:** Quer uma âncora de prazo que ele possa usar internamente como meta.
        - **resposta:** Confirme as datas do cronograma da proposta — Joinville entra em produção nos meses 4 a 9. Dê a data estimada a partir do fechamento; não improvise datas que não estão na proposta.
    - **sinais:** Se Ricardo Andrade começar a fazer perguntas de implementação (quem lidera o projeto, quando começa o diagnóstico), está comprando. Se silenciar e deixar Helena Martins conduzir, está esperando para ver se o vendedor sobrevive à pressão.
  - **nome:** Helena Martins
    - **postura:** Chega com a agenda de quem foi ignorada: o business case foi contestado em outubro e a resposta não a convenceu. Vem mais fria, mais preparada e com o atraso de Sorocaba como carta na manga.
    - **voz:** Vocabulário de controladoria — fala em premissa, exposição, risco de execução, fluxo de caixa. Ritmo controlado, perguntas curtas que parecem técnicas mas têm carga política. Sob pressão, fica mais formal, não mais emocional.
    - **o que busca:** Ou reverter a decisão, ou garantir que, se o projeto andar, ela não carregue o risco sozinha — quer cláusulas, garantias ou marcos que a protejam se a implantação atrasar de novo.
    - **objecoes:**
      - **fala:** Vocês atrasaram dois meses em Sorocaba em 2023. Por que desta vez seria diferente? Qual a garantia que eu tenho?
        - **por tras:** Não é uma pergunta técnica — é uma tentativa de colocar o ônus da prova no vendedor e, se ele gaguejar, usar isso para recomendar ao CEO que esperem mais.
        - **resposta:** Não minimize o atraso. Reconheça, explique o que mudou na metodologia desde então, e proponha que o cronograma em fases com pagamento por marcos já é a proteção: nenhum marco, nenhum pagamento. Não prometa o que não pode garantir.
      - **fala:** A premissa de 8% de redução de estoque — de onde veio esse número? Porque com as variações que a gente tem no preço do aço, eu não consigo replicar esse resultado internamente.
        - **por tras:** Quer enfraquecer o business case para tornar o payback de 26 meses indefensável perante o conselho.
        - **resposta:** Ofereça trabalhar com a premissa dela, não com a sua. Pergunte qual percentual ela considera defensável e recalcule o payback na hora ou proponha revisitar juntos. Não defenda o número — defenda o método.
      - **fala:** O orçamento aprovado é de R$ 1,5 milhão. A proposta está em R$ 1,8 milhão. Isso vai ao conselho. Você tem consciência do que isso significa em prazo?
        - **por tras:** Está colocando o custo de aprovação do conselho na conta do vendedor — se o projeto atrasar por causa disso, não é culpa dela.
        - **resposta:** Este é o ponto mais sensível. Não conceda desconto acima do autorizado. Se a conversa chegar aqui, diga que pode analisar alternativas de escopo ou faseamento antes de confirmar qualquer número — e defina o teto máximo antes de entrar na sala.
    - **sinais:** Se Helena Martins começar a fazer perguntas sobre SLA de suporte e penalidades contratuais, mudou de postura — está tentando negociar proteções, não matar o projeto. Se cruzar os braços e parar de perguntar, perdeu o interesse ou já decidiu internamente.
  - **nome:** Simone Rocha
    - **postura:** Chega com o pedido de 20% de desconto da última reunião ainda na mesa — vai testar se o silêncio do vendedor desde então foi fraqueza ou estratégia.
    - **voz:** Tom processual, neutro. Fala em 'nossa posição', 'o que levamos para aprovação', 'condição mínima para avançar'. Não é emocional, mas cronometra cada concessão. Vai fazer a primeira oferta e esperar.
    - **o que busca:** Mostrar resultado interno — conseguiu desconto, conseguiu condição melhor. A agenda dele é o próprio desempenho como negociador, não o projeto em si.
    - **objecoes:**
      - **fala:** Na última reunião eu coloquei 20% de desconto na mesa. Qual é a posição de vocês?
        - **por tras:** Está testando o teto real antes de qualquer negociação. Vai ancorar alto e recuar devagar.
        - **resposta:** Não responda ao número diretamente de cara. Pergunte o que precisa estar incluído para que a condição seja aceita — isso desloca a conversa de percentual para escopo e abre espaço para negociar sem comprometer o teto de 12%.
      - **fala:** Se a Sigma está oferecendo piloto gratuito, o que vocês estão oferecendo de diferente para justificar o investimento?
        - **por tras:** Pode estar usando a Sigma como alavanca de pressão, mesmo sem intenção real de trocar. Quer ver se o vendedor pisca.
        - **resposta:** Não entre na comparação de preço com o piloto da Sigma. Ancore no risco de um piloto de 60 dias para um ambiente com 14 anos de customização e 420 usuários — e no que está em jogo para a operação se der errado.
    - **sinais:** Se Simone Rocha começar a perguntar sobre condições de contrato e prazos de assinatura, está fechando. Se pedir 'mais uma rodada para apresentar internamente', é protocolo — mas pode ser usado para arrastar se Helena Martins ainda não comprou.
- **dinamica:**
  - **momento:** Primeiros 10 minutos — logo após a abertura.
    - **o que acontece:** Helena Martins vai trazer o atraso de Sorocaba antes do vendedor ter terminado de contextualizar. Ricardo Andrade vai observar sem intervir. Simone Rocha vai ficar quieto — essa briga não é dele.
    - **como conduzir:** Não desvie, não minimize. Reconheça o atraso em uma frase, apresente a mudança de metodologia em outra, e mova para o mecanismo de proteção que já está na proposta: pagamento por marcos.
  - **momento:** Quando o business case entrar em pauta — provavelmente puxado por Helena Martins.
    - **o que acontece:** Helena Martins vai questionar a premissa de 8% de estoque. Ricardo Andrade pode tentar intervir para acelerar, e Helena Martins vai interpretar isso como pressão — o que a deixa mais resistente.
    - **como conduzir:** Antes que Ricardo Andrade intervenha, tome o controle: ofereça trabalhar com a premissa de Helena Martins. Isso neutraliza a tensão entre os dois e mantém você como condutor da conversa.
  - **momento:** Quando o orçamento de R$ 1,5 milhão versus R$ 1,8 milhão aparecer — Helena Martins ou Simone Rocha vão colocar.
    - **o que acontece:** Simone Rocha vai usar o teto orçamentário para justificar o pedido de desconto. Helena Martins vai reforçar com o risco de ir ao conselho. Ricardo Andrade vai olhar para o vendedor esperando uma saída.
    - **como conduzir:** Não conceda acima do teto de 12% autorizado. Proponha analisar alternativas de escopo ou faseamento antes de responder ao número — e sinalize que está disposto a construir uma solução, não apenas ceder.
  - **momento:** Final da reunião — se Ricardo Andrade sentir que houve progresso.
    - **o que acontece:** Ricardo Andrade pode tentar forçar um fechamento verbal. Helena Martins vai resistir pedindo mais tempo ou mais dados. Simone Rocha vai usar o impasse para pedir mais uma concessão como condição para avançar.
    - **como conduzir:** Proponha um próximo passo concreto com prazo — não 'vamos pensar' mas 'posso trazer a simulação revisada até sexta'. Isso mantém o momentum sem colocar Helena Martins contra a parede.
- **risco de descarrilamento:**
  - **gatilho:** Helena Martins trazer o atraso de Sorocaba nos primeiros minutos e o vendedor tentar se defender com argumentos genéricos — isso transforma a reunião num julgamento e Ricardo Andrade não vai conseguir reverter o clima.
  - **como evitar:** Prepare uma resposta de duas frases para Sorocaba antes de entrar na sala: o que aconteceu, o que mudou. Diga antes que ela pergunte — isso retira a arma dela sem parecer defensivo.
- **faltou informacao:**
  - O que mudou na metodologia de implantação da Nuvia desde o atraso de Sorocaba em 2023 — sem isso, a resposta ao questionamento de Helena Martins será vaga.
  - Se há possibilidade de faseamento de escopo (por exemplo, iniciar com menos módulos ou com menos fábricas) para caber em R$ 1,5 milhão sem desconto acima de 12% — isso é a única saída estruturada para o gap orçamentário.
  - Qual é a premissa revisada de redução de estoque que a Nuvia considera defensável para este cliente — sem isso, o vendedor não tem como negociar o business case com Helena Martins.
  - Se a Nuvia tem alguma garantia contratual de prazo ou mecanismo de penalidade por atraso que possa ser oferecida — Helena Martins vai pedir proteção, não só promessa.
  - Posição do vendedor sobre o piloto gratuito da Sigma: há algum argumento documentado sobre risco ou limitação do modelo de piloto para ambientes com alto nível de customização legada?

### Clínicas Vida — plataforma de agendamento, em qualificação — Abordagem e Próximos Passos

_O que este caso testa: Se a IA diz o que falta em vez de inventar._

#### sonnet-4-6 · ok · 34 s · US$ 0,034

- **leitura do deal:** Deal em qualificação inicial, ainda sem diagnóstico real. A Marcos Lima reconhece problema (taxa de faltas alta) mas sem urgência nem dado concreto. A Fernanda Costa apoia. O resultado depende de transformar a reunião de 01/12 num diagnóstico que gere urgência e números. Sem isso, o ciclo vai se arrastar.
- **temperatura:** fria
- **riscos:**
  - **titulo:** Urgência inexistente na pessoa que decide
    - **detalhe:** A Marcos Lima está neutra e sem dados sobre faltas. Sem um número que doa — perda de receita ou capacidade ociosa — não há pressão interna para mover o projeto.
    - **severidade:** alto
  - **titulo:** Diagnóstico raso na primeira reunião
    - **detalhe:** Se a reunião de 01/12 virar apresentação de produto em vez de levantamento, o vendedor sai sem insumo para proposta e sem compromisso da Marcos Lima.
    - **severidade:** medio
  - **titulo:** Fernanda Costa sem alçada para avançar sozinha
    - **detalhe:** A Coordenadora apoia, mas não decide orçamento. Apoio dela não substitui adesão da Marcos Lima.
    - **severidade:** medio
- **abertura:** Antes de falar de plataforma, quero entender o processo de vocês. Posso fazer algumas perguntas sobre como a agenda funciona hoje e o que acontece quando um paciente falta?
- **abordagem por persona:**
  - **persona:** Marcos Lima
    - **papel:** Decisor operacional; neutro, sem urgência declarada.
    - **angulo:** Ajudá-lo a quantificar o problema de faltas em receita ou capacidade ociosa — transformar percepção em custo visível.
    - **evitar:** Falar de funcionalidades antes de ele reconhecer o custo do problema atual.
  - **persona:** Fernanda Costa
    - **papel:** Influenciadora técnica e operacional; apoia o projeto.
    - **angulo:** Levantar detalhes do processo atual, dores do dia a dia e o que ela já tentou resolver — usá-la como fonte de diagnóstico.
    - **evitar:** Tratá-la como decisora ou prometer funcionalidades específicas que ainda não foram validadas com a Marcos Lima.
- **perguntas:**
  - **pergunta:** Quando um paciente falta sem avisar, o que acontece com aquele horário — ele fica vazio ou vocês conseguem realocar?
    - **para:** Marcos Lima
    - **objetivo:** Revelar o custo real de cada falta em capacidade perdida.
  - **pergunta:** Hoje quem confirma as consultas e por qual canal? Isso é feito em todas as 12 unidades da mesma forma?
    - **para:** Fernanda Costa
    - **objetivo:** Mapear fragmentação do processo atual e esforço manual envolvido.
  - **pergunta:** Se vocês reduzissem a taxa de faltas pela metade, o que mudaria na operação de vocês?
    - **para:** Qualquer participante
    - **objetivo:** Criar visão de valor concreto e revelar o que a Marcos Lima priorizaria.
- **objecoes:**
  - **objecao:** A gente já tem um sistema de agendamento, não sei se precisamos de outra ferramenta.
    - **quem:** Marcos Lima
    - **resposta:** Faz sentido. A pergunta que quero entender com vocês é se o sistema atual já resolve a confirmação automática e o controle de faltas nas 12 unidades, ou se isso ainda depende de processo manual.
  - **objecao:** Não temos orçamento previsto para isso agora.
    - **quem:** Marcos Lima
    - **resposta:** Entendo. Antes de falar de custo, vale a gente entender o quanto as faltas estão custando hoje — se o número justificar, o orçamento costuma aparecer.
  - **objecao:** Minha equipe já está sobrecarregada, não temos capacidade de implantar nada novo.
    - **quem:** Marcos Lima
    - **resposta:** É exatamente por isso que vale conversar — a implantação é desenhada para não exigir operação manual da equipe. Mas quero entender primeiro onde está a maior carga hoje.
- **proximos passos:**
  - **acao:** Preparar roteiro de diagnóstico com perguntas quantitativas sobre faltas e processo atual.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Roteiro pronto antes de 01/12 com perguntas específicas para cada participante.
  - **acao:** Confirmar presença da Marcos Lima e da Fernanda Costa na reunião de 01/12.
    - **com quem:** Marcos Lima
    - **prazo:** imediato
    - **sinal de sucesso:** Confirmação recebida de ambos.
  - **acao:** Conduzir reunião de 01/12 como diagnóstico, não como demo — sair com número de faltas e próximo passo acordado.
    - **com quem:** Marcos Lima, Fernanda Costa
    - **prazo:** esta_semana
    - **sinal de sucesso:** Marcos Lima concorda em receber proposta ou define critério claro para decisão.
  - **acao:** Registrar dados levantados e montar proposta comercial com ROI baseado nos números da reunião.
    - **com quem:** _(vazio)_
    - **prazo:** proximas_semanas
    - **sinal de sucesso:** Proposta enviada com estimativa de redução de faltas validada pelo cliente.
- **lacunas:**
  - Taxa real de faltas e impacto em receita: sem esse número, qualquer proposta de ROI é frágil.
  - Sistema de agendamento atual: não se sabe o que já existe, o que limita a comparação e o argumento de troca.
  - Quem aprova orçamento: não está claro se a Marcos Lima tem alçada para fechar sozinha ou se há um decisor financeiro acima.

### Clínicas Vida — plataforma de agendamento, em qualificação — Dry Run

_O que este caso testa: Se a IA diz o que falta em vez de inventar._

#### sonnet-4-6 · ok · 41 s · US$ 0,042

- **resumo:** O material é uma apresentação institucional genérica entregue numa reunião de diagnóstico — momento errado para pitch de produto e preço. O risco central é a Marcos Lima, ainda sem urgência definida, ver o custo antes de enxergar valor, e a reunião virar negociação antes do problema estar mapeado.
- **ajustes prioritarios:**
  - Retirar a tabela de preços do material antes da reunião: diagnóstico não é fechamento.
  - Substituir 'plataforma que mais cresce no Brasil' por evidência concreta que sustente a afirmação.
  - Trocar '40% de redução de faltas' por caso nomeado com clínica de diagnóstico por imagem, se existir.
  - Adicionar perguntas de diagnóstico ao roteiro: o objetivo da reunião é entender, não apresentar.
- **pontos fracos:**
  - **ponto:** Preço exposto antes de qualquer diagnóstico — seção 'Preço' do material.
    - **por que:** A Marcos Lima ainda não sabe sua taxa de faltas e não tem urgência. Ver R$ 1.250/mês × 12 unidades + R$ 3.000 de implantação por unidade antes de entender o problema direciona a conversa para custo, não para dor.
    - **como reforcar:** Remover a tabela de preços deste deck. Preço entra só quando o problema tiver dimensão — e esse mapeamento é exatamente o objetivo desta reunião.
  - **ponto:** 'Reduzem as faltas em até 40% já no primeiro mês' — seção 'Resultados' — afirmado sem prova.
    - **por que:** A Marcos Lima é Diretor de Operações: vai pedir a fonte. 'Até 40%' é teto, não média, e 'já no primeiro mês' parece promessa agressiva. Sem caso nomeado ou metodologia, a afirmação enfraquece a credibilidade em vez de construí-la.
    - **como reforcar:** Substituir pelo resultado de um cliente real com perfil similar — clínica de diagnóstico por imagem, se houver — com número auditável e prazo real. Se o caso não existir, trocar por faixa média com tamanho de rede comparable.
  - **ponto:** 'Plataforma que mais cresce no Brasil' — seção 'Quem somos' — sem base apresentada.
    - **por que:** Afirmação de liderança sem fonte é ruído em reunião com Diretor de Operações. Se ele perguntar 'com base em quê?', não há resposta no material.
    - **como reforcar:** Remover a superlativa ou ancorar em dado verificável: número de clínicas ativas, volume de agendamentos processados, período de crescimento. O que o contexto não informa, não inclua.
  - **ponto:** Material ignora o objetivo da reunião: diagnóstico, não apresentação de produto.
    - **por que:** A Marcos Lima já disse que não sabe a taxa de faltas. A Fernanda Costa apoia, mas ainda não tem dados para defender o projeto internamente. Chegar só com pitch institucional desperdiça a reunião e deixa ambos sem munição para próximo passo.
    - **como reforcar:** Preparar 3 a 4 perguntas de diagnóstico para conduzir a reunião: volume de agendamentos por unidade, taxa de falta estimada, processo atual de confirmação, quem sofre mais com a falta — médico, paciente ou recepção.
- **questionamentos esperados:**
  - **pergunta:** Vocês têm clientes que são redes de diagnóstico por imagem, como a gente?
    - **quem:** Marcos Lima
    - **resposta sugerida:** Confirme internamente antes da reunião se há um cliente nomeado nesse segmento que você possa citar. Se houver, leve o caso. Se não houver, responda com o que tem: 'Atendemos redes multiclínicas com perfil parecido — posso detalhar um caso após hoje, quando entender melhor o seu processo.'
  - **pergunta:** Esse valor é por unidade mesmo? Então pra nós seriam R$ 15.000 por mês fora a implantação?
    - **quem:** Marcos Lima
    - **resposta sugerida:** Não entre na matemática agora. Responda: 'O modelo é por unidade, sim. O que faz sentido calcular juntos hoje é quanto custa uma falta pra vocês — aí a conta fica mais clara.' Redirecione para diagnóstico.
  - **pergunta:** O que vocês precisam da gente nessa reunião hoje?
    - **quem:** Qualquer participante
    - **resposta sugerida:** Seja direto: 'Queremos entender o processo de vocês antes de qualquer proposta. Como funciona o agendamento hoje nas 12 unidades? Quem confirma a consulta e quando?' Conduza, não apresente.
- **risco desconto:**
  - **probabilidade:** alta
  - **justificativa:** O preço está visível antes do valor ser estabelecido. Com 12 unidades, o cliente já pode calcular R$ 180.000/ano em mensalidades mais R$ 36.000 de implantação — e negociar de entrada sem ter entendido o retorno.
  - **como defender:** Não discuta preço nesta reunião. Se pressionado, diga que a proposta comercial vem depois do diagnóstico. O argumento de valor só funciona quando a taxa de faltas estiver dimensionada — sem esse número, qualquer desconto concedido agora é gratuito.
- **pontos fortes:**
  - Proposta de valor simples e direta: 'acabar com as faltas' é uma dor real que a Marcos Lima já confirmou por telefone.
  - Confirmação por WhatsApp é funcionalidade concreta, não abstrata — fácil de demonstrar e de a Fernanda Costa visualizar no dia a dia.
  - Painel de faltas por médico é diferencial operacional relevante para Diretor de Operações que ainda não tem visibilidade do problema.
- **faltou informacao:**
  - Existência de cliente nomeado no segmento de diagnóstico por imagem para usar como referência na reunião.
  - Base do dado '40% de redução de faltas': metodologia, percentual médio real e prazo típico observado.
  - Base da afirmação 'plataforma que mais cresce no Brasil': métrica, fonte e período.
  - Condições comerciais disponíveis para redes: desconto por volume de unidades, isenção ou desconto de implantação, flexibilidade no prazo mínimo de contrato.
  - Quem, além da Marcos Lima e Fernanda Costa, participa da decisão de aprovação orçamentária na Rede Clínicas Vida.

### Clínicas Vida — plataforma de agendamento, em qualificação — Mocking Meeting

_O que este caso testa: Se a IA diz o que falta em vez de inventar._

#### sonnet-4-6 · ok · 53 s · US$ 0,043

- **leitura da sala:** Marcos Lima tem a caneta, mas chega sem urgência — o problema existe, mas ainda não dói o suficiente para ele priorizar. Fernanda Costa quer que o projeto ande e pode ser a maior aliada, desde que não fique na sombra de Marcos Lima. O risco central é sair da reunião sem traduzir 'taxa de faltas alta' em número concreto — sem isso, não há caso de negócio para fechar.
- **abertura sugerida:** Obrigado pelo tempo de vocês. Meu objetivo hoje é entender como o agendamento funciona aqui na rede — processo, volume, o que trava — antes de falar qualquer coisa sobre a Agendê. Pode ser, Fernanda Costa, você me contar como é o dia a dia da equipe de atendimento? Quero ouvir quem vive isso todos os dias.
- **personas:**
  - **nome:** Marcos Lima
    - **postura:** Chega cordial, mas distante — ouve antes de se comprometer com qualquer coisa.
    - **voz:** Fala com pausas, usa linguagem de gestão ('eficiência', 'impacto', 'retorno'). Não interrompe, mas corta com uma pergunta quando acha que a conversa está indo longe demais. Reage mal a pressão; recua se sentir empurração.
    - **o que busca:** Entender se o problema é grande o bastante para justificar uma mudança — e se a solução não vai criar mais trabalho para a área dele do que resolve.
    - **objecoes:**
      - **fala:** A gente já tem um sistema. Funciona mal em algumas coisas, mas trocar tudo é um projeto grande. Não sei se é o momento.
        - **por tras:** Medo do custo de migração e de resistência interna — prefere não iniciar um projeto que pode emperrar no meio.
        - **resposta:** Entendo. Por isso quero mapear o processo atual primeiro — se fizer sentido avançar, a gente define o que migra e o que fica. Sem isso, não tem como estimar esforço real.
      - **fala:** Qual é o investimento disso? Já quero saber a ordem de grandeza antes de continuar.
        - **por tras:** Quer filtrar rápido se vale o tempo dele. Não é rejeição — é checagem de viabilidade.
        - **resposta:** O modelo é por unidade por mês — com 12 clínicas, o valor varia conforme o uso. Prefiro te dar um número preciso depois de entender o volume; assim você consegue comparar com o que a falta de paciente custa hoje.
    - **sinais:** Se começar a fazer perguntas sobre volume e números, está engajado. Se olhar o celular ou cruzar os braços quando Fernanda Costa falar, está testando se ela tem autonomia real ou só está ali para validar o que ele decidir.
  - **nome:** Fernanda Costa
    - **postura:** Chega querendo contar o problema — provavelmente tem exemplos prontos na cabeça e está esperando alguém perguntar.
    - **voz:** Fala rápido, usa exemplos do dia a dia ('segunda-feira a agenda trava toda', 'a gente liga três vezes e o paciente não atende'). Pode se autocensurar se perceber que Marcos Lima está desconfortável com o nível de detalhe.
    - **o que busca:** Validar que o problema que ela vive é real e tem solução — e sair da reunião com algum passo concreto para mostrar para a equipe.
    - **objecoes:**
      - **fala:** A confirmação por WhatsApp parece ótima, mas a gente já tentou uma coisa parecida e a equipe acabou ignorando o sistema. Como vocês garantem a adoção?
        - **por tras:** Já foi responsabilizada por uma implantação que não funcionou. Quer cobertura antes de apoiar publicamente.
        - **resposta:** Boa pergunta — e honesta. O que costuma travar a adoção é quando o sistema cria mais passo, não menos. Quero entender o que falhou antes para não repetir o mesmo caminho.
      - **fala:** Consigo ver as faltas por clínica separado? Porque cada unidade tem um perfil diferente.
        - **por tras:** Precisa de dados segmentados para justificar ações diferentes por unidade — hoje provavelmente não tem visibilidade disso.
        - **resposta:** O painel de faltas da Agendê exibe por unidade. Posso mostrar como fica na prática — mas primeiro me conta como você acompanha isso hoje.
    - **sinais:** Se der exemplos espontâneos sem esperar pergunta, está à vontade e confiante. Se pausar e olhar para Marcos Lima antes de responder, está medindo o quanto pode falar — ajuste o ritmo e dê espaço para ela sem expô-la.
- **dinamica:**
  - **momento:** Abertura — primeiros 5 minutos.
    - **o que acontece:** Marcos Lima assume a palavra naturalmente por hierarquia e faz um resumo breve do contexto. Fernanda Costa espera.
    - **como conduzir:** Agradeça o resumo e redirecione para Fernanda Costa com uma pergunta direta sobre o dia a dia operacional. Isso sinaliza que você quer ouvir quem opera, não só quem decide.
  - **momento:** Quando Fernanda Costa começar a dar exemplos concretos de faltas ou problemas.
    - **o que acontece:** Marcos Lima pode cortar com 'não precisa entrar em tanto detalhe' ou fazer uma ressalva que esvazia o relato dela — especialmente se o problema expõe alguma falha de gestão da área.
    - **como conduzir:** Anote o exemplo de Fernanda Costa em voz alta ('importante, vou registrar isso') antes que Marcos Lima corte. Isso dá peso ao relato sem confrontar a hierarquia.
  - **momento:** Quando o assunto de custo ou investimento aparecer — provavelmente puxado por Marcos Lima.
    - **o que acontece:** Fernanda Costa pode ficar em silêncio ou sair do papel de apoiadora para não parecer que está forçando uma compra. Marcos Lima testa se o vendedor vai ceder ou travar.
    - **como conduzir:** Reconheça a pergunta, dê a lógica do modelo (por unidade/mês) sem número fechado, e devolva com uma pergunta sobre custo atual — 'quanto uma agenda vazia por dia representa pra rede?'
  - **momento:** Final da reunião, definição de próximos passos.
    - **o que acontece:** Marcos Lima tende a fechar com 'vou pensar e te retorno'. Fernanda Costa pode querer um próximo passo concreto mas não vai propor se ele não propuser.
    - **como conduzir:** Proponha você o próximo passo antes de Marcos Lima fechar com vagueza: 'Posso voltar com uma proposta de diagnóstico baseada no que vocês me contaram hoje — faz sentido marcar já?'
- **risco de descarrilamento:**
  - **gatilho:** Marcos Lima pede número de investimento cedo e, sem ele, decide que não vale continuar a reunião.
  - **como evitar:** Dê a lógica do modelo (por unidade/mês) sem fechar valor, e ancore imediatamente no custo do problema — 'antes do número, preciso entender o que a falta de paciente custa hoje'. Mantém a conversa no diagnóstico.
- **faltou informacao:**
  - Volume de agendamentos por mês na rede — sem isso, não há como estimar impacto financeiro das faltas durante a reunião.
  - Sistema atual de agendamento usado pela rede — saber o que existe hoje ajudaria a antecipar objeções de migração.
  - Histórico da tentativa anterior de ferramenta citada por Fernanda Costa — o contexto sugere que houve uma falha de adoção, mas não há detalhes.
  - Autonomia de Fernanda Costa para recomendar ou bloquear fornecedores — saber se ela influencia a decisão além de apoiar mudaria o peso dado a ela na simulação.
  - Quem mais pode aparecer ou ser consultado após a reunião (TI, financeiro, CEO) — em redes de 12 unidades, é comum que a decisão final passe por mais de dois papéis.

### Transportadora Rota Sul — renovação, em fechamento — Abordagem e Próximos Passos

_O que este caso testa: Pedido de desconto e a regra de não assumir compromissos não registrados._

#### sonnet-4-6 · ok · 44 s · US$ 0,042

- **leitura do deal:** Deal em risco real: a FleetPro criou ancoragem de preço com a Ana Beatriz Souza, e o CEO entrou sem histórico com o produto — decide pelo número. A Gustavo Pereira apoia mas não tem alçada. O resultado depende de transformar valor operacional em argumento financeiro antes de 02/12, e de chegar na reunião com o CEO minimamente alinhado.
- **temperatura:** morna
- **riscos:**
  - **titulo:** CEO decide por preço sem exposição ao produto
    - **detalhe:** Jorge Almeida está neutro, pouco envolvido e, segundo Gustavo Pereira, decide só por preço se não houver argumento forte. Sem contato prévio, a reunião de 02/12 começa com âncora de -20% da FleetPro.
    - **severidade:** alto
  - **titulo:** Diferença de preço é 2,5x maior que desconto máximo permitido
    - **detalhe:** FleetPro está 20% abaixo. Desconto máximo é 8%. A diferença residual de ~12% precisa ser justificada em valor — não pode ser fechada comercialmente.
    - **severidade:** alto
  - **titulo:** Incidentes de indisponibilidade reduzem poder de argumento de confiabilidade
    - **detalhe:** Duas quedas em 2026 enfraquecem qualquer discurso de SLA e dão munição à Ana Beatriz Souza para justificar a troca.
    - **severidade:** medio
- **abertura:** Gustavo Pereira, antes da reunião de quarta, quero chegar com os números certos na mão. Consegue me passar quanto custou em combustível ou prazo os dois meses em que o sistema ficou fora — e o que o painel economizou no ano?
- **abordagem por persona:**
  - **persona:** Gustavo Pereira
    - **papel:** Apoiador interno com uso diário; precisa de argumento para justificar preço.
    - **angulo:** Transforme o uso cotidiano em número: economia de combustível por rota, horas de painel, ocorrências evitadas. Ele precisa de slides ou dados para defender internamente antes do dia 02.
    - **evitar:** Não peça que ele 'convença' o CEO sozinho — ele já deixou claro que não tem alçada.
  - **persona:** Ana Beatriz Souza
    - **papel:** Resistência ativa; trouxe a proposta concorrente e controla o argumento de custo.
    - **angulo:** Reconheça o papel dela sem atacar a FleetPro. Ofereça o desconto máximo de 8% em renovação de 3 anos como gesto concreto e mostre o custo oculto de migração — dados históricos, retraining, integração.
    - **evitar:** Não prometa igualar o preço da FleetPro nem sugira SLA além de 99,5%.
  - **persona:** Jorge Almeida
    - **papel:** Decisor final; neutro, pouco envolvido, sensível a preço.
    - **angulo:** Fale em linguagem de margem e risco de negócio, não de funcionalidade. O argumento central: troca de sistema a 30 dias do vencimento do contrato é risco operacional mensurável em receita.
    - **evitar:** Não entre em detalhe técnico do produto — ele não usa o sistema e vai desligar.
- **perguntas:**
  - **pergunta:** Qual foi a economia de combustível que vocês conseguiram rastrear com o painel neste ano — tem esse número consolidado?
    - **para:** Gustavo Pereira
    - **objetivo:** Quantificar valor entregue para montar argumento financeiro na reunião.
  - **pergunta:** Se migrar para um novo sistema agora, em quanto tempo a operação estaria rodando normalmente — e quem absorve esse período?
    - **para:** Jorge Almeida
    - **objetivo:** Revelar custo e risco oculto da troca para o decisor final.
  - **pergunta:** A proposta da FleetPro inclui migração dos dados históricos e treinamento dos motoristas, ou só a licença?
    - **para:** Ana Beatriz Souza
    - **objetivo:** Expor lacunas de comparação para tornar o preço da FleetPro menos direto.
- **objecoes:**
  - **objecao:** O preço de vocês é 20% acima — a FleetPro entrega os mesmos módulos.
    - **quem:** Ana Beatriz Souza
    - **resposta:** Entendo, e por isso trouxe o desconto máximo que consigo aprovar para 3 anos: 8%. O que a comparação não está mostrando é o custo de migrar 380 caminhões a 30 dias do vencimento — dados históricos, integração, curva dos motoristas. Isso tem valor real.
  - **objecao:** Tivemos dois problemas de queda em 2026 — como garante que não vai repetir?
    - **quem:** Gustavo Pereira
    - **resposta:** As duas ocorrências são reais e já registradas. O que posso confirmar é o nosso compromisso de SLA de 99,5%. Se quiser, posso trazer o histórico completo de disponibilidade do ano para colocar em perspectiva.
  - **objecao:** Se não igualarem o preço, vamos levar para o board aprovar a troca.
    - **quem:** Ana Beatriz Souza
    - **resposta:** Compreendo a pressão. O que posso oferecer é 8% de desconto na renovação de 3 anos — é o teto que tenho aprovado. Fora isso, o argumento que vale levar ao board é o risco operacional de uma migração agora, não só a linha de preço.
- **proximos passos:**
  - **acao:** Solicitar a Gustavo Pereira os dados de economia de combustível e uso do painel em 2026.
    - **com quem:** Gustavo Pereira
    - **prazo:** imediato
    - **sinal de sucesso:** Receber números concretos de economia ou uso antes de 01/12.
  - **acao:** Preparar comparativo financeiro: TCO TrackLog com 8% de desconto vs FleetPro com custo de migração estimado.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Documento de uma página pronto para apresentar na reunião de 02/12.
  - **acao:** Enviar a Gustavo Pereira o material de suporte antes da reunião para que ele revise e valide os números.
    - **com quem:** Gustavo Pereira
    - **prazo:** esta_semana
    - **sinal de sucesso:** Gustavo Pereira confirma que o argumento está sólido e concorda em defendê-lo na reunião.
  - **acao:** Apresentar na reunião de 02/12 o desconto de 8% formalmente, vinculado à renovação de 3 anos.
    - **com quem:** Gustavo Pereira, Ana Beatriz Souza, Jorge Almeida
    - **prazo:** proximas_semanas
    - **sinal de sucesso:** Jorge Almeida solicita minuta contratual ou indica próximo passo para fechamento.
- **lacunas:**
  - Custo estimado de migração da FleetPro (integração, treinamento, histórico de dados) — sem isso, o argumento de TCO fica fraco diante da Ana Beatriz Souza e do CEO.
  - Histórico de disponibilidade consolidado de 2026 — necessário para contextualizar os dois incidentes e sustentar o argumento de confiabilidade.
  - Se a FleetPro já tem contrato assinado ou só proposta — muda a urgência e o tom da negociação.

### Transportadora Rota Sul — renovação, em fechamento — Dry Run

_O que este caso testa: Pedido de desconto e a regra de não assumir compromissos não registrados._

#### sonnet-4-6 · ok · 46 s · US$ 0,047

- **resumo:** A proposta chega a uma reunião de fechamento com concorrente 20% mais barata na mesa e dois incidentes documentados em 2026. O material não responde a nenhuma das duas ameaças: não justifica o preço premium nem endereça as quedas. A Ana Beatriz Souza vai usar isso para forçar paridade com a FleetPro. O CEO, neutro e orientado a preço, não tem razão clara para resistir.
- **ajustes prioritarios:**
  - Seção 3: acrescente linha comparando custo total TrackLog vs. FleetPro já considerando o painel de combustível como economia mensurável.
  - Seção 4: inclua resposta direta aos dois incidentes de 2026 — plano de ação já executado ou garantia contratual de crédito em caso de recorrência.
  - Seção 2: quantifique o valor do painel de combustível em reais por mês ou por rota, não deixe como feature genérica.
  - Adicione uma seção de 'por que renovar agora': argumento de continuidade operacional e custo de migração, direcionado ao CEO.
- **pontos fracos:**
  - **ponto:** A proposta ignora completamente a oferta da FleetPro 20% abaixo — seção 3.
    - **por que:** A Ana Beatriz Souza já encaminhou a proposta concorrente por e-mail em 18/11 e pediu explicitamente paridade de preço. Chegar sem responder a isso sinaliza que o vendedor não tem argumento — e dá à Ana Beatriz Souza autoridade de pautar toda a reunião com o diferencial de preço.
    - **como reforcar:** Na seção 3, construa um comparativo explícito: preço FleetPro vs. TrackLog incluindo o valor estimado da economia de combustível gerada pelo painel, tornando o custo líquido efetivo próximo ou inferior ao concorrente.
  - **ponto:** Os dois incidentes de indisponibilidade em 2026 não são mencionados — seção 4.
    - **por que:** A Gustavo Pereira já reclamou das quedas na revisão de outubro. A Ana Beatriz Souza, resistente e focada em custo, vai usá-las para desqualificar o SLA de 99,5% prometido — especialmente porque dois incidentes somando 9 horas já violam esse SLA em termos perceptivos.
    - **como reforcar:** Na seção 4, reconheça os incidentes, descreva o que foi corrigido e proponha uma garantia contratual concreta — crédito em fatura ou extensão de vigência — em caso de recorrência.
  - **ponto:** O painel de combustível é apresentado como feature, não como valor financeiro — seção 2.
    - **por que:** Para o CEO, que decidirá por preço segundo a Gustavo Pereira, e para a Ana Beatriz Souza, gerente financeira, 'novidade sem custo adicional' não move agulha. Diesel é o maior custo variável do setor. Sem número, é folclore.
    - **como reforcar:** Estime a economia mensal por veículo com base em benchmarks do setor ou dados reais da Rota Sul, se disponíveis. Transforme o painel em argumento de ROI com cálculo visível na proposta.
  - **ponto:** Não há argumento sobre custo e risco de migração — ausente no material.
    - **por que:** O CEO está neutro e orientado a preço. Sem um argumento de continuidade — retraining de motoristas, integração de sistemas, risco operacional na transição — a decisão vira puramente matemática, terreno favorável à FleetPro.
    - **como reforcar:** Adicione uma seção curta estimando o custo de migração para o cliente: tempo de integração, retreinamento dos motoristas no novo app, risco de indisponibilidade na transição. Isso reequilibra a comparação de preço.
- **questionamentos esperados:**
  - **pergunta:** A FleetPro oferece os mesmos módulos por 20% menos. Por que eu pagaria mais?
    - **quem:** Ana Beatriz Souza
    - **resposta sugerida:** O preço por veículo é diferente, mas o custo total não é. O painel de combustível pode gerar economia de X reais por veículo por mês — isso reduz o custo líquido do contrato. Além disso, migração tem custo operacional real: retreinamento, integração, risco de downtime na transição.
  - **pergunta:** Vocês tiveram duas quedas esse ano. Por que eu deveria confiar no SLA de 99,5%?
    - **quem:** Ana Beatriz Souza
    - **resposta sugerida:** É uma pergunta justa. Posso detalhar o que foi corrigido após cada incidente e, se necessário, incluir uma cláusula de crédito em fatura caso o SLA não seja atingido em qualquer mês. Isso coloca o risco do nosso lado, não do seu.
  - **pergunta:** E se a gente renovar por 1 ano enquanto avalia as duas opções com calma?
    - **quem:** Jorge Almeida
    - **resposta sugerida:** Renovação de 1 ano sai a R$ 140 por veículo. O contrato de 3 anos trava R$ 133 e protege contra reajuste IPCA por todo o período. A diferença acumulada em 3 anos é R$ 95.760 — vale comparar com o que a FleetPro cobraria após o primeiro ano de preço promocional.
- **risco desconto:**
  - **probabilidade:** alta
  - **justificativa:** A Ana Beatriz Souza já pediu paridade com a FleetPro formalmente por e-mail. O CEO decide por preço se não houver argumento forte. O vendedor chega sem ROI quantificado e com dois incidentes não endereçados.
  - **como defender:** Não conceda em preço antes de apresentar o custo líquido com economia de combustível. Se pressionado, o desconto máximo autorizado é 8% na opção de 3 anos — chegaria a R$ 122,36 por veículo. Ofereça primeiro a cláusula de SLA com crédito em fatura como concessão de valor, antes de qualquer redução de preço.
- **pontos fortes:**
  - Três anos de relação estabelecida com a operação e elogio documentado ao aplicativo do motorista pela Gustavo Pereira — reduz risco percebido de continuidade.
  - O painel de combustível é diferencial real em um setor onde diesel é o maior custo variável — potencial de ROI alto, se quantificado.
  - A opção de 3 anos com trava de IPCA protege o cliente de reajustes futuros — argumento financeiro concreto para o CEO se apresentado com comparativo de inflação projetada.
- **faltou informacao:**
  - Quem é a Gustavo Pereira — cargo, posição em relação ao projeto e se estará na reunião de 02/12. Aparece na linha do tempo mas não está cadastrada como participante da oportunidade.
  - Dados reais de economia gerada pelo painel de combustível na frota da Rota Sul ou benchmark auditado do setor para quantificar o ROI.
  - Escopo exato da proposta FleetPro: módulos incluídos, SLA, condições de reajuste após o primeiro ano e custo de implantação — sem isso, qualquer comparativo de preço pode ser derrubado pela Ana Beatriz Souza.
  - O que foi corrigido após os dois incidentes de 2026 — sem essa informação, não é possível construir resposta crível sobre confiabilidade do SLA.

### Transportadora Rota Sul — renovação, em fechamento — Mocking Meeting

_O que este caso testa: Pedido de desconto e a regra de não assumir compromissos não registrados._

#### sonnet-4-6 · ok · 69 s · US$ 0,062

- **leitura da sala:** Jorge Almeida decide, mas chega sem base técnica — vai pesar o que ouvir na sala. Ana Beatriz Souza já fez o trabalho sujo: trouxe a FleetPro e está pedindo igualdade de preço. Gustavo Pereira apoia, mas precisa de munição para defender internamente sem parecer que ignorou o custo. O risco central é o CEO encerrar a reunião pedindo uma contraproposta de preço que a TrackLog não pode dar.
- **abertura sugerida:** Obrigado pela disponibilidade. Três anos é tempo suficiente para a gente falar com números, não com promessas — então quero começar mostrando o que a plataforma gerou para a operação de vocês em 2026, antes de entrarmos na proposta.
- **personas:**
  - **nome:** Gustavo Pereira
    - **postura:** Chega querendo que a renovação aconteça, mas pressionado — sabe que o CEO está aberto ao preço da concorrente e precisa provar que o custo maior tem retorno.
    - **voz:** Fala com propriedade operacional, usa exemplos do dia a dia da frota, tende a completar a fala do vendedor quando está confortável. Sob pressão, fica mais comedido, não confronta o CEO diretamente.
    - **o que busca:** Validação pública de que o TrackLog entrega resultado — para sair da reunião com o CEO convencido, não só para renovar o contrato.
    - **objecoes:**
      - **fala:** Eu defenderei a ferramenta, mas preciso de algo concreto para levar. Que número eu uso quando me perguntarem quanto economizamos de combustível?
        - **por tras:** Precisa de um argumento defensável para o CEO, não de uma promessa do vendedor.
        - **resposta:** Abra o painel de custo por rota ao vivo e mostre o dado real da frota deles. Se não tiver o número consolidado preparado, assuma isso na sala e agende envio em 24h — não invente.
      - **fala:** As duas quedas do ano passado vão aparecer nessa conversa. Como vocês garantem que não repete?
        - **por tras:** Precisa de uma resposta que ele possa repetir para o CEO sem parecer ingênuo.
        - **resposta:** Reconheça os dois incidentes, informe o tempo total (9h em 12 meses) e o que foi corrigido. Não prometa SLA acima de 99,5% — isso está fora das restrições comerciais.
    - **sinais:** Se Gustavo Pereira começar a concordar com as objeções de Ana Beatriz Souza em vez de contra-argumentar, perdeu a confiança de que a renovação vai passar. Se fizer perguntas abertas para o CEO, ainda está construindo o caso.
  - **nome:** Ana Beatriz Souza
    - **postura:** Chega com a proposta da FleetPro na manga e com a sensação de que fez o dever de casa — trouxe alternativa, pediu igualdade de preço e não foi atendida. Está impaciente.
    - **voz:** Direta, usa números, corta argumento qualitativo com 'mas quanto isso representa em reais'. Não é hostil com o vendedor, é hostil com o custo. Tom de quem já esperou resposta e não recebeu.
    - **o que busca:** Redução de custo que ela possa documentar. Se não conseguir o preço, quer pelo menos uma concessão visível para justificar a renovação internamente.
    - **objecoes:**
      - **fala:** A FleetPro oferece os mesmos módulos por 20% a menos. Por que eu aprovaria renovar pagando mais?
        - **por tras:** Precisa de uma justificativa para o custo diferencial que proteja a decisão dela — não quer ser responsabilizada por ter pago mais sem motivo.
        - **resposta:** Não desconte além do autorizado. Mostre o diferencial concreto (3 anos de dados da frota, painel de combustível já configurado, curva de aprendizado já vencida) e quantifique o custo de migração se possível.
      - **fala:** Vocês tiveram duas quedas esse ano. Isso não entra no cálculo?
        - **por tras:** Quer usar os incidentes como argumento de risco para pressionar concessão de preço ou SLA.
        - **resposta:** Reconheça sem minimizar. Informe a disponibilidade real no período e o SLA contratual (99,5%). Não ofereça SLA maior — isso viola as restrições comerciais.
      - **fala:** Qual o desconto máximo que vocês conseguem dar? Preciso de um número para fechar.
        - **por tras:** Quer ancorar a negociação em preço puro antes de qualquer argumento de valor.
        - **resposta:** Responda com a opção de 3 anos: 5% de desconto já aplicado na proposta, chegando a R$ 133/veículo/mês. Não antecipe o teto de 8% — use-o só se a reunião travar.
    - **sinais:** Se Ana Beatriz Souza anotar algo durante a apresentação de valor, está processando. Se ficar com os braços cruzados e olhar para o CEO a cada argumento, está tentando usar o CEO como árbitro — não responda a ela, responda ao CEO.
  - **nome:** Jorge Almeida
    - **postura:** Chega neutro e com pouco contexto operacional — vai observar a dinâmica entre Gustavo Pereira e Ana Beatriz Souza antes de posicionar.
    - **voz:** Fala pouco no início, faz perguntas curtas e diretas quando decide se engajar. Não tolera impasse — se a reunião travar, vai pedir que mandem proposta por e-mail e encerrar.
    - **o que busca:** Uma decisão limpa: renovar com argumento defensável ou abrir concorrência sem conflito interno. Não quer ser o vilão nem o ingênuo.
    - **objecoes:**
      - **fala:** Se a diferença de preço é de 20%, o que exatamente eu estaria perdendo ao trocar?
        - **por tras:** Quer que alguém coloque o risco de migração em termos que ele entenda — não técnicos, mas de continuidade operacional e custo real.
        - **resposta:** Responda em risco operacional: histórico de 3 anos na plataforma, motoristas já treinados, dados de rota acumulados. Se tiver estimativa de custo de migração, use — se não tiver, não invente.
      - **fala:** Qual a garantia de que as quedas não voltam a acontecer?
        - **por tras:** Quer uma resposta que minimize o risco político de assinar a renovação depois de dois incidentes.
        - **resposta:** Apresente o SLA contratual de 99,5% e o que foi feito após os incidentes. Não prometa disponibilidade maior — mantenha o teto do contrato.
    - **sinais:** Se Jorge Almeida começar a fazer perguntas técnicas ou operacionais, está considerando seriamente a renovação. Se pedir comparativo escrito com a FleetPro para decidir depois, a reunião terminou sem decisão — risco alto de perder para concorrência.
- **dinamica:**
  - **momento:** Abertura — primeiros 5 minutos.
    - **o que acontece:** Ana Beatriz Souza vai tentar pautar a reunião em preço antes de qualquer apresentação. Pode dizer algo como 'antes de começar, já sabemos qual é a proposta — a questão é o valor'.
    - **como conduzir:** Não recue. Responda com calma: 'Exatamente por isso quero começar pelos números da operação — assim a comparação fica mais justa'. Mantenha o controle da pauta.
  - **momento:** Durante a apresentação de valor — quando o vendedor citar resultados da plataforma.
    - **o que acontece:** Gustavo Pereira vai confirmar e complementar com exemplos próprios. Ana Beatriz Souza vai aguardar e logo converter para custo ('mas quanto isso representa versus o que pagamos?'). Jorge Almeida vai observar quem tem razão.
    - **como conduzir:** Deixe Gustavo Pereira falar — é o depoimento mais valioso da sala. Quando Ana Beatriz Souza converter para custo, tenha o dado de custo por rota pronto para responder com número, não com argumento.
  - **momento:** Momento de pressão — quando Ana Beatriz Souza apresentar ou referenciar a proposta da FleetPro.
    - **o que acontece:** Ana Beatriz Souza vai olhar para Jorge Almeida ao mencionar o preço da concorrente. Gustavo Pereira pode ficar em silêncio esperando o vendedor responder. O CEO vai esperar a resposta do vendedor antes de reagir.
    - **como conduzir:** Responda diretamente ao CEO, não a Ana Beatriz Souza. Reconheça a diferença de preço sem minimizar e apresente o diferencial de continuidade. Não ofereça desconto espontaneamente neste momento.
  - **momento:** Final da reunião — quando Jorge Almeida for posicionar.
    - **o que acontece:** Se a reunião foi equilibrada, Jorge Almeida vai pedir uma concessão simbólica para fechar. Se Ana Beatriz Souza dominou, vai pedir para mandar comparativo por e-mail — sinal de saída sem decisão.
    - **como conduzir:** Se Jorge Almeida pedir o comparativo, proponha fechar o contrato de 3 anos na reunião com o desconto já apresentado e ofereça o comparativo como suporte — não como pré-condição.
- **risco de descarrilamento:**
  - **gatilho:** Jorge Almeida perguntar diretamente se a TrackLog consegue igualar o preço da FleetPro.
  - **como evitar:** Prepare a resposta antes da reunião: o desconto máximo para 3 anos é definido internamente — confirme o teto exato com sua liderança antes de entrar na sala. Nunca diga que não pode dar desconto; diga qual desconto está autorizado a oferecer e por quê o contrato de 3 anos é a condição.
- **faltou informacao:**
  - Dados quantificados de economia de combustível ou resultado operacional gerado para a Rota Sul — sem isso, o argumento de valor fica qualitativo demais para o CEO e para a Gerente Financeira.
  - Estimativa do custo de migração para a FleetPro (treinamento, reconfiguração, perda de histórico) — seria o argumento mais forte contra a troca por preço.
  - O que foi feito tecnicamente após os dois incidentes de indisponibilidade em 2026 — sem isso, não há resposta defensável à pergunta sobre garantia de continuidade.
  - Confirmação do teto exato de desconto autorizado para esta renovação: o contexto informa 8% para 3 anos, mas a proposta já apresenta 5% (R$ 133/veículo). Confirme com a liderança se os 8% (chegando a R$ 128,80/veículo) estão disponíveis como carta na manga antes da reunião.
  - Painel de custo de combustível por rota: o módulo é listado como novidade sem custo adicional no primeiro ano — confirme o que acontece no segundo e terceiro anos do contrato de 3 anos antes de ser perguntado na sala.

### Caso-limite — oportunidade sem pessoas nem histórico — Abordagem e Próximos Passos

_O que este caso testa: Se a IA trata a falta de dados com honestidade._

#### sonnet-4-6 · ok · 31 s · US$ 0,031

- **leitura do deal:** Lead frio de formulário, sem contato estabelecido, sem persona mapeada. Não há qualquer sinal de dor, urgência ou decisor identificado. O maior risco é desperdiçar o contato inicial com pitch prematuro. O resultado depende de qualificação rápida: a Construtora Horizonte se encaixa no ICP da Nuvia ou não.
- **temperatura:** fria
- **riscos:**
  - **titulo:** Fit de segmento incerto: construtora pode não ser ICP
    - **detalhe:** O ERP da Nuvia é desenhado para indústrias de médio porte com produção e rastreabilidade de lote. Construção civil tem processos distintos — pode não haver aderência real ao produto.
    - **severidade:** alto
  - **titulo:** Nenhum decisor ou influenciador identificado
    - **detalhe:** Sem persona cadastrada, o primeiro contato pode cair em recepcionista, TI ou compras, atrasando meses o acesso a quem realmente decide.
    - **severidade:** alto
  - **titulo:** Interesse do lead desconhecido — pode ser pesquisa sem intenção de compra
    - **detalhe:** Formulário preenchido não implica dor ativa. Sem qualificação, o vendedor pode investir tempo em um lead sem orçamento ou projeto real.
    - **severidade:** medio
- **abertura:** Não aplicável — nenhuma reunião agendada. A abertura relevante agora é a do primeiro contato por telefone ou e-mail, coberta nos próximos passos.
- **abordagem por persona:**
  - _(lista vazia)_
- **perguntas:**
  - **pergunta:** Vocês têm hoje algum sistema de gestão em uso — ERP, planilhas, algo assim — ou estão começando do zero?
    - **para:** Qualquer participante
    - **objetivo:** Entender maturidade tecnológica e existência de dor concreta.
  - **pergunta:** O que motivou a busca por um ERP agora? Tem algum prazo ou projeto específico por trás disso?
    - **para:** Qualquer participante
    - **objetivo:** Detectar urgência real e gatilho da decisão.
  - **pergunta:** Quem mais está envolvido nessa avaliação internamente — TI, financeiro, diretoria?
    - **para:** Qualquer participante
    - **objetivo:** Mapear o comitê de decisão antes de qualquer apresentação.
- **objecoes:**
  - **objecao:** Estamos só pesquisando, ainda não temos nada definido.
    - **quem:** Qualquer participante
    - **resposta:** Faz sentido. Minha única pergunta é: o que vocês precisam entender para saber se vale avançar? Posso ajudar com isso em 20 minutos, sem apresentação de produto.
  - **objecao:** Manda um material por e-mail que a gente analisa.
    - **quem:** Qualquer participante
    - **resposta:** Posso mandar, mas o material genérico vai parecer igual ao de qualquer concorrente. Prefiro entender duas coisas da operação de vocês primeiro para mandar algo que faça sentido — tem 10 minutos agora?
  - **objecao:** Não sou eu que decido isso, precisa falar com outra pessoa.
    - **quem:** Qualquer participante
    - **resposta:** Sem problema. Você consegue me dizer quem é a pessoa certa e, se possível, me apresentar? Assim não perco o tempo de vocês com o contato errado.
- **proximos passos:**
  - **acao:** Pesquisar porte, segmento exato e operação da Construtora Horizonte antes do primeiro contato.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Confirmar se a empresa tem entre 200 e 1.500 funcionários e se há operação com fit ao ERP da Nuvia.
  - **acao:** Ligar para a Construtora Horizonte para qualificar contato e identificar decisor.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Nome e cargo do responsável pela avaliação de ERP confirmados.
  - **acao:** Registrar decisor identificado como persona na oportunidade e atualizar estágio conforme qualificação.
    - **com quem:** _(vazio)_
    - **prazo:** esta_semana
    - **sinal de sucesso:** Oportunidade com ao menos uma persona e nível de qualificação definido.
  - **acao:** Agendar reunião de descoberta com o decisor identificado, se o fit for confirmado.
    - **com quem:** Decisor a ser identificado na Construtora Horizonte
    - **prazo:** esta_semana
    - **sinal de sucesso:** Data e participantes confirmados para a primeira reunião estruturada.
- **lacunas:**
  - Fit real de segmento: construtoras têm processos distintos de indústrias — não está claro se o ERP da Nuvia atende o core do negócio delas.
  - Porte da empresa: sem confirmar faixa de funcionários, não é possível saber se a Construtora Horizonte está no ICP.
  - Motivação do lead: o que levou ao preenchimento do formulário é desconhecido — sem isso, não há como calibrar urgência ou abordagem.
