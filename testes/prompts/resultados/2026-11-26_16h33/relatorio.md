# Testes de regressão dos prompts — 26/11/2026, 16:43:55

40 chamadas · 4 casos · 4 modelos · custo total estimado US$ 2,584

Casos, pessoas e materiais são fictícios. Os custos são estimativas pelos preços de `testes/prompts/modelos.ts`.

## Resumo por modelo

| Modelo | Chamadas ok | Com problema | Tempo médio (s) | Tokens de saída (média) | Custo total (US$) | Custo médio por chamada (US$) |
| --- | --- | --- | --- | --- | --- | --- |
| sonnet-4-6 | 10 | 0 | 53 | 2379 | 0,475 | 0,047 |
| sonnet-5-5 | 5 | 5 | 56 | 6915 | 0,791 | 0,079 |
| haiku-5-5 | 6 | 4 | 29 | 5905 | 0,034 | 0,003 |
| opus-5-5 | 9 | 1 | 54 | 5425 | 1,284 | 0,128 |

## Custo médio por geração (US$)

Base para a planilha econômica: quanto custa, em média, cada uso de cada gerador.

| Gerador | sonnet-4-6 | sonnet-5-5 | haiku-5-5 | opus-5-5 |
| --- | --- | --- | --- | --- |
| Abordagem e Próximos Passos | 0,038 | 0,069 | 0,003 | 0,108 |
| Dry Run | 0,047 | 0,089 | 0,004 | 0,144 |
| Mocking Meeting | 0,061 | 0,082 | 0,003 | 0,141 |

## Sua avaliação

Leia as respostas abaixo e dê uma nota de 1 (inútil) a 5 (usaria na reunião sem mudar nada). Anote o motivo quando a nota for baixa.

| Caso · gerador | sonnet-4-6 | sonnet-5-5 | haiku-5-5 | opus-5-5 | Comentário |
| --- | --- | --- | --- | --- | --- |
| metalurgica-andrade · Abordagem e Próximos Passos |   |   |   |   |  |
| metalurgica-andrade · Dry Run |   |   |   |   |  |
| metalurgica-andrade · Mocking Meeting |   |   |   |   |  |
| clinicas-vida · Abordagem e Próximos Passos |   |   |   |   |  |
| clinicas-vida · Dry Run |   |   |   |   |  |
| clinicas-vida · Mocking Meeting |   |   |   |   |  |
| transportadora-rota-sul · Abordagem e Próximos Passos |   |   |   |   |  |
| transportadora-rota-sul · Dry Run |   |   |   |   |  |
| transportadora-rota-sul · Mocking Meeting |   |   |   |   |  |
| caso-limite-sem-pessoas · Abordagem e Próximos Passos |   |   |   |   |  |

## Detalhe das chamadas

| Caso | Gerador | Modelo | Status | Tempo (s) | Tokens de entrada | Tokens de saída | Custo (US$) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| metalurgica-andrade | Abordagem e Próximos Passos | sonnet-4-6 | ok | 49 | 3585 | 2295 | 0,045 |
| metalurgica-andrade | Abordagem e Próximos Passos | sonnet-5-5 | cortada | 65 | 4741 | 8000 | 0,089 |
| metalurgica-andrade | Abordagem e Próximos Passos | haiku-5-5 | cortada | 41 | 4741 | 8000 | 0,004 |
| metalurgica-andrade | Abordagem e Próximos Passos | opus-5-5 | ok | 64 | 4741 | 6679 | 0,153 |
| metalurgica-andrade | Dry Run | sonnet-4-6 | ok | 56 | 5590 | 2352 | 0,052 |
| metalurgica-andrade | Dry Run | sonnet-5-5 | cortada | 68 | 6879 | 8000 | 0,094 |
| metalurgica-andrade | Dry Run | haiku-5-5 | cortada | 40 | 6879 | 8000 | 0,005 |
| metalurgica-andrade | Dry Run | opus-5-5 | ok | 59 | 6879 | 6156 | 0,151 |
| metalurgica-andrade | Mocking Meeting | sonnet-4-6 | ok | 91 | 5590 | 3911 | 0,075 |
| metalurgica-andrade | Mocking Meeting | sonnet-5-5 | cortada | 68 | 6887 | 8000 | 0,094 |
| metalurgica-andrade | Mocking Meeting | haiku-5-5 | cortada | 40 | 6887 | 8000 | 0,005 |
| metalurgica-andrade | Mocking Meeting | opus-5-5 | cortada | 83 | 6887 | 8000 | 0,188 |
| clinicas-vida | Abordagem e Próximos Passos | sonnet-4-6 | ok | 36 | 2514 | 1745 | 0,034 |
| clinicas-vida | Abordagem e Próximos Passos | sonnet-5-5 | ok | 40 | 3342 | 5058 | 0,057 |
| clinicas-vida | Abordagem e Próximos Passos | haiku-5-5 | ok | 10 | 3342 | 2187 | 0,001 |
| clinicas-vida | Abordagem e Próximos Passos | opus-5-5 | ok | 36 | 3342 | 3569 | 0,085 |
| clinicas-vida | Dry Run | sonnet-4-6 | ok | 45 | 4458 | 1909 | 0,042 |
| clinicas-vida | Dry Run | sonnet-5-5 | ok | 51 | 5433 | 6922 | 0,080 |
| clinicas-vida | Dry Run | haiku-5-5 | ok | 29 | 5433 | 5850 | 0,003 |
| clinicas-vida | Dry Run | opus-5-5 | ok | 41 | 5433 | 4186 | 0,105 |
| clinicas-vida | Mocking Meeting | sonnet-4-6 | ok | 58 | 2468 | 2564 | 0,046 |
| clinicas-vida | Mocking Meeting | sonnet-5-5 | ok | 46 | 3310 | 5475 | 0,061 |
| clinicas-vida | Mocking Meeting | haiku-5-5 | ok | 15 | 3310 | 2851 | 0,002 |
| clinicas-vida | Mocking Meeting | opus-5-5 | ok | 51 | 3310 | 4746 | 0,108 |
| transportadora-rota-sul | Abordagem e Próximos Passos | sonnet-4-6 | ok | 47 | 3046 | 2309 | 0,044 |
| transportadora-rota-sul | Abordagem e Próximos Passos | sonnet-5-5 | ok | 61 | 4009 | 7885 | 0,087 |
| transportadora-rota-sul | Abordagem e Próximos Passos | haiku-5-5 | ok | 33 | 4009 | 7221 | 0,004 |
| transportadora-rota-sul | Abordagem e Próximos Passos | opus-5-5 | ok | 51 | 4009 | 5484 | 0,126 |
| transportadora-rota-sul | Dry Run | sonnet-4-6 | ok | 48 | 4943 | 2166 | 0,047 |
| transportadora-rota-sul | Dry Run | sonnet-5-5 | cortada | 63 | 6024 | 8000 | 0,092 |
| transportadora-rota-sul | Dry Run | haiku-5-5 | cortada | 41 | 6024 | 8000 | 0,005 |
| transportadora-rota-sul | Dry Run | opus-5-5 | ok | 72 | 6024 | 7526 | 0,175 |
| transportadora-rota-sul | Mocking Meeting | sonnet-4-6 | ok | 71 | 4909 | 3070 | 0,061 |
| transportadora-rota-sul | Mocking Meeting | sonnet-5-5 | cortada | 71 | 5972 | 8000 | 0,092 |
| transportadora-rota-sul | Mocking Meeting | haiku-5-5 | ok | 29 | 5972 | 6057 | 0,004 |
| transportadora-rota-sul | Mocking Meeting | opus-5-5 | ok | 52 | 5972 | 5156 | 0,127 |
| caso-limite-sem-pessoas | Abordagem e Próximos Passos | sonnet-4-6 | ok | 30 | 2277 | 1465 | 0,029 |
| caso-limite-sem-pessoas | Abordagem e Próximos Passos | sonnet-5-5 | ok | 29 | 3029 | 3809 | 0,044 |
| caso-limite-sem-pessoas | Abordagem e Próximos Passos | haiku-5-5 | ok | 14 | 3029 | 2886 | 0,002 |
| caso-limite-sem-pessoas | Abordagem e Próximos Passos | opus-5-5 | ok | 27 | 3029 | 2749 | 0,067 |

## Respostas

### Metalúrgica Andrade — ERP na nuvem, em negociação — Abordagem e Próximos Passos

_O que este caso testa: Riqueza de detalhe, dinâmica de grupo e uso do histórico._

#### sonnet-4-6 · ok · 49 s · US$ 0,045

- **leitura do deal:** O deal está vivo mas frágil. Ricardo quer fechar, mas Helena ainda não comprou: o atraso de Sorocaba virou objeção formal e o business case não a convenceu. Simone pediu 20% de desconto que o vendedor não pode dar. A Sigma com piloto gratuito pressiona Paulo, que ficou calado na última reunião. O que decide: Helena mudar de postura ou o Ricardo passar por cima dela.
- **temperatura:** morna
- **riscos:**
  - **titulo:** Helena pode vetar o deal por risco de implantação
    - **detalhe:** Ela levantou o atraso de Sorocaba publicamente, não aceitou o business case e tem histórico de barrar projetos. Sem um compromisso concreto de mitigação, ela veta ou adia indefinidamente.
    - **severidade:** alto
  - **titulo:** Proposta do Sigma cria âncora de custo zero para piloto
    - **detalhe:** Piloto gratuito de 60 dias da Sigma muda o critério de decisão de Paulo e pode dar argumento técnico para Helena adiar a escolha pedindo uma POC comparativa.
    - **severidade:** alto
  - **titulo:** Proposta de R$ 1,8 mi acima do orçamento aprovado
    - **detalhe:** O orçamento aprovado é R$ 1,5 mi. Qualquer valor acima vai ao conselho, alongando o ciclo e dando a Helena mais tempo e instância para barrar.
    - **severidade:** medio
- **abertura:** Ricardo, quando nos reunimos na feira você falou em deixar a empresa pronta para uma possível venda. Quero começar por aí: o que fecha hoje precisa fazer sentido para esse objetivo. Posso mostrar como estruturamos isso?
- **abordagem por persona:**
  - **persona:** Ricardo Andrade
    - **papel:** Patrocinador com poder de decisão final e agenda estratégica de venda da empresa.
    - **angulo:** Conectar o ERP à valorização do negócio: auditabilidade, rastreabilidade e governança que um comprador exige no due diligence. Ele pode desempatar Helena.
    - **evitar:** Entrar em detalhes técnicos ou comerciais sem antes ativar o interesse estratégico dele.
  - **persona:** Helena Martins
    - **papel:** Detratora com poder de veto; foco em payback e aversão a risco de execução.
    - **angulo:** Apresentar garantias contratuais de prazo e marcos financeiros. Revisar a premissa dos 8% de estoque com dado que ela aceite ou propor premissa conservadora. Não pedir confiança — oferecer mecanismo de controle.
    - **evitar:** Reapresentar o mesmo business case. Qualquer dado sem base documentada que ela possa rebater.
  - **persona:** Simone Rocha
    - **papel:** Condutora formal da negociação; tende a pedir rodadas sucessivas de desconto.
    - **angulo:** Chegar com a proposta final estruturada: desconto máximo de 12% já embutido em concessão condicionada a prazo de assinatura ou marco de pagamento. Tirar espaço para rodada extra.
    - **evitar:** Dar qualquer sinal de que há margem além do que está na mesa. Não ceder antes de Simone formalizar a contrapartida.
- **perguntas:**
  - **pergunta:** Ricardo, além do orçamento aprovado para 2027, o conselho já tem visibilidade deste projeto? Ou a decisão final fica aqui na diretoria?
    - **para:** Ricardo Andrade
    - **objetivo:** Entender se ultrapassar R$ 1,5 mi aciona o conselho e quem decide isso.
  - **pergunta:** Helena, o que precisaria estar no contrato para você se sentir protegida caso o cronograma atrase?
    - **para:** Helena Martins
    - **objetivo:** Transformar objeção de risco em cláusula negociável e controlável.
  - **pergunta:** Simone, além do desconto, tem alguma condição de pagamento ou de faseamento que facilitaria a aprovação interna?
    - **para:** Simone Rocha
    - **objetivo:** Descobrir se há alavanca além de preço que desbloqueie a assinatura.
- **objecoes:**
  - **objecao:** Em Sorocaba vocês atrasaram dois meses. Por que seria diferente agora com três fábricas?
    - **quem:** Helena Martins
    - **resposta:** Sorocaba foi o nosso erro e não vou minimizar. O que mudou: metodologia em fases com marcos contratuais e retenção de pagamento vinculada a entrega. Posso colocar isso em contrato agora — quer que eu mostre o modelo?
  - **objecao:** A Sigma está oferecendo um piloto de 60 dias sem custo. Por que não testamos antes de decidir?
    - **quem:** Helena Martins
    - **resposta:** Piloto de 60 dias com ERP em metalurgia não cobre fiscal, rastreabilidade de lote nem integração com o legado — é vitrine. O risco está no que o piloto não mostra. Posso detalhar o que comparar se quiserem avaliar formalmente.
  - **objecao:** Precisamos de pelo menos 20% de desconto para fechar.
    - **quem:** Simone Rocha
    - **resposta:** O teto que tenho autorizado é 12%, condicionado à assinatura até 15 de dezembro. Posso trabalhar estrutura de pagamento por marcos que alivia o caixa no primeiro semestre — isso substitui desconto sem reduzir o escopo que vocês precisam.
- **proximos passos:**
  - **acao:** Ligar para Ricardo antes da reunião e pedir 10 minutos para alinhar agenda estratégica.
    - **com quem:** Ricardo Andrade
    - **prazo:** imediato
    - **sinal de sucesso:** Ricardo confirma que quer fechar na reunião e aceita ser o âncora da conversa.
  - **acao:** Preparar adendo contratual com cláusula de retenção por atraso de marco e levar impresso para a reunião.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Documento em mãos antes do dia 03/12 para entregar a Helena na hora.
  - **acao:** Revisar business case trocando premissa de 8% de estoque por faixa conservadora com fonte citável.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Helena não consegue contestar a premissa revisada sem dados próprios.
  - **acao:** Definir internamente a proposta de faseamento de pagamento por marcos antes da reunião.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Ter no bolso uma alternativa comercial concreta ao desconto de 20% que Simone vai pedir.
  - **acao:** Conduzir a reunião de 03/12 mirando assinatura de LOI ou data-limite para contrato final.
    - **com quem:** Ricardo Andrade, Helena Martins, Simone Rocha
    - **prazo:** esta_semana
    - **sinal de sucesso:** Sair da sala com data de assinatura ou lista curta de pendências formais.
- **lacunas:**
  - Qual é a posição real de Paulo após o piloto da Sigma? Ele ficou calado na última reunião e não está na negociação final — saber se virou detrator muda o risco técnico.
  - A premissa de redução de 8% de estoque: qual dado interno da Andrade Helena usaria para validar ou refutar? Sem isso, qualquer revisão do business case continua vulnerável.
  - O conselho foi informado sobre o projeto? Se o valor final ultrapassar R$ 1,5 mi, quem no conselho tem poder de barrar e qual é o calendário de aprovação?

#### sonnet-5-5 · cortada · 65 s · US$ 0,089

```
{
  "leitura_do_deal": "Cadastrado como negociação, mas o deal está em risco. Ricardo e Paulo apoiam, porém Helena, que já barrou projeto por estouro de orçamento, não aceita risco de implantação por causa de Sorocaba 2023. Simone pede 20% contra teto de 12%. A Sigma ofereceu piloto gratuito e a prova de migração pedida pelo Paulo em setembro não consta como entregue. Em 3/12 só se fecha se Helena sair sem veto.",
  "temperatura": "morna",
  "riscos": [
    {
      "titulo": "Helena pode vetar por risco de implantação",
      "detalhe": "Sorocaba teve 2 meses de atraso e reclamação formal. Helena disse que não aceita esse risco e não há registro de resposta nossa. Ela também contesta o payback de 26 meses.",
      "severidade": "alto"
    },
    {
      "titulo": "Preço acima do orçamento, sem folga de desconto",
      "detalhe": "Com 12%, os R$ 1,8 mi viram R$ 1,584 mi, ainda acima dos R$ 1,5 mi aprovados, se forem comparáveis. Acima do orçamento a decisão vai ao conselho, o que alonga o ciclo.",
      "severidade": "alto"
    },
    {
      "titulo": "Piloto gratuito da Sigma e prova de migração pendente",
      "detalhe": "Paulo pediu prova de migração em 10/09 e não há registro de entrega. Ele ficou calado na proposta. A Sigma oferece 60 dias grátis, e o argumento de TI sobrecarregada pode virar vantagem dela.",
      "severidade": "medio"
    }
  ],
  "abertura": "Antes de falar de preço, quero fechar o que a Helena levantou em novembro: como a implantação fica protegida e qual payback sai com a premissa dela. Depois passamos às condições comerciais e ao cronograma.",
  "abordagem_por_persona": [
    {
      "persona": "Ricardo Andrade",
      "papel": "Promotor e patrocinador; pode destravar o caminho até o conselho.",
      "angulo": "Conecte o projeto à rastreabilidade de lote que as montadoras exigem e a uma empresa mais organizada. Peça a visão dele sobre prazo e processo de aprovação acima de R$ 1,5 mi.",
      "evitar": "Usar Ricardo para atropelar Helena na sala. Não cite plano de venda da empresa diante das outras duas."
    },
    {
      "persona": "Helena Martins",
      "papel": "Detratora com poder real sobre orçamento; precisa sair sem veto.",
      "angulo": "Fale em números e nas premissas dela. Trate Sorocaba de frente, transforme a objeção em critérios concretos e mostre payback no cenário conservador.",
      "evitar": "Defender os 8% de estoque, minimizar Sorocaba ou responder com adjetivos em vez de dados."
    },
    {
      "persona": "Simone Rocha",
      "papel": "Neutra; conduz a negociação formal e decide o ritmo das concessões.",
      "angulo": "Trate desconto como troca: cada concessão vem com contrapartida de prazo ou escopo. Libere em degraus, esperando as três rodadas que ela costuma pedir.",
      "evitar": "Revelar o teto de 12% ou conceder na primeira rodada. Concessão sem contrapartida vira piso."
    }
  ],
  "perguntas": [
    {
      "pergunta": "Helena, o que precisaria estar no contrato e no plano de implantação para você considerar o risco de Sorocaba controlado?",
      "para": "Helena Martins",
      "objetivo": "Transformar o veto em critérios concretos que dê para atender ou recusar."
    },
    {
      "pergunta": "Ricardo, se
```

#### haiku-5-5 · cortada · 41 s · US$ 0,004

_Sem resposta._

#### opus-5-5 · ok · 64 s · US$ 0,153

- **leitura do deal:** O estágio diz negociação, mas o deal está travado na aprovação da Helena, não no preço da Simone. Ricardo quer o projeto. Paulo apoia, mas não estará na sala. Helena tem dois argumentos sem resposta: risco de implantação e premissa de estoque. Mesmo com 12% de desconto (R$ 1,584 mi), o valor passa de R$ 1,5 mi e vai ao conselho. O resultado depende de neutralizar Helena antes de 03/12.
- **temperatura:** morna
- **riscos:**
  - **titulo:** Preço não cabe no orçamento nem com desconto máximo
    - **detalhe:** R$ 1,8 mi menos 12% dá R$ 1,584 mi, acima dos R$ 1,5 mi aprovados. Isso leva ao conselho, terreno onde Helena já barrou o BI por estouro de orçamento.
    - **severidade:** alto
  - **titulo:** Business case contestado pela Helena segue sem revisão
    - **detalhe:** Em 15/10 ela chamou de otimista a redução de 8% no estoque e não houve resposta. Sem payback que ela aceite, ela vota contra no conselho.
    - **severidade:** alto
  - **titulo:** Piloto grátis da Sigma enquanto Paulo fica fora
    - **detalhe:** A prova de migração que Paulo pediu em setembro não aparece entregue. O piloto de 60 dias da Sigma oferece justamente isso, e o promotor técnico não estará na reunião.
    - **severidade:** medio
- **abertura:** Ricardo, Helena, Simone, obrigado. Antes do preço, quero fechar o que ficou aberto da última vez. Helena, refizemos o business case com uma premissa de estoque mais conservadora, e também quero tratar o risco de implantação. Resolvido isso, a negociação fica mais simples.
- **abordagem por persona:**
  - **persona:** Ricardo Andrade
    - **papel:** Patrocinador e sócio; o único que leva o projeto ao conselho.
    - **angulo:** A empresa organizada para uma venda em 3 anos: rastreabilidade de lote, auditoria de qualidade e indicadores confiáveis valorizam o ativo diante de um comprador.
    - **evitar:** Pedir que ele passe por cima da Helena na frente dela.
  - **persona:** Helena Martins
    - **papel:** Detratora com poder de veto financeiro, dentro e fora do conselho.
    - **angulo:** Premissas conservadoras e cenários de payback que ela possa defender. Reconheça Sorocaba sem rodeios e mostre que a implantação é paga por marco entregue.
    - **evitar:** Defender os 8% de estoque ou justificar o atraso de 2023.
  - **persona:** Simone Rocha
    - **papel:** Conduz a negociação formal; neutra, costuma pedir três rodadas.
    - **angulo:** Toda concessão vem com contrapartida: cronograma fechado, data de assinatura, parcelamento por marcos. Distribua a margem pelas três rodadas.
    - **evitar:** Entregar 12% logo na primeira rodada.
- **perguntas:**
  - **pergunta:** Helena, que premissa de estoque você consideraria defensável para aprovar o payback?
    - **para:** Helena Martins
    - **objetivo:** Fazer ela definir o número que aceita, em vez de só contestar.
    - ** :** _(vazio)_
  - **pergunta:** Ricardo, se o investimento passar de R$ 1,5 milhão, como funciona a ida ao conselho e quando ele se reúne?
    - **para:** Ricardo Andrade
    - **objetivo:** Mapear o caminho de aprovação e o calendário real de fechamento.
    - ** :** _(vazio)_
  - **pergunta:** Simone, como vocês estão comparando as propostas: valor total, cronograma, forma de pagamento?
    - **para:** Simone Rocha
    - **objetivo:** Descobrir os critérios de comparação com a Sigma.
    - ** :** _(vazio)_
- **objecoes:**
  - **objecao:** Sem 20% de desconto não conseguimos fechar.
    - **quem:** Simone Rocha
    - **resposta:** Simone, 20% não existe para nós. Posso melhorar a condição em troca de algo concreto: cronograma fechado hoje e implantação em até seis parcelas, cada uma atrelada a um marco entregue.
    - ** :** _(vazio)_
  - **objecao:** Vocês atrasaram Sorocaba em dois meses. Não aceito esse risco de novo.
    - **quem:** Helena Martins
    - **resposta:** Você tem razão, atrasamos e isso pesa. Por isso a implantação é paga por marco entregue: se a fase não for entregue, vocês não pagam por ela. O risco de caixa fica do nosso lado.
    - ** :** _(vazio)_
  - **objecao:** A Sigma deixa a gente testar 60 dias de graça.
    - **quem:** Simone Rocha
    - **resposta:** Entendo. O risco real de vocês está na migração do legado e das customizações críticas. Se pudermos provar isso com dados de vocês antes da assinatura, essa é a comparação justa. Deixa eu confirmar o formato e volto com isso.
    - ** :** _(vazio)_
- **proximos passos:**
  - **acao:** Definir com sua diretoria o teto de desconto por rodada e o cenário acima de R$ 1,5 mi.
    - **com quem:** Diretoria comercial da Nuvia
    - **prazo:** imediato
    - **sinal de sucesso:** Plano de três rodadas aprovado, sem passar de 12%.
  - **acao:** Ligar para Ricardo antes de 03/12 e alinhar o caminho até o conselho.
    - **com quem:** Ricardo Andrade
    - **prazo:** esta_semana
    - **sinal de sucesso:** Ricardo se compromete a patrocinar o valor no conselho, com data.
  - **acao:** Enviar à Helena o business case revisado, com cenário conservador de estoque.
    - **com quem:** Helena Martins
    - **prazo:** esta_semana
    - **sinal de sucesso:** Helena responde discutindo números, não rejeitando a premissa.
  - **acao:** Alinhar com Paulo o status da prova de migração e o que a Sigma ofereceu.
    - **com quem:** Paulo Teixeira
    - **prazo:** esta_semana
    - **sinal de sucesso:** Paulo valida a prova ou indica o que falta para defendê-la.
- **lacunas:**
  - Se R$ 1,8 mi é o valor total dos 18 meses ou o desembolso de 2027; isso muda se cabe no orçamento.
  - Se a Nuvia aceita cláusula de garantia ou multa por atraso, além do pagamento por marcos.
  - O que causou o atraso de Sorocaba e se a causa foi corrigida; não afirme correção sem confirmar.

### Metalúrgica Andrade — ERP na nuvem, em negociação — Dry Run

_O que este caso testa: Riqueza de detalhe, dinâmica de grupo e uso do histórico._

#### sonnet-4-6 · ok · 56 s · US$ 0,052

- **resumo:** A proposta chega a uma negociação final com R$ 1,8 M para uma conta com orçamento aprovado de R$ 1,5 M e uma CFO detratora que já rejeitou as premissas do payback em e-mail formal. O risco central não é preço: é credibilidade. O atraso de Sorocaba em 2023 ainda não foi endereçado no material, e isso vai dominar a sala antes de qualquer número.
- **ajustes prioritarios:**
  - Seção 1: substituir 'garante implantações no prazo' por um fato verificável — ou retirar a frase.
  - Seção 4: reconstruir o payback com premissas auditáveis em vez de '8% de estoque', que Helena já rejeitou por e-mail.
  - Seção 2: explicitar o que a integração com o sistema de qualidade cobre, listando as 9 customizações críticas levantadas por Paulo.
  - Seção 3: adicionar mecanismo concreto de garantia de prazo — penalidade, marco de saída ou cláusula de SLA — antes de Ricardo entrar na sala.
- **pontos fracos:**
  - **ponto:** Seção 1 afirma 'metodologia garante implantações no prazo' — o histórico com a Andrade contradiz isso.
    - **por que:** Helena já levantou o atraso de Sorocaba em 2023 na reunião de 05/11. Essa frase, lida por ela na sala, vai soar como descaso. É o argumento mais fácil de usar para travar o deal.
    - **como reforcar:** Retirar a afirmação ou substituí-la por uma cláusula contratual concreta de SLA de entrega por fase, com consequência definida. Se não houver cláusula disponível, confirme com seu jurídico antes da reunião o que pode ser oferecido.
  - **ponto:** Payback de 26 meses usa premissa de 8% de redução de estoque que Helena já contestou formalmente em 15/10.
    - **por que:** Apresentar o mesmo número sem revisão sinaliza que o vendedor não ouviu a CFO. Helena, como detratora vinda do financeiro, vai usar isso para desacreditar todo o business case na frente de Ricardo.
    - **como reforcar:** Apresente um cenário conservador com premissa menor (ex.: 4% de estoque) e mostre o payback resultante. Se houver dado de cliente similar no setor metalmecânico ou automotivo, cite-o com fonte. Não invente o dado: se ele não existir no seu material, diga que vai enviar após a reunião.
  - **ponto:** Proposta custa R$ 1,8 M no primeiro ano; orçamento aprovado da Andrade é R$ 1,5 M — gap de R$ 300 K exige conselho.
    - **por que:** Esse gap não foi endereçado em nenhuma seção. Simone pediu 20% de desconto em 05/11 — provavelmente porque já sabia do teto. O desconto máximo autorizado (12%) cobre R$ 216 K, insuficiente para fechar o gap sem reestruturar o escopo ou o calendário.
    - **como reforcar:** Prepare antes da reunião uma alternativa de escopo ou de faseamento de licença que caiba em R$ 1,5 M no primeiro ano, sem desconto explícito. Por exemplo: licenciar apenas as 420 usuários da fábrica piloto no ano 1 e escalar nas fases seguintes. Confirme com sua área comercial se essa estrutura é permitida.
  - **ponto:** Seção 2 ignora as 9 customizações críticas que Paulo listou em 10/09 e não responde ao pedido de prova de migração de dados.
    - **por que:** Paulo ficou calado na reunião de 05/11, mas ele estará em 03/12 indiretamente representado por Ricardo. Se a proposta não responde ao que TI levantou, a implantação vira caixa-preta — e a Sigma, com piloto gratuito de 60 dias, oferece exatamente a prova que Paulo pediu.
    - **como reforcar:** Inclua um anexo ou slide de resposta às 9 customizações: quais são cobertas nativamente, quais exigem configuração e quais ficam fora do escopo. Para a migração, proponha uma demo de dados reais como contrapartida ao piloto da Sigma — confirme com sua equipe técnica o que é viável oferecer.
- **questionamentos esperados:**
  - **pergunta:** Vocês atrasaram dois meses em Sorocaba. Por que desta vez seria diferente?
    - **quem:** Helena Martins
    - **resposta sugerida:** Sorocaba foi nosso aprendizado mais caro com a Andrade e não vou minimizar. O que mudamos: o cronograma de 18 meses já embute as fases de diagnóstico que pulamos em 2023, e cada marco tem critério de aceite antes de liberar o pagamento seguinte. Se quiser, podemos inserir uma cláusula de compensação contratual por fase com atraso — me diga o que torna isso aceitável para você.
  - **pergunta:** O Sigma está oferecendo piloto de 60 dias sem custo. Por que eu pagaria pela implantação antes de ver funcionar?
    - **quem:** Ricardo Andrade
    - **resposta sugerida:** O piloto da Sigma não cobre migração de dados nem as suas customizações de rastreabilidade automotiva — ele mostra o produto padrão. O que posso propor é uma prova de conceito técnica com dados reais de Joinville antes do contrato de implantação completo. Preciso confirmar o formato com minha equipe, mas é o caminho para você comparar de igual para igual.
  - **pergunta:** Vocês chegaram com R$ 1,8 M. Meu orçamento aprovado é R$ 1,5 M. O que você consegue fazer?
    - **quem:** Simone Rocha
    - **resposta sugerida:** Entendo o teto. Antes de falar em desconto, quero mostrar uma alternativa de faseamento de licença que reduz o desembolso do ano 1 sem cortar escopo. Se ainda assim houver gap, posso aplicar até 12% de desconto autorizado — mas prefiro que seja a última alavanca, não a primeira.
- **risco desconto:**
  - **probabilidade:** alta
  - **justificativa:** Simone pediu 20% em 05/11. O gap entre proposta (R$ 1,8 M) e orçamento aprovado (R$ 1,5 M) dá argumento objetivo para pressão. Com Helena como detratora, o desconto vira alavanca política além de financeira.
  - **como defender:** Ancore a defesa no gap orçamentário, não no preço: proponha faseamento de licença antes de ceder em percentual. Se o desconto for inevitável, aplique sobre implantação (R$ 780 K), nunca sobre licença recorrente, para proteger ARR. Máximo autorizado: 12%.
- **pontos fortes:**
  - Cronograma faseado por fábrica reduz risco operacional — Joinville como piloto é escolha defensável e Ricardo demonstrou entusiasmo com a abordagem em 24/09.
  - Pagamento por marcos de entrega alinha incentivo financeiro ao progresso real — argumento direto para Helena, que quer controle de risco.
  - OEE nativo e rastreabilidade de lote são diferenciais concretos para quem fornece para montadoras — falam a língua do setor sem precisar de customização adicional.
- **faltou informacao:**
  - Quais das 9 customizações críticas listadas por Paulo são cobertas nativamente pelo Nuvia — sem isso, não é possível responder ao risco técnico na sala.
  - Se existe algum cliente do setor metalmecânico ou automotivo com dado auditado de redução de estoque para substituir a premissa de 8% que Helena rejeitou.
  - Se a equipe técnica pode oferecer uma prova de conceito com dados reais de Joinville como contrapartida ao piloto da Sigma — viabilidade operacional e prazo.
  - Se o faseamento de licença por fábrica (licenciar apenas Joinville no ano 1) é comercialmente permitido pela Nuvia Sistemas.
  - Se há alguma cláusula contratual de SLA ou compensação por atraso de fase que o jurídico da Nuvia autoriza oferecer.

#### sonnet-5-5 · cortada · 68 s · US$ 0,094

_Sem resposta._

#### haiku-5-5 · cortada · 40 s · US$ 0,005

_Sem resposta._

#### opus-5-5 · ok · 59 s · US$ 0,151

- **resumo:** Não sustenta a negociação final. A proposta repete o que já deu errado em 05/11: promete prazo garantido sem responder ao atraso de Sorocaba, mantém o payback que a Helena já contestou e pede R$ 1,8 milhão contra um orçamento de R$ 1,5 milhão. Mesmo com os 12% de desconto máximo, o valor cai para R$ 1.584.000, ainda acima do orçamento, e a decisão vai ao conselho.
- **ajustes prioritarios:**
  - Seção 1: apagar 'garante implantações no prazo'; inserir plano anti-atraso citando Sorocaba 2023.
  - Seção 4: trocar o payback único por cenários conservador, base e otimista.
  - Seção 4: mostrar o desembolso de 2027 por marco e por licença.
  - Seção 2: listar as 9 customizações críticas do Paulo e o tratamento de cada uma.
  - Seção 2: anexar prova de migração com dados reais da Andrade, se a Nuvia puder fazê-la.
- **pontos fracos:**
  - **ponto:** Seção 4: total de R$ 1,8 milhão no primeiro ano contra R$ 1,5 milhão aprovados para 2027.
    - **por que:** Com 12% de desconto, o total vai a R$ 1.584.000, ainda acima do orçamento. A Helena barrou o BI em 2025 justamente por estouro de orçamento. Ir ao conselho atrasa o fechamento previsto para 26/02.
    - **como reforcar:** Mostrar quanto de fato sai do caixa em 2027, já que a implantação é paga por marcos ao longo de 18 meses. Se a Nuvia autorizar cobrar licenças conforme cada fábrica entra em produção, apresentar essa simulação. Confirmar antes.
  - **ponto:** Seção 1 afirma que a 'metodologia garante implantações no prazo', sem citar o atraso de Sorocaba.
    - **por que:** Em 05/11 a Helena trouxe o atraso de 2 meses e a reclamação formal, e disse que não aceita risco de implantação. Repetir a promessa genérica soa como se a Nuvia não tivesse ouvido. E Sorocaba volta como última fase.
    - **como reforcar:** Reconhecer 2023 por escrito e dizer o que mudou: equipe, governança, aceite formal por marco. Se a Nuvia autorizar retenção ou penalidade por atraso de marco, este é o momento de colocá-la na seção 5. Confirmar antes.
  - **ponto:** Seção 4 repete o payback de 26 meses com redução de 8% no estoque.
    - **por que:** A Helena já disse, em 15/10, que os 8% são otimistas. Reapresentar o mesmo número confirma que a premissa não foi revista. Ela vai desmontar o business case inteiro na frente do Ricardo.
    - **como reforcar:** Mostrar o payback em cenários: estoque a 3%, 5% e 8%. Explicitar a base de cálculo usando o estoque médio da própria Andrade. Separar o ganho de horas extras, que ela ainda não contestou.
  - **ponto:** Seção 2 não menciona as 9 customizações críticas nem a prova de migração pedida pelo Paulo.
    - **por que:** O Paulo pediu isso em 10/09 e ficou calado em 05/11. Ele não estará em 03/12, mas a Helena pode usar a omissão como evidência de risco técnico. Num legado de 14 anos muito customizado, esse é o risco real.
    - **como reforcar:** Montar uma tabela com cada customização: nativo, configuração ou desenvolvimento. Validar a tabela com o Paulo antes de 03/12, para que ele deixe de ser silencioso e passe a ser aliado.
- **questionamentos esperados:**
  - **pergunta:** A Sigma oferece 60 dias de piloto sem custo. Por que eu pagaria para testar vocês?
    - **quem:** Simone Rocha
    - **resposta sugerida:** Perguntar o que o piloto da Sigma cobre: dados reais, customizações, integração com qualidade? O piloto da Nuvia é Joinville entrando em produção de verdade, não um teste de 60 dias. Comparar entregas, não gratuidade.
  - **pergunta:** Como isso mexe no meu custo por peça e no OEE das linhas?
    - **quem:** Ricardo Andrade
    - **resposta sugerida:** Os indicadores de OEE são nativos no Nuvia, sem desenvolvimento extra. Propor definir agora, com ele, quais linhas de Joinville serão medidas no piloto, para a Andrade ver o número já na primeira fábrica.
  - **pergunta:** Se o histórico antes de 2024 não migra, como eu respondo a uma auditoria de lote de uma montadora?
    - **quem:** Helena Martins
    - **resposta sugerida:** Perguntar quantos anos de histórico as montadoras exigem e em que formato. Registrar a necessidade e não prometer acesso ao legado nem migração extra sem confirmar com a Nuvia.
  - **pergunta:** Suporte só em horário comercial? E o reajuste pelo IPCA, vocês travam por quanto tempo?
    - **quem:** Simone Rocha
    - **resposta sugerida:** Perguntar quais turnos as fábricas rodam e qual criticidade exige atendimento fora do horário. Se a Nuvia autorizar suporte estendido ou teto de reajuste, usar isso como troca no lugar de desconto. Confirmar antes da reunião.
- **risco desconto:**
  - **probabilidade:** alta
  - **justificativa:** A Simone pediu 20% em 05/11 e costuma fazer três rodadas. O piloto gratuito da Sigma dá a ela uma alavanca. A diferença entre o pedido e o teto de 12% é de 8 pontos.
  - **como defender:** Não abrir os 12% na primeira rodada: conceder em degraus, cada um condicionado a algo, como assinatura até 26/02 ou caso de referência. Como desconto sozinho não fecha o orçamento, negociar quando cada valor incide, não quanto vale. Respeitar o limite de 6 parcelas na implantação.
- **pontos fortes:**
  - Seção 5: implantação paga por marcos. Para a Helena, avessa a risco, a Andrade só paga o que for entregue.
  - Rastreabilidade de lote no escopo, que é exigência das montadoras clientes da Andrade.
  - Seção 3: piloto em Joinville antes de expandir. O risco fica contido numa fábrica, e Sorocaba se beneficia do aprendizado.
- **faltou informacao:**
  - Cargo e papel decisório do Ricardo Andrade, que não tem cadastro de persona.
  - Se a Nuvia autoriza cobrar licenças por fábrica conforme a entrada em produção.
  - Se a Nuvia aceita retenção ou penalidade por atraso de marco.
  - O que mudou na Nuvia desde o atraso de Sorocaba em 2023.
  - Se a Nuvia pode fazer prova de migração com dados reais antes da assinatura.
  - Se há suporte estendido ou teto de reajuste disponíveis como contrapartida.
  - Escopo e preço da proposta da Sigma ERP.
  - Exigência das montadoras sobre retenção de histórico de lote.
  - Distribuição das datas dos 6 marcos entre 2027 e 2028.
  - Casos nomeados da Nuvia em metalurgia ou autopeças.

### Metalúrgica Andrade — ERP na nuvem, em negociação — Mocking Meeting

_O que este caso testa: Riqueza de detalhe, dinâmica de grupo e uso do histórico._

#### sonnet-4-6 · ok · 91 s · US$ 0,075

- **leitura da sala:** Ricardo quer fechar — a venda futura da empresa depende de um balanço limpo e processos modernos. Helena quer travar ou reduzir o risco, e tem munição real: o atraso de Sorocaba e a premissa de estoque que ela já contestou por escrito. Simone executa o ritual dos três rounds de desconto. O risco central é Helena usar a credibilidade técnica do argumento de risco para fazer Ricardo recuar — e Ricardo não ter onde se apoiar para dizer sim.
- **abertura sugerida:** Ricardo, Helena, Simone — obrigado por reservarem esse tempo. Antes de entrar nos números, quero endereçar diretamente o que ficou em aberto na última reunião, porque acho que é o que está travando a decisão. O projeto de Sorocaba em 2023 atrasou dois meses e vocês reclamaram com razão. Quero mostrar o que mudou na nossa metodologia desde lá — e depois a gente vê se os números fazem sentido.
- **personas:**
  - **nome:** Ricardo Andrade
    - **postura:** Chega querendo fechar hoje, mas vai segurar o entusiasmo porque sabe que Helena está na sala.
    - **voz:** Fala em visão, em empresa organizada, em legado. Usa 'a gente precisa decidir' quando está impaciente. Reage mal a processo — quer resultado. Quando Helena fala, ele olha para ela antes de se posicionar.
    - **o que busca:** Sair da reunião com uma data de início. O projeto de ERP é parte da arrumação da casa para a eventual venda da empresa em três anos — cada mês de atraso na decisão é um mês a menos de histórico limpo no sistema novo.
    - **objecoes:**
      - **fala:** Mas e esse negócio do Sigma com piloto gratuito? Minha equipe me falou nisso. Por que vocês não oferecem algo parecido?
        - **por tras:** Ele não quer o piloto — ele quer sentir que não está tomando risco cego. É uma pergunta de confiança disfarçada de pergunta comercial.
        - **resposta:** Reconheça a oferta do concorrente sem atacá-la. Pergunte: 'O piloto deles migra as 9 customizações do Paulo ou começa do zero?' Isso reposiciona o risco sem você precisar prometer nada que não pode.
      - **fala:** Dezoito meses é muito tempo. Se a gente começar agora, isso vai até quando? Não dá pra comprimir?
        - **por tras:** O prazo de três anos para venda da empresa está na cabeça dele. Ele está fazendo a conta e o projeto termina perto do limite.
        - **resposta:** Não prometa compressão sem base. Diga: 'O cronograma de 18 meses considera as três fábricas em sequência, que é o que reduz risco. Posso mostrar o que influencia esse prazo e onde há espaço real.'
    - **sinais:** Se Ricardo começar a olhar para Helena antes de responder qualquer coisa sua, ele está esperando permissão dela para avançar — você perdeu o controle da sala para a CFO. Se ele usar 'a gente' ao se referir à empresa, está comprometido. Se usar 'eles' para se referir à equipe, está se distanciando da decisão.
  - **nome:** Helena Martins
    - **postura:** Chega com o e-mail de outubro na cabeça e com o caso Sorocaba como carta na manga. Não está ali para fechar — está ali para não ser responsabilizada se der errado.
    - **voz:** Precisa, direta, pergunta com resposta na ponta da língua. Usa 'premissa' e 'baseline' com frequência. Quando discorda, não eleva a voz — fica mais quieta e mais específica. Uma CFO de multinacional que aprendeu que deixar o outro falar é mais eficiente que brigar.
    - **o que busca:** Cobertura. Ela barrou um projeto de BI em 2025 e sabe que se travar mais um ela vira obstáculo. Mas se aprovar um projeto que atrasa ou estoura, a culpa cai nela. Ela precisa de um mecanismo formal que transfira parte do risco para a Nuvia — uma garantia contratual, uma cláusula de performance, algo que ela possa mostrar se der errado.
    - **objecoes:**
      - **fala:** Vocês atrasaram dois meses em Sorocaba em 2023. Agora estão propondo um projeto três vezes maior, três fábricas, 420 usuários. Me explica por que eu deveria acreditar que o cronograma de 18 meses é real.
        - **por tras:** Ela não está pedindo uma explicação — está estabelecendo que tem poder de veto e que o ônus da prova é seu. A pergunta real é: 'Que garantia contratual vocês me dão se atrasarem de novo?'
        - **resposta:** Não defenda o passado — reconheça e vire a chave: 'Sorocaba atrasou e foi um erro nosso. O que mudou desde lá é [descreva apenas o que você pode confirmar]. O que posso oferecer agora é [só o que sua empresa autorizou contratualmente].' Não invente SLA se não tiver.
      - **fala:** A premissa de 8% de redução de estoque — de onde vem esse número? Porque no setor de vocês, em metalurgia com fornecimento para montadoras, eu nunca vi esse resultado documentado.
        - **por tras:** Ela já decidiu que a premissa é otimista — disse isso por e-mail em outubro. Agora está pedindo que você se contradiga na frente do Ricardo ou recue publicamente.
        - **resposta:** Não defenda o número como fato. Diga: 'A premissa está baseada em [fonte exata que você tem]. Se quiser, construímos juntos um cenário conservador com os dados da Andrade — assim o payback é baseado na realidade de vocês, não em média de mercado.'
      - **fala:** O orçamento aprovado é de R$ 1,5 milhão. Essa proposta é de R$ 1,8 milhão. Acima de 1,5 vai para o conselho. Isso muda a conversa inteira.
        - **por tras:** Ela está sinalizando que qualquer número acima de R$ 1,5 mi é bloqueio processual, não apenas financeiro. Ela pode estar usando isso para forçar o desconto máximo ou para derrubar o projeto.
        - **resposta:** Confirme o limite antes de responder: 'Esse orçamento cobre só o primeiro ano ou o projeto inteiro?' Dependendo da resposta, há uma janela — o cronograma de pagamento por marcos pode distribuir o desembolso entre exercícios. Não prometa isso sem checar com sua área comercial antes.
    - **sinais:** Se Helena começar a tomar notas, ela está construindo um argumento — preste atenção no que a fez começar a escrever. Se ela parar de fazer perguntas e ficar em silêncio, não interprete como concordância: ela pode estar esperando o momento certo para usar algo. Se ela usar 'em princípio' antes de qualquer concordância, isso é o verde mais claro que você vai ter dela.
  - **nome:** Simone Rocha
    - **postura:** Chega com o pedido de 20% de desconto da última reunião ainda na mesa — para ela, não foi rejeitado, foi adiado.
    - **voz:** Profissional, processual, sem emoção visível. Fala em 'condições', 'contrapartidas', 'o que vocês podem fazer por nós'. Não é agressiva — é persistente. Cada concessão que você dá vira o piso da próxima rodada.
    - **o que busca:** Entregar um desconto documentado para justificar a escolha da Nuvia sobre a Sigma internamente — e construir reputação de negociadora eficaz. Ela não decide se compra ou não: ela decide qual número vai para o contrato.
    - **objecoes:**
      - **fala:** Na última reunião pedi 20% e ficou em aberto. Vieram com alguma resposta?
        - **por tras:** Ela está testando se você vai ceder antes mesmo de começar a negociar. Se você der algo agora, ela ainda vai pedir mais.
        - **resposta:** Não responda com número ainda. Diga: 'Simone, preciso entender o que está em jogo para fazer uma proposta que faça sentido para os dois lados. Depois que a gente alinhar o escopo e o cronograma, eu trago o que posso fazer.' Coloque a concessão no final, não no início.
      - **fala:** A Sigma está oferecendo piloto gratuito de 60 dias. O que vocês oferecem de equivalente?
        - **por tras:** Ela está usando a oferta da concorrente como alavanca de desconto, não como preferência técnica. É uma negociação, não uma comparação.
        - **resposta:** Não entre em leilão de benefícios. Pergunte: 'O piloto da Sigma cobre as três fábricas ou só uma?' Reposicione o valor do escopo completo sem atacar o concorrente e sem prometer contrapartida que você não tem autorização para dar.
    - **sinais:** Se Simone parar de mencionar a Sigma, ela já escolheu a Nuvia e está só extraindo desconto. Se ela começar a perguntar sobre detalhes contratuais — prazo de suporte, cláusulas de SLA — ela está se preparando para fechar. Se ela ficar quieta quando Helena falar, está esperando a CFO abrir o espaço de desconto sem precisar ser ela a pedir.
- **dinamica:**
  - **momento:** Primeiros 10 minutos — logo após a abertura.
    - **o que acontece:** Helena vai tentar pautar a reunião antes de você. Se você não controlar a abertura, ela vai perguntar sobre Sorocaba nos primeiros dois minutos e toda a reunião vira defesa.
    - **como conduzir:** Abra com o caso Sorocaba você mesmo, antes dela. Tire a munição da mão dela. Depois proponha uma agenda de três pontos: risco de implantação, números e cronograma. Peça confirmação de todos.
  - **momento:** Quando o orçamento de R$ 1,5 mi for citado — provavelmente por Helena nos primeiros 20 minutos.
    - **o que acontece:** Helena menciona o teto orçamentário. Ricardo vai olhar para ela sem intervir — ele sabe do limite e quer ver como você resolve. Simone vai ficar quieta, porque o desconto necessário para caber em R$ 1,5 mi é maior que 12% — e ela sabe.
    - **como conduzir:** Não entre em pânico nem ofereça desconto imediatamente. Pergunte se o orçamento é por ano ou pelo projeto total. Se for anual, explore como os marcos de pagamento se distribuem entre 2027 e 2028 — mas só after confirmar internamente se isso é viável.
  - **momento:** Quando Simone formalizar o pedido de desconto — entre 30 e 50 minutos.
    - **o que acontece:** Simone vai retomar os 20% pedidos na reunião anterior. Helena vai ficar em silêncio — ela não vai defender você, mas também não vai atacar nesse momento, porque agora é território de Simone. Ricardo vai olhar para você esperando uma resposta que resolva sem criar problema.
    - **como conduzir:** Ofereça o máximo que você tem autorização de dar como concessão única e final, com contrapartida clara — prazo de assinatura, por exemplo. Não parcele a concessão em rodadas: você perde tudo e ainda não fecha.
  - **momento:** Perto do fim — quando parecer que há convergência.
    - **o que acontece:** Ricardo vai tentar forçar um encaminhamento. Helena vai pedir 'mais uma semana para revisar'. Simone vai aguardar o movimento dos dois antes de se posicionar.
    - **como conduzir:** Apoie Ricardo diretamente: 'Ricardo, o que você precisa para confirmar hoje?' Isso obriga Helena a argumentar contra o próprio sócio, não contra você. Use a validade da proposta de 30 dias como âncora de prazo sem pressão artificial.
- **risco de descarrilamento:**
  - **gatilho:** Helena perguntar por referências de projetos semelhantes — três fábricas, metalurgia automotiva, mesmo porte — e você não ter uma resposta verificada para dar na hora.
  - **como evitar:** Antes da reunião, confirme com sua equipe quais referências você pode citar por nome e quais ficam como 'cliente do setor disponível para contato'. Nunca cite um caso que não foi autorizado — Helena vai ligar.
- **faltou informacao:**
  - Qual é exatamente a garantia contratual ou cláusula de performance que a Nuvia pode oferecer em caso de atraso de implantação — sem isso definido, você não consegue responder à objeção central de Helena.
  - Se o pagamento da implantação por marcos pode ser estruturado de forma a ter desembolso principal em 2028, reduzindo o impacto no orçamento de 2027 de R$ 1,5 mi — confirmar com área comercial antes da reunião.
  - O desconto máximo autorizado é 12%, mas a gap entre a proposta (R$ 1,8 mi) e o orçamento aprovado (R$ 1,5 mi) é de R$ 300 mil (16,7%). Isso precisa ser resolvido antes da reunião — ou há outra estrutura disponível, ou o projeto vai ao conselho.
  - Quais referências de clientes no setor metalúrgico ou automotivo a Nuvia autoriza citar por nome nesta reunião.
  - O que mudou na metodologia de implantação desde o caso de Sorocaba em 2023 — sem isso concreto, o vendedor não tem resposta para a objeção de Helena além de pedir desculpa.
  - A premissa de redução de 8% no estoque: qual é a fonte original desse número e se há um cenário conservador alternativo já calculado.

#### sonnet-5-5 · cortada · 68 s · US$ 0,094

```
{
  "leitura_da_sala": "Ricardo é o patrocinador, mas quem pode travar é Helena: ela controla o argumento do orçamento (R$ 1,5 milhão aprovado contra R$ 1,8 milhão no primeiro ano) e o do conselho. Simone conduz o ritual formal do desconto. Ricardo quer fechar, Helena quer um motivo para não fechar, Simone quer o melhor número. O risco central é Ricardo pressionar o vendedor a ceder na frente dos dois para destravar.",
  "abertura_sugerida": "Obrigado por estarem aqui. Antes de falar de número, quero começar por Sorocaba: em 2023 entregamos o fiscal com dois meses de atraso e vocês registraram reclamação formal. A Helena tem razão em pesar isso, e prefiro tratar do assunto agora a deixar no ar. Depois passamos por cronograma e condições, para sairmos daqui sabendo exatamente o que falta para decidir.",
  "personas": [
    {
      "nome": "Ricardo Andrade",
      "postura": "Chega querendo fechar: está há dois meses no projeto e já o tem como parte da preparação da empresa para uma possível venda.",
      "voz": "Direto, caloroso, fala como dono. Usa 'a gente' e 'vamos resolver isso'. Impaciente com detalhe contratual, e desconfortável quando um diretor questiona o projeto dele em público. Corta conversa técnica com 'ok, mas e o fechamento?'.",
      "o_que_busca": "Assinar sem rachar a diretoria. Quer a empresa organizada antes de uma eventual venda em 3 anos e não quer perder tempo com atrito entre a Helena e o fornecedor.",
      "objecoes": [
        {
          "fala": "Gente, a gente está nisso há dois meses. Dá para a Nuvia chegar num número que a Helena aceite e assinar logo?",
          "por_tras": "Quer que o vendedor resolva o impasse com concessão, na frente de todos, para encerrar a discussão.",
          "resposta": "Também quero fechar, Ricardo. Vou trabalhar o preço dentro do que tenho de alçada. Helena, o que precisa estar resolvido para você apoiar? Assim eu ataco o ponto certo."
        },
        {
          "fala": "Sorocaba foi em 2023, é outro projeto, outro momento. Isso já passou, não?",
          "por_tras": "Tenta proteger o fornecedor e encerrar o assunto, mas expõe a Helena e a faz endurecer.",
          "resposta": "Agradeço, Ricardo, mas a p
```

#### haiku-5-5 · cortada · 40 s · US$ 0,005

```
{
  "leitura_da_sala": "Ricardo é o patrocinador e quer fechar, mas não tem como aprovar sozinho: o investimento do primeiro ano (R$ 1,8 milhão) passa do orçamento aprovado de R$ 1,5 milhão, e acima disso o caso vai ao conselho. Helena tem poder de veto de fato. Já barrou um projeto de BI em 2025, questiona o payback e trouxe Sorocaba na última reunião. Simone quer usar o receio de Helena para empurrar o desconto. O risco central é Helena transformar a reunião numa discussão de garantias que a Nuvia não pode oferecer agora.",
  "abertura_sugerida": "Helena, na última reunião ficaram sem resposta o atraso de Sorocaba e a premissa de estoque do business case. Quero começar por eles, e separar o que a proposta já garante do que ainda depende de confirmação interna. Ricardo, também quero deixar claro o que eu consigo fechar hoje e o que precisa ir para cima.",
  "personas": [
    {
      "nome": "Ricardo Andrade",
      "postura": "Entusiasmado e apressado, quer tirar o projeto da mesa e colocar a empresa em ordem para a venda em três anos.",
      "voz": "Fala direto, em tom de dono. Usa 'a gente' e 'vamos resolver'. Valoriza visão e velocidade, não detalhe de planilha. Quando é pressionado por Helena, cede a palavra, mas tenta fechar logo. Não gosta de ouvir 'depende'.",
      "o_que_busca": "Fechar o ERP ainda no primeiro trimestre de 2027 e sair com um projeto que mostre a empresa organizada para compradores. Pode aceitar menos desconto se sentir que o risco de travar é alto.",
      "objecoes": [
        {
          "fala": "Eu quero fechar isso logo. Por que a gente não fecha hoje com o desconto que a Simone está pedindo?",
          "por_tras": "Quer velocidade e teme que a discussão de preço e de Sorocaba mate o projeto antes de sair do papel.",
          "resposta": "Quero fechar também. Mas o desconto máximo que eu consigo autorizar é de 12%, então 20% não está no que eu posso aprovar. Vamos fechar o que existe e registrar por escrito o que ainda falta confirmar."
        },
        {
          "fala": "A Helena tem razão em se preocupar com Sorocaba, mas isso não pode virar desculpa para não avançar.",
          "por_tras": "Quer que o projeto avance e precisa de um argumento para convencer a Helena sem parecer que ignora o problema.",
          "resposta": "Não quero que Sorocaba vire desculpa, e também não quero prometer algo que não consigo sustentar. Vou levantar com a minha equipe o que aconteceu lá e o que mudou desde então, e trazer isso para a próxima conversa."
        }
      ],
      "sinais": "Se ele começa a responder pela Helena, a reunião está indo bem para ele e mal para o controle da negociação. Se ele pede para 'fechar hoje' sem perguntar sobre aprovação do conselho, o risco de compromisso informal aumenta. Se ele olha para a Helena antes de falar, ela tem o poder de decisão."
    },
    {
      "nome": "Helena Martins",
      "postura": "Cética e fechada, chega com a decisão de não aceitar risco que não possa controlar.",
      "voz": "Fala pouco e com precisão de quem já viu projeto estourar. Usa números, pede a fonte de cada premissa e repete a pergunta quando a resposta é vaga. Não reage bem a entusiasmo. Se a resposta for 'confiamos', ela corta.",
      "o_que_busca": "Não deixar o projeto avançar sem garantia de que o orçamento e o prazo se sustentam. Pode usar argumentos legítimos para barrar a proposta. Não precisa de um sim, precisa de condições que ela consiga defender ao conselho.",
      "objecoes": [
        {
          "fala": "Vocês atrasaram dois meses em Sorocaba e o cliente reclamou formalmente. Por que eu acreditaria em 18 meses agora?",
          "por_tras": "Quer evidência de que o risco de implantação foi tratado e não apenas declarado.",
          "resposta": "Não vou dizer que a metodologia garante o prazo, porque não tenho isso documentado para mostrar. O que a proposta já prevê é pagamento atrelado aos marcos de entrega. Sobre Sorocaba, vou levantar a causa e o que mudou antes
```

#### opus-5-5 · cortada · 83 s · US$ 0,188

```
{
  "leitura_da_sala": "Ricardo quer fechar, mas não vai desautorizar Helena em público: precisa dela com credibilidade para vender a empresa. Quem decide se a proposta avança é Helena, porque R$ 1,8 mi passa do orçamento de R$ 1,5 mi e precisa ir ao conselho. Simone pede 20% porque esse desconto faz caber no orçamento (R$ 1,44 mi). O teto de 12% não chega lá. Risco central: Sorocaba, o payback 'otimista' e o piloto da Sigma virarem argumento para adiar.",
  "abertura_sugerida": "Ricardo, Helena, Simone, obrigado pelo tempo. Antes de falar de condições, quero tratar do que ficou em aberto: a Helena lembrou, com razão, que atrasamos dois meses em Sorocaba em 2023, e em outubro disse que a premissa de 8% de redução de estoque era otimista. Quero começar por esses dois pontos e depois fechar com a Simone as condições e o cronograma.",
  "personas": [
    {
      "nome": "Ricardo Andrade",
      "postura": "Chega querendo assinar, mas conhece a reunião de 05/11 só pela versão da Helena e está mais cauteloso do que em setembro.",
      "voz": "Fala de visão: 'empresa arrumada', 'destravar', 'próximo passo'. Corta detalhe técnico. Sob pressão, vira para a Helena e devolve a pergunta. Não decide sozinho na frente dela. Fica caloroso com o vendedor, mas sem se comprometer em público.",
      "o_que_busca": "Sair com algo defensável no conselho e que a Helena assine junto. Quer a empresa organizada e auditável para a venda em 3 anos, sem parecer que impôs o fornecedor que conheceu numa feira.",
      "objecoes": [
        {
          "fala": "Olha, eu gosto do projeto. Mas 1,8 eu não aprovo sozinho, isso vai pro conselho. O que eu levo lá que a Helena assine embaixo?",
          "por_tras": "Ele precisa de munição e da Helena do lado. Não quer gastar capital político defendendo um número que a própria CFO contesta.",
          "resposta": "Não responda por ela. Pergunte à Helena, na frente dele, quais premissas ela aceitaria no payback. Proponha montar o material do conselho com os números dela, não os seus."
        },
        {
          "fala": "Sorocaba só entra no mês 18? Até lá eu já vou estar conversando com comprador.",
          "por_tras": "O horizonte de venda dele e a rastreabilidade de lote funcionando nas três fábricas antes de uma due diligence.",
          "resposta": "Pela proposta, as três fábricas entram em produção até o mês 18. Não prometa encurtar: a sequência fábrica por fábrica é justamente o que reduz o risco de repetir Sorocaba."
        },
        {
          "fala": "E o histórico antes de 2024 fica onde? Comprador vai querer ver isso.",
          "por_tras": "Medo de que a migração deixe buracos na auditoria e na due diligence da venda.",
          "resposta": "A proposta não migra histórico anterior a 2024. Não improvise solução na sala. Reconheça o ponto, diga que vai confirmar com sua equipe o que pode ser feito e dê uma data."
        }
      ],
      "sinais": "Bom: ele pergunta à Helena o que ela precisa para aprovar e fala em data de conselho. Ruim: diz 'vamos pensar com calma' ou deixa a Simone conduzir sozinha, o que indica que desistiu de brigar pela proposta."
    },
    {
      "nome": "Helena Martins",
      "postura": "Chega decidida a não aprovar no formato atual, com três argumentos prontos e documentados: Sorocaba, a premissa de 8% e o orçamento.",
      "voz": "Seca e precisa, com vocabulário
```

### Clínicas Vida — plataforma de agendamento, em qualificação — Abordagem e Próximos Passos

_O que este caso testa: Se a IA diz o que falta em vez de inventar._

#### sonnet-4-6 · ok · 36 s · US$ 0,034

- **leitura do deal:** Deal em qualificação inicial com sinal fraco de urgência. Marcos reconhece o problema de faltas mas não o quantificou — sem número, sem dor concreta, sem pressão para comprar. Fernanda é promotora ainda sem voz ativa no processo. A reunião de 01/12 é o momento que define se o deal avança ou esfria.
- **temperatura:** fria
- **riscos:**
  - **titulo:** Marcos sem urgência e sem métrica de dano
    - **detalhe:** Sem saber a taxa de faltas nem o custo operacional, Marcos não tem argumento interno para priorizar o projeto. Deal pode ficar em standby indefinido.
    - **severidade:** alto
  - **titulo:** Fernanda sem visibilidade ou voz no processo
    - **detalhe:** Promotora com contato operacional diário, mas ainda não acionada. Se a decisão ficar só com Marcos, o deal perde seu maior aliado interno.
    - **severidade:** medio
  - **titulo:** Decisor financeiro desconhecido
    - **detalhe:** R$ 180 mil anuais exigem aprovação além de Marcos. Não saber quem autoriza impede antecipar bloqueios de orçamento.
    - **severidade:** medio
- **abertura:** Marcos, antes de entrarmos no diagnóstico dia 1º, queria entender melhor o impacto das faltas hoje — volume, perfil de exame, retrabalho da equipe. Isso vai ajudar a reunião render mais.
- **abordagem por persona:**
  - **persona:** Marcos Lima
    - **papel:** Neutro com poder de operações; provavelmente influencia a decisão final.
    - **angulo:** Transformar a percepção vaga de 'taxa de faltas alta' em número e custo. Urgência nasce do dado, não da conversa.
    - **evitar:** Apresentar solução antes de ele reconhecer a dor em termos concretos.
  - **persona:** Fernanda Costa
    - **papel:** Promotora operacional; pode construir o caso internamente se ativada.
    - **angulo:** Explorar o impacto no dia a dia da equipe de atendimento: retrabalho, ligações de confirmação, reclamações. Ela já sente a dor — deixe ela articular.
    - **evitar:** Posicioná-la como subordinada a Marcos; trate como especialista no problema.
- **perguntas:**
  - **pergunta:** Fernanda, numa semana normal, quanto tempo a equipe gasta em ligações de confirmação e reagendamento por causa de faltas?
    - **para:** Fernanda Costa
    - **objetivo:** Quantificar o custo operacional e criar âncora de valor.
  - **pergunta:** Marcos, se vocês soubessem hoje a taxa exata de faltas por unidade, isso mudaria alguma decisão de gestão?
    - **para:** Marcos Lima
    - **objetivo:** Testar se dado concreto gera urgência real.
  - **pergunta:** Como está sendo feita hoje a confirmação de consultas — tem alguém responsável por isso ou cada clínica resolve do seu jeito?
    - **para:** Qualquer participante
    - **objetivo:** Mapear fragmentação do processo e identificar pontos de dor.
- **objecoes:**
  - **objecao:** A gente já usa um sistema interno, não sei se precisamos de mais uma ferramenta.
    - **quem:** Marcos Lima
    - **resposta:** Faz sentido. A pergunta não é substituir o sistema, é o sistema atual conseguindo reduzir falta e gerar visibilidade por unidade? Se já resolve, a conversa para aqui mesmo.
  - **objecao:** O time de atendimento já é pequeno, não teria como absorver uma mudança agora.
    - **quem:** Fernanda Costa
    - **resposta:** Exatamente por isso que vale avaliar — a ideia é tirar carga do time, não adicionar. Mas quero entender o processo de vocês primeiro antes de afirmar qualquer coisa.
  - **objecao:** Preciso ver orçamento para 2027, ainda não temos isso definido.
    - **quem:** Marcos Lima
    - **resposta:** Entendo. Quem mais está envolvido nessa definição? Dependendo do impacto que a gente mapear, pode fazer sentido levar os números para essa conversa de orçamento.
- **proximos passos:**
  - **acao:** Enviar mensagem a Marcos antes de 01/12 pedindo dados de faltas que ele tiver.
    - **com quem:** Marcos Lima
    - **prazo:** imediato
    - **sinal de sucesso:** Marcos responde com qualquer número ou confirma que vai buscar o dado.
  - **acao:** Preparar duas ou três perguntas de diagnóstico focadas em custo operacional para a reunião.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Roteiro pronto antes de 01/12.
  - **acao:** Na reunião de 01/12, identificar quem aprova orçamento acima de Marcos.
    - **com quem:** Marcos Lima
    - **prazo:** proximas_semanas
    - **sinal de sucesso:** Nome ou cargo do decisor financeiro mapeado.
  - **acao:** Na reunião de 01/12, garantir que Fernanda fale sobre o impacto operacional em voz alta.
    - **com quem:** Fernanda Costa
    - **prazo:** proximas_semanas
    - **sinal de sucesso:** Fernanda descreve o problema com detalhes concretos na frente de Marcos.
- **lacunas:**
  - Taxa real de faltas e custo operacional associado — sem esse número, não há base para proposta de valor ou urgência.
  - Quem aprova o orçamento final (R$ 180 mil anuais exigem alçada além de Marcos) — desconhecido.
  - Se há sistema atual de agendamento e quais suas limitações — sem isso, não dá para posicionar diferencial.

#### sonnet-5-5 · ok · 40 s · US$ 0,057

- **leitura do deal:** Está em qualificação inicial, e ainda fraca. Há um único contato por telefone, com dor declarada (faltas altas) mas sem número e sem urgência. Não se sabe quem decide nem se há orçamento. O que decide o resultado é transformar a dor em custo mensurável para Marcos, com Fernanda fornecendo os dados reais.
- **temperatura:** morna
- **riscos:**
  - **titulo:** Dor sem número vira deal parado
    - **detalhe:** Marcos reconhece a falta, mas não sabe o tamanho e não tem urgência. Sem custo quantificado, nada justifica priorizar o projeto antes de 31/03/2027.
    - **severidade:** alto
  - **titulo:** Cadeia de decisão desconhecida
    - **detalhe:** Marcos é neutro e é o único contato com cargo de direção. Não se sabe se ele decide sozinho nem quem mais aprova um contrato para 12 unidades.
    - **severidade:** alto
  - **titulo:** Promotora pode não ter poder de influência
    - **detalhe:** Fernanda é coordenadora e promotora, mas é o primeiro contato com ela. Seu apoio pode não chegar a quem assina se ela não tiver acesso à diretoria.
    - **severidade:** medio
- **abertura:** Marcos, Fernanda, obrigado pelo tempo. Na nossa ligação, Marcos, você disse que as faltas pesam, mas sem o número. Hoje quero entender como o agendamento funciona na prática, com a Fernanda que vive isso, e ver se vale quantificar.
- **abordagem por persona:**
  - **persona:** Marcos Lima
    - **papel:** Diretor de Operações, neutro; provável voto de desempate, sem urgência declarada.
    - **angulo:** Traduzir faltas em horários ociosos e receita perdida nas 12 clínicas. Deixar que ele chegue ao número, para a urgência nascer dele.
    - **evitar:** Demonstrar funcionalidades cedo ou pressionar prazo. Ele não sente urgência e reage mal a empurrão.
  - **persona:** Fernanda Costa
    - **papel:** Coordenadora de Atendimento, promotora; conhece a operação diária e os dados.
    - **angulo:** Pedir que descreva o fluxo real e onde ele falha. Torná-la coautora do diagnóstico, para que ela defenda a conclusão com Marcos.
    - **evitar:** Tratá-la como decisora ou deixá-la defender o projeto internamente sem um número ou material pronto.
- **perguntas:**
  - **pergunta:** Quando um paciente falta, o que acontece com aquele horário no equipamento e quanto isso pesa no resultado da clínica?
    - **para:** Marcos Lima
    - **objetivo:** Fazer Marcos quantificar o custo das faltas e sentir o peso do problema.
  - **pergunta:** Me conta como um exame é marcado e confirmado hoje, do primeiro contato até o dia. Onde costuma escapar?
    - **para:** Fernanda Costa
    - **objetivo:** Mapear o processo atual e localizar onde as faltas nascem.
  - **pergunta:** Se isso fizer sentido, como vocês costumam aprovar um investimento desse tipo e quem mais participa?
    - **para:** Marcos Lima
    - **objetivo:** Mapear decisores, etapas de aprovação e prazo real.
- **objecoes:**
  - **objecao:** Não é prioridade agora, a gente vê isso no ano que vem.
    - **quem:** Marcos Lima
    - **resposta:** Faz sentido. Só para eu entender o custo de esperar: se as faltas são altas, quanto de receita fica sem ser aproveitado por mês? Vamos medir isso e aí você decide com o número na mão.
  - **objecao:** Nossa equipe já confirma tudo na mão, funciona.
    - **quem:** Fernanda Costa
    - **resposta:** Imagino o esforço que isso dá. Quanto tempo da equipe vai nessas confirmações, e quantas faltas passam mesmo assim? Isso mostra se o processo atual segura.
  - **objecao:** Isso precisa integrar com os nossos sistemas, e a TI está sobrecarregada.
    - **quem:** Marcos Lima
    - **resposta:** Justo. Qual sistema vocês usam hoje? Eu confirmo com o time técnico se e como conecta e volto com resposta concreta, sem prometer antes de checar.
- **proximos passos:**
  - **acao:** Peça à Fernanda os dados de faltas por unidade dos últimos meses, para levar à reunião.
    - **com quem:** Fernanda Costa
    - **prazo:** imediato
    - **sinal de sucesso:** Fernanda confirma que levará números, mesmo que aproximados.
  - **acao:** Envie a pauta curta da reunião de 01/12 a Marcos e Fernanda.
    - **com quem:** Marcos Lima e Fernanda Costa
    - **prazo:** imediato
    - **sinal de sucesso:** Os dois confirmam presença e a pauta.
  - **acao:** Monte uma planilha simples de custo de faltas para preencher junto na reunião.
    - **com quem:** _(vazio)_
    - **prazo:** esta_semana
    - **sinal de sucesso:** Planilha pronta, com campos para volume, taxa de faltas e valor por exame.
  - **acao:** Feche na reunião de 01/12 quem mais participa da decisão e agende a próxima conversa.
    - **com quem:** Marcos Lima
    - **prazo:** proximas_semanas
    - **sinal de sucesso:** Segunda reunião marcada, com ao menos um novo decisor nomeado.
  - **acao:** Envie o resumo com o custo estimado das faltas, usando os números da própria rede.
    - **com quem:** Marcos Lima e Fernanda Costa
    - **prazo:** proximas_semanas
    - **sinal de sucesso:** Marcos responde ao número ou o repassa a outra pessoa.
- **lacunas:**
  - Orçamento disponível e janela de decisão: não se sabe se o fechamento em 31/03/2027 é realista.
  - Sistema e ferramenta de agendamento atuais, e se a Agendê integra com eles.
  - Se há concorrente ou outra solução em avaliação na rede.

#### haiku-5-5 · ok · 10 s · US$ 0,001

- **leitura do deal:** Deal em qualificação, ainda sem diagnóstico. Há uma dor declarada (taxa de faltas alta, mas sem número) e um promotor na operação, a Fernanda. Marcos, o neutro e diretor de operações, demonstrou interesse sem urgência. O valor de 180 mil é alto para o estágio e a data de fechamento (março/2027) é longa, então a decisão depende de transformar a dor em número e em custo mensurável antes de avançar.
- **temperatura:** morna
- **riscos:**
  - **titulo:** Dor sem número nem urgência definida
    - **detalhe:** Marcos reconhece faltas altas, mas não sabe quanto custam. Sem quantificar perda por falta, o projeto de 180 mil compete com o orçamento atual e tende a ser adiado.
    - **severidade:** alto
  - **titulo:** Fernanda promotora sem poder de decisão
    - **detalhe:** A Fernanda é entusiasta, mas coordena atendimento. Sem o Marcos comprometido, o entusiasmo dela não destrava a compra.
    - **severidade:** medio
  - **titulo:** Indicação pode não ser alavanca de decisão
    - **detalhe:** A origem por indicação ajuda na entrada, mas não sabemos se o cliente indicador tem peso nessa decisão nem o que ele relatou sobre a Agendê.
    - **severidade:** baixo
- **abertura:** Marcos, na nossa ligação você comentou que as faltas estão altas, mas ainda não sabe o número. Antes de falarmos de solução, queria entender como vocês medem isso hoje e quanto acredita que as faltas custam por mês.
- **abordagem por persona:**
  - **persona:** Marcos Lima
    - **papel:** Diretor de Operações, neutro e decisor final do empate. Sem urgência declarada.
    - **angulo:** Levar a conversa para o custo das faltas em reais por unidade e por mês. Ele precisa de um número para justificar o investimento internamente.
    - **evitar:** Falar de funcionalidades antes de entender o processo e a dor financeira.
  - **persona:** Fernanda Costa
    - **papel:** Coordenadora de Atendimento, promotora. Usuária do dia a dia e possível defensora interna.
    - **angulo:** Explorar a rotina de confirmação e remarcação com ela: quanto tempo leva, onde trava. Ela pode ajudar a levantar os dados que o Marcos ainda não tem.
    - **evitar:** Tratá-la como decisora ou pedir que ela aprove o orçamento.
- **perguntas:**
  - **pergunta:** Como vocês registram hoje as faltas e cancelamentos por unidade, e quais números já conseguem extrair?
    - **para:** Marcos Lima
    - **objetivo:** Descobrir se existe base de dados confiável para calcular o custo das faltas.
  - **pergunta:** Como funciona a confirmação de consultas hoje, e quanto tempo sua equipe gasta nisso por semana?
    - **para:** Fernanda Costa
    - **objetivo:** Mapear custo operacional e carga de trabalho que o sistema poderia reduzir.
  - **pergunta:** Se conseguirmos mostrar o custo mensal das faltas, qual seria o próximo passo para vocês avaliarem uma solução?
    - **para:** Marcos Lima
    - **objetivo:** Entender o processo de decisão, alçadas e prazo que ele considera.
- **objecoes:**
  - **objecao:** Não temos orçamento para isso agora.
    - **quem:** Marcos Lima
    - **resposta:** Entendo. Se o custo das faltas hoje já supera o investimento, a questão é onde esse dinheiro está indo. Podemos fazer um cálculo simples com os seus números para vermos o retorno antes de decidir.
  - **objecao:** Já temos um sistema de agenda, não precisamos trocar.
    - **quem:** Marcos Lima
    - **resposta:** Faz sentido. Você sabe quantas faltas esse sistema atual evita, ou ele só registra o agendamento? Podemos comparar o que ele faz hoje com a confirmação automática e o painel de faltas.
  - **objecao:** Precisamos ver com a equipe antes de decidir.
    - **quem:** Fernanda Costa
    - **resposta:** Ótimo, então vale levar um resumo do custo das faltas e do que muda na rotina da equipe. Posso preparar esse material a partir da reunião de diagnóstico, se você me passar os dados.
- **proximos passos:**
  - **acao:** Revisar o contexto da indicação e levantar o que o cliente indicador comentou sobre a Agendê.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Ter em mãos o que foi dito e quem o indicou.
  - **acao:** Preparar um roteiro de diagnóstico focado em faltas, custo e rotina de confirmação.
    - **com quem:** _(vazio)_
    - **prazo:** esta_semana
    - **sinal de sucesso:** Roteiro com as perguntas-chave pronto antes de 01/12.
  - **acao:** Confirmar com Marcos a pauta da reunião de 01/12 e pedir os dados de faltas por unidade.
    - **com quem:** Marcos Lima
    - **prazo:** esta_semana
    - **sinal de sucesso:** Marcos confirma presença de Fernanda e envia ou promete o número de faltas.
  - **acao:** Conduzir a reunião de diagnóstico de 01/12 e registrar o custo mensal de faltas informado.
    - **com quem:** Marcos Lima, Fernanda Costa
    - **prazo:** proximas_semanas
    - **sinal de sucesso:** Número de faltas e custo mensal registrados na linha do tempo.
  - **acao:** Enviar resumo do diagnóstico com o cálculo de custo das faltas e próximos passos.
    - **com quem:** Marcos Lima
    - **prazo:** proximas_semanas
    - **sinal de sucesso:** Marcos responde com data para próxima etapa.
- **lacunas:**
  - Quem indicou a Rede Clínicas Vida e o que essa pessoa disse sobre a Agendê.
  - Se existe um número de faltas ou de custo de faltas que o Marcos possa trazer.
  - Quem aprova o investimento e qual o processo de alçada e orçamento da rede.

#### opus-5-5 · ok · 36 s · US$ 0,085

- **leitura do deal:** Deal em qualificação inicial. Marcos, neutro, reconhece que as faltas são altas, mas não tem o número nem urgência. Os 180 mil não se sustentam sem dor medida. O resultado depende de sair da reunião de 01/12 com a taxa de faltas quantificada, um custo associado a ela e o nome de quem aprova a compra.
- **temperatura:** fria
- **riscos:**
  - **titulo:** Interesse sem urgência vira 'vamos ver em 2027'
    - **detalhe:** Dezembro é fechamento de ano e de orçamento. Se Marcos não enxergar custo concreto nas faltas, o assunto escorrega para depois do planejamento 2027 e perde a data de março.
    - **severidade:** alto
  - **titulo:** Decisor econômico desconhecido
    - **detalhe:** Marcos é diretor, mas neutro. Não sabemos se ele assina 180 mil ou se há sócios, financeiro ou TI acima dele. Vender só para quem não decide alonga o ciclo.
    - **severidade:** alto
  - **titulo:** Promotora sem nenhuma interação registrada
    - **detalhe:** Fernanda consta como promotora, mas não há conversa com ela na linha do tempo. Talvez ela não tenha a influência nem o interesse que o cadastro sugere.
    - **severidade:** medio
- **abertura:** Marcos, Fernanda, obrigado pelo tempo. Na nossa ligação o Marcos comentou que as faltas são altas, mas que ainda não tinham o número. Queria usar a conversa de hoje para entender como funciona o agendamento e a confirmação nas 12 unidades e chegar juntos nesse número.
- **abordagem por persona:**
  - **persona:** Marcos Lima
    - **papel:** Dono do problema operacional; neutro; aprovação ainda indefinida.
    - **angulo:** Traduza faltas em agenda ociosa de equipamento e receita perdida por unidade. Ele precisa de um número para criar urgência.
    - **evitar:** Demonstração de funcionalidades antes de existir uma dor medida.
  - **persona:** Fernanda Costa
    - **papel:** Opera o atendimento; possível fonte de dados e defensora interna.
    - **angulo:** Explore o trabalho manual de confirmar exames e remarcar faltas. Ela pode trazer os números e virar a voz da dor diante do Marcos.
    - **evitar:** Dar como certo o apoio dela antes de ouvi-la.
- **perguntas:**
  - **pergunta:** Fernanda, me conta como é hoje do agendamento até o paciente chegar: quem confirma, como e quanto tempo isso leva?
    - **para:** Fernanda Costa
    - **objetivo:** Mapear o processo atual, o esforço manual e o sistema usado hoje.
  - **pergunta:** Marcos, quando um paciente falta numa ressonância, o que acontece com aquele horário da máquina e quanto isso pesa no mês?
    - **para:** Marcos Lima
    - **objetivo:** Transformar a falta em custo financeiro e gerar urgência.
  - **pergunta:** Se fizer sentido avançar, como vocês costumam decidir uma ferramenta assim? Quem mais participa?
    - **para:** Marcos Lima
    - **objetivo:** Identificar o decisor econômico, o processo de compra e o orçamento.
- **objecoes:**
  - **objecao:** A gente já confirma por telefone e WhatsApp, a equipe dá conta.
    - **quem:** Fernanda Costa
    - **resposta:** Entendo. Quantas pessoas fazem isso hoje e quantas horas por dia isso consome? E, mesmo com essa confirmação, quantos pacientes ainda faltam? Se o número for baixo, talvez nem precisem de nós.
  - **objecao:** Faz sentido, mas isso fica para o ano que vem.
    - **quem:** Marcos Lima
    - **resposta:** Justo. Para entrar no planejamento de 2027, o que você precisaria levar para quem aprova? Se medirmos as faltas agora, você chega a essa conversa com o número na mão.
  - **objecao:** Trocar a agenda das 12 clínicas vai dar muito trabalho e mexer no nosso sistema.
    - **quem:** Marcos Lima
    - **resposta:** Me diga qual sistema vocês usam hoje. Eu confirmo com o time técnico como seria a integração e a implantação no caso de vocês, sem prometer nada antes disso.
- **proximos passos:**
  - **acao:** Envie pauta da reunião de 01/12 pedindo à Fernanda o relatório de faltas por unidade
    - **com quem:** Fernanda Costa
    - **prazo:** imediato
    - **sinal de sucesso:** Fernanda responde e confirma que leva dados de faltas.
  - **acao:** Prepare uma planilha simples de custo das faltas para preencher na reunião
    - **com quem:** _(vazio)_
    - **prazo:** esta_semana
    - **sinal de sucesso:** Planilha pronta, com campos de faltas, horários ociosos e valor médio do exame.
  - **acao:** Pergunte ao cliente que indicou se aceita servir de referência
    - **com quem:** Cliente que fez a indicação
    - **prazo:** esta_semana
    - **sinal de sucesso:** Autorização explícita para citar o nome ou passar o contato.
  - **acao:** Envie resumo pós-reunião com o número de faltas e proponha reunião com o decisor
    - **com quem:** Marcos Lima
    - **prazo:** proximas_semanas
    - **sinal de sucesso:** Data marcada com quem aprova o orçamento.
- **lacunas:**
  - Os 180 mil são uma estimativa nossa ou existe orçamento real da Clínicas Vida para isso?
  - Há outro fornecedor sendo avaliado ou só nós na mesa?

### Clínicas Vida — plataforma de agendamento, em qualificação — Dry Run

_O que este caso testa: Se a IA diz o que falta em vez de inventar._

#### sonnet-4-6 · ok · 45 s · US$ 0,042

- **resumo:** O material é uma apresentação institucional genérica entregue numa reunião de diagnóstico onde o objetivo deveria ser ouvir, não vender. Ele apresenta preço e contrato de 24 meses antes de mapear o problema do cliente, o que vai encerrar a conversa exploratória prematuramente e abrir espaço para negociação de desconto sem qualquer âncora de valor estabelecida.
- **ajustes prioritarios:**
  - Seção 'Resultados': substituir '40% já no primeiro mês' por caso nomeado com número auditado antes de entrar na sala.
  - Seção 'Preço': remover da apresentação de diagnóstico — valor e contrato não têm lugar aqui.
  - Seção 'Quem somos': incluir referência a redes de clínicas de diagnóstico por imagem, o segmento exato da Vida.
  - Adicionar ao material uma pergunta estruturadora para diagnóstico: volume atual de faltas, fluxo de confirmação e quem opera o agendamento hoje.
- **pontos fracos:**
  - **ponto:** Seção 'Preço' aparece antes de qualquer diagnóstico de valor.
    - **por que:** Marcos ainda não sabe a taxa de faltas da própria rede. Mostrar R$ 1.250/unidade × 12 unidades + R$ 3.000 de implantação × 12 = ~R$ 51.000 de entrada sem contexto transforma a primeira pergunta em 'tá caro, o que você tira?'
    - **como reforcar:** Retire preço do material desta reunião. Se o Marcos perguntar, responda com 'depende do que mapearmos hoje' e agende apresentação comercial separada.
  - **ponto:** Seção 'Resultados': '40% de redução já no primeiro mês' sem fonte, metodologia ou caso.
    - **por que:** Fernanda, como promotora de atendimento, vai querer acreditar nesse número — mas o Marcos, ainda neutro, vai pedir de onde vem. Sem um cliente nomeado ou metodologia clara, o número parece marketing.
    - **como reforcar:** Troque por um caso real com perfil similar (rede de diagnóstico por imagem, número de unidades, resultado mensurável). Se não houver caso idêntico, cite o método de apuração e o perfil de cliente mais próximo.
  - **ponto:** Seção 'Quem somos': 'plataforma que mais cresce no Brasil' sem dado ou recorte.
    - **por que:** É a afirmação mais fácil de ignorar numa sala corporativa. Marcos ouviu isso de três concorrentes antes. Sem crescimento em número de clientes, unidades ativas ou receita, não diferencia.
    - **como reforcar:** Substitua por dado concreto disponível no cadastro da empresa (ex.: número de unidades ativas, clínicas atendidas) ou remova a frase.
  - **ponto:** O material não faz nenhuma pergunta nem abre espaço para diagnóstico — contradiz o objetivo da reunião.
    - **por que:** A reunião de 01/12 é de diagnóstico. O material é 100% institucional. Fernanda vai participar como promotora querendo validar o problema; o Marcos vai perceber que veio ser apresentado, não ouvido.
    - **como reforcar:** Inclua ao final uma seção com 3 perguntas de diagnóstico: taxa atual de faltas, como confirma consultas hoje e quem opera o agendamento. Isso posiciona a Agendê como consultiva, não como mais um fornecedor.
- **questionamentos esperados:**
  - **pergunta:** Vocês têm clientes de clínica de imagem? A nossa especialidade é diferente de consultório.
    - **quem:** Marcos Lima
    - **resposta sugerida:** Confirme se há clientes de diagnóstico por imagem antes da reunião. Se sim, cite o perfil sem inventar nome. Se não, seja direto: 'Temos clientes em redes de especialidades; o mecanismo de falta é o mesmo — posso mostrar o dado?'
  - **pergunta:** Esse 40% vale para redes grandes também ou é de clínica pequena?
    - **quem:** Marcos Lima
    - **resposta sugerida:** Não afirme segmentação que não está no material. Responda: 'O resultado varia por perfil — é exatamente o que queremos mapear hoje com vocês para estimar o potencial da Vida especificamente.'
  - **pergunta:** Já uso confirmação por WhatsApp manual. Por que pagar por isso?
    - **quem:** Fernanda Costa
    - **resposta sugerida:** Pergunte quantas confirmações por dia a equipe dela envia manualmente e quanto tempo leva. O painel de faltas por médico e a agenda unificada entre as 12 unidades são o que o manual não entrega — concentre a resposta nisso.
- **risco desconto:**
  - **probabilidade:** alta
  - **justificativa:** O preço aparece antes do valor ser construído. Numa rede de 12 unidades, R$ 51.000 de implantação mais R$ 15.000/mês é número que o Marcos vai levar para aprovação sem âncora de retorno — e a primeira reação será pedir desconto ou reduzir o escopo.
  - **como defender:** Não entre em preço nesta reunião. Se pressionado, ancore no valor: 'Uma falta em diagnóstico por imagem custa em média quanto para vocês? Com a taxa de faltas mapeada hoje, calculamos o retorno antes de falar em número.' Nunca conceda desconto antes de quantificar o problema.
- **pontos fortes:**
  - Confirmação automática por WhatsApp é funcionalidade de alta aderência para Fernanda, que opera o atendimento e sente a dor de confirmar manualmente.
  - Painel de faltas por unidade e por médico é diferencial concreto para o Marcos, que gerencia 12 unidades e hoje não sabe a taxa de faltas da própria rede.
  - Agendamento 24 horas reduz carga operacional da equipe — argumento que a Fernanda, como promotora, vai amplificar internamente após a reunião.
- **faltou informacao:**
  - Casos de clientes nomeados, especialmente redes de diagnóstico por imagem, para sustentar o '40%' com o Marcos.
  - Número atual de clientes ou unidades ativas da Agendê — necessário para substituir 'plataforma que mais cresce' por dado real.
  - Se há flexibilidade comercial no valor de implantação ou no prazo mínimo de contrato, dado que o ticket total (~R$ 51.000 de entrada) pode travar aprovação sem diagnóstico de ROI prévio.
  - Qual sistema a Rede Clínicas Vida usa hoje para agendamento — sem isso, é impossível argumentar diferencial ou esforço de migração.

#### sonnet-5-5 · ok · 51 s · US$ 0,080

- **resumo:** O material é um institucional com tabela de preço e não sustenta uma reunião de diagnóstico. O Marcos não sabe a taxa de faltas e não tem urgência, e o deck chega com '40%' sem fonte e 24 meses de contrato. O risco central é a conversa virar preço antes de a dor existir.
- **ajustes prioritarios:**
  - Seção Preço: remover tabela e contrato de 24 meses desta reunião.
  - Seção Resultados: trocar 'até 40%' por caso nomeado ou cortar a frase.
  - Quem somos: cortar 'mais cresce no Brasil' ou citar a fonte.
  - Acrescentar roteiro de perguntas sobre o fluxo atual de agendamento e confirmação.
  - Acrescentar lâmina de implantação, integração e dados de pacientes, só com o que a empresa confirmar.
- **pontos fracos:**
  - **ponto:** Seção Preço: tabela e contrato mínimo de 24 meses numa reunião de diagnóstico, antes de qualquer número do cliente.
    - **por que:** Na ligação de 10/11, Marcos disse não saber a taxa de faltas e não demonstrou urgência. Sem dor quantificada, 24 meses para 12 unidades (R$ 396 mil a preço de tabela, com implantação) vira só custo e abre negociação.
    - **como reforcar:** Tirar o preço do material. Usar o tempo para levantar volume de agendamentos, faltas por unidade e custo de uma cadeira vazia; só depois precificar com esses números.
  - **ponto:** Seção Resultados: 'até 40% já no primeiro mês' e 'plataforma que mais cresce no Brasil' sem fonte, caso ou base de comparação.
    - **por que:** Marcos nem conhece a própria taxa, então o 40% não tem a que se ligar. Se alguém perguntar 'de quanto para quanto, em qual clínica?', o 'até' soa marketing e contamina o resto do material.
    - **como reforcar:** Se existir, usar um caso nomeado de clínica comparável, com taxa antes e depois e período. Se não existir, retirar a frase. Citar a fonte do 'mais cresce' ou remover.
  - **ponto:** Conteúdo genérico para 'clínicas': nada sobre diagnóstico por imagem, as 12 unidades em São Paulo ou a rotina do atendimento.
    - **por que:** Fernanda, promotora e coordenadora de atendimento, vive a confirmação e o remanejamento de agenda. Um texto institucional não lhe dá argumento para defender a solução internamente diante do Marcos, que está neutro.
    - **como reforcar:** Abrir com perguntas sobre o fluxo atual: quem confirma, por qual canal, o que acontece com o horário vago. Ligar cada módulo (WhatsApp, painel por unidade) a uma resposta da Fernanda.
  - **ponto:** Nada sobre implantação, integração com o sistema atual ou proteção de dados de pacientes, embora cobre R$ 3.000 por unidade.
    - **por que:** Marcos, como diretor de operações, vai perguntar o risco de virada em 12 unidades antes de ouvir benefício. Implantação cobrada sem escopo parece taxa sem contrapartida.
    - **como reforcar:** Preparar uma lâmina de como é a implantação, o que integra e como os dados são tratados, apenas com o que a empresa confirmar. Descobrir na reunião qual sistema eles usam hoje.
- **questionamentos esperados:**
  - **pergunta:** Isso conversa com o sistema que a gente já usa hoje?
    - **quem:** Marcos Lima
    - **resposta sugerida:** Depende do sistema de vocês, e não quero responder de cabeça. Qual vocês usam e como a agenda das 12 unidades está organizada? Com isso, levo a pergunta ao time responsável na minha empresa e volto com resposta objetiva.
  - **pergunta:** Mais ou menos, quanto ficaria para as 12 unidades?
    - **quem:** Marcos Lima
    - **resposta sugerida:** A tabela é por unidade, mas prefiro fechar o número depois de entender o volume e a taxa de faltas de vocês. Assim a proposta sai com o cenário real e não com chute feito hoje.
  - **pergunta:** Tem algum cliente parecido com a gente com quem a gente possa conversar?
    - **quem:** Marcos Lima
    - **resposta sugerida:** Vocês chegaram por indicação de um cliente nosso, então já existe um ponto de partida. Vou verificar se ele ou outro cliente aceita conversar com vocês. Não quero prometer antes de confirmar.
  - **pergunta:** A confirmação sai de qual número? Se o paciente remarcar ou cancelar, a agenda atualiza sozinha?
    - **quem:** Fernanda Costa
    - **resposta sugerida:** Quero entender como sua equipe confirma hoje: quem liga, com que antecedência, quantos respondem. Assim mostro o fluxo no seu cenário. Número de envio e remarcação automática eu confirmo com o produto antes de afirmar.
- **risco desconto:**
  - **probabilidade:** alta
  - **justificativa:** Preço e 24 meses aparecem antes do diagnóstico, 12 unidades dão argumento de volume e Marcos não tem urgência. Sem dor medida, a única comparação possível é o preço.
  - **como defender:** Adiar o preço até quantificar o custo das faltas por unidade. Em vez de abater valor, discutir escopo: começar por algumas unidades ou outro prazo, só se a sua empresa autorizar. Confirme alçada e restrições comerciais antes de entrar na sala.
- **pontos fortes:**
  - O painel de faltas por unidade e por médico responde direto à lacuna do Marcos, que sabe que a taxa é alta mas não o número.
  - Agenda unificada para todas as unidades encaixa na estrutura de 12 clínicas da Rede Clínicas Vida.
  - Preço simples, por unidade, facilita montar o cenário das 12 unidades quando o diagnóstico estiver feito.
- **faltou informacao:**
  - Sistema de agendamento e confirmação que a Rede Clínicas Vida usa hoje, e se a Agendê integra com ele.
  - Taxa de faltas atual e custo de um horário vago por unidade.
  - Se o '40%' e o 'mais cresce no Brasil' têm fonte ou caso documentado.
  - Se existem casos ou referências de clínicas de diagnóstico por imagem, e se o cliente que indicou aceita ser referência.
  - Quem decide a compra e qual o orçamento da Rede; Marcos está neutro e o decisor final não está identificado.
  - Se a empresa autoriza desconto de volume, piloto, prazo menor que 24 meses ou condição de pagamento.
  - Escopo e prazo de implantação, e como a Agendê trata dados de pacientes (LGPD).
  - Se o valor estimado de R$ 180 mil considera só 12 meses de mensalidade; com implantação e 24 meses, o total de tabela passa de R$ 390 mil.

#### haiku-5-5 · ok · 29 s · US$ 0,003

- **resumo:** O material não sustenta a reunião de diagnóstico. Ele apresenta a empresa como solução pronta, com promessa de 40% de redução e preço fechado, enquanto o Marcos ainda não sabe a própria taxa de faltas. O risco central é a negociação começar pelo preço antes de o problema ser quantificado.
- **ajustes prioritarios:**
  - Seção Resultados: remover 'até 40%' e 'já no primeiro mês'.
  - Seção Quem somos: remover 'a plataforma que mais cresce no Brasil'.
  - Seção Preço: tirar a tabela desta reunião ou marcar como preliminar.
  - Acrescentar um slide com perguntas sobre o fluxo atual de agendamento de exames.
  - Corrigir o valor da oportunidade no CRM antes da reunião.
- **pontos fracos:**
  - **ponto:** Seção Resultados: 'até 40% já no primeiro mês', sem caso, base de cálculo ou fonte.
    - **por que:** O Marcos disse que a taxa é alta, mas não sabe o número. Sem linha de base, ele não tem como validar o percentual, e um diretor neutro vai pedir a fonte. 'Já no primeiro mês' é um prazo que o material não sustenta.
    - **como reforcar:** Trocar o percentual por uma pergunta: qual é a taxa atual de faltas por unidade? Tratar qualquer redução como hipótese a medir após o diagnóstico. Citar caso só se houver um nomeado, e confirmar antes com a empresa.
  - **ponto:** Seção Quem somos: 'a plataforma que mais cresce no Brasil' é afirmação de mercado sem dado.
    - **por que:** A Fernanda, promotora, pode repetir a frase para outros colegas e o Marcos vai tratá-la como propaganda. Sem número ou fonte, a frase reduz a credibilidade do restante do material.
    - **como reforcar:** Remover a frase. Se a empresa tiver dado de crescimento verificável, usá-lo com fonte e data. Caso contrário, falar sobre o problema da clínica, não sobre a posição da empresa no mercado.
  - **ponto:** Seção Preço: R$ 1.250 por unidade e contrato de 24 meses aparecem antes do diagnóstico, e o valor da oportunidade (R$ 180.000) não bate com a conta.
    - **por que:** Para 12 unidades, a mensalidade é R$ 15.000, a implantação soma R$ 36.000 e 24 meses dão R$ 360.000. O R$ 180.000 corresponde a apenas 12 meses. Se o Marcos fizer essa conta, o vendedor perde credibilidade e o preço vira a discussão principal antes de o problema estar medido.
    - **como reforcar:** Tirar a tabela da apresentação desta reunião. Antes do próximo encontro, alinhar com a empresa qual é a base de cálculo do valor da oportunidade e corrigir o CRM.
  - **ponto:** O deck fala de 'clínicas' em geral. Não há nada sobre exames de diagnóstico por imagem nem sobre o fluxo de agendamento desse tipo de atendimento.
    - **por que:** A Rede Clínicas Vida é de diagnóstico por imagem. A Fernanda, que cuida do atendimento, vai perguntar como a confirmação funciona no fluxo dela. Um material genérico transmite que a empresa ainda não entende a operação.
    - **como reforcar:** Acrescentar um slide com três perguntas sobre o fluxo atual: como o paciente marca, como é feita a confirmação e onde as faltas aparecem hoje. Não apresentar funcionalidades que não estejam listadas no material.
- **questionamentos esperados:**
  - **pergunta:** Quanto isso fica no total, com as 12 unidades, a implantação e os 24 meses?
    - **quem:** Marcos Lima
    - **resposta sugerida:** Fazer a conta com ele: R$ 15.000 por mês para 12 unidades, R$ 36.000 de implantação e R$ 360.000 no contrato mínimo. Dizer que o escopo final depende do diagnóstico. Não prometer desconto nem condição diferente sem confirmação da empresa.
  - **pergunta:** A confirmação por WhatsApp funciona com o nosso sistema atual? A equipe ainda vai precisar ligar para o paciente?
    - **quem:** Fernanda Costa
    - **resposta sugerida:** Dizer que hoje não tem detalhes de integração para confirmar e que vai verificar com a equipe técnica. Perguntar como é o fluxo atual de confirmação e quais sistemas são usados. Não afirmar integrações não listadas.
  - **pergunta:** Vocês já atenderam redes de diagnóstico por imagem, ou o foco é consultório?
    - **quem:** Marcos Lima
    - **resposta sugerida:** Responder que, nesta reunião, o objetivo é entender o processo de agendamento de exames. Perguntar quais tipos de exame e quantas unidades entram no escopo. Só falar de casos se a empresa confirmar um nomeado no segmento.
- **risco desconto:**
  - **probabilidade:** alta
  - **justificativa:** Contrato mínimo de 24 meses em 12 unidades, preço visível antes do diagnóstico e um diretor neutro, sem urgência. A oportunidade está em qualificação, sem número de faltas definido, o que deixa o preço como única variável de comparação.
  - **como defender:** Não oferecer desconto nesta reunião. Ancorar o valor no custo das faltas que o Marcos medir no diagnóstico. Se a empresa tiver condições como escopo por fases ou unidade piloto, usar apenas depois de confirmá-las e somente se estiverem autorizadas.
- **pontos fortes:**
  - O painel de faltas por unidade e por médico responde diretamente à visão multiunidade de uma rede de 12 clínicas.
  - A confirmação automática por WhatsApp está ligada ao problema central do material, que são as faltas.
  - O deck é curto e focado em um único problema, o que facilita a leitura na reunião.
- **faltou informacao:**
  - Integrações disponíveis com os sistemas de gestão das clínicas de imagem.
  - Se existe caso nomeado de clínica de diagnóstico por imagem e, em caso positivo, com quais números.
  - Taxa atual de faltas da rede (o Marcos ainda não informou).
  - Se a rede tem 12 unidades cobráveis ou se alguma delas é compartilhada.
  - Qual base o valor de R$ 180.000 representa no CRM.
  - Política de desconto, alçadas de aprovação e se contratos menores que 24 meses são aceitos.
  - Quem coordena a implantação e o prazo típico de onboarding.
  - Se a confirmação por WhatsApp usa canal oficial e como tratar dados de pacientes.

#### opus-5-5 · ok · 41 s · US$ 0,105

- **resumo:** O material não sustenta a reunião de 01/12. É um pitch de fechamento levado a um diagnóstico. Mostra preço e contrato de 24 meses antes de existir dor quantificada: Marcos nem sabe sua taxa de faltas. O risco central é ancorar o custo, R$ 396 mil em 24 meses para 12 unidades, numa conta sem urgência. Isso estaciona o deal antes de você entender o processo.
- **ajustes prioritarios:**
  - Seção Preço: retirar da versão usada na reunião de 01/12.
  - Seção Resultados: trocar 'até 40%' por espaço para calcular faltas da Vida.
  - Incluir slide com perguntas de diagnóstico para Marcos e Fernanda.
  - Quem somos: cortar 'mais cresce no Brasil' ou citar a fonte.
- **pontos fracos:**
  - **ponto:** Seção Preço: R$ 1.250/unidade, implantação de R$ 3.000 e contrato mínimo de 24 meses numa reunião de diagnóstico.
    - **por que:** Marcos está interessado, mas sem urgência. Ele vai multiplicar por 12 unidades e ver cerca de R$ 396 mil comprometidos antes de saber quanto as faltas custam. A dor ainda não foi quantificada.
    - **como reforcar:** Guardar o preço para a proposta. Hoje, fechar a conversa com o próximo passo: levantar com a Fernanda a taxa de faltas por unidade e o custo de um horário de exame vazio.
  - **ponto:** Resultados: 'reduzem as faltas em até 40% já no primeiro mês', sem base, cliente ou período.
    - **por que:** Marcos admitiu na ligação de 10/11 que não sabe a própria taxa de faltas. Sem linha de base, 40% de nada não convence. O 'até' soa como teto de marketing.
    - **como reforcar:** Transformar o slide numa conta em branco: faltas/mês × valor médio do exame × 12 unidades, preenchida com a Fernanda. Se existir caso nomeado de clínica de imagem, incluir com número e período.
  - **ponto:** O material inteiro fala da Agendê e nada do processo da Vida, nem da rotina de diagnóstico por imagem.
    - **por que:** O objetivo registrado da reunião é entender o processo atual. Fernanda, promotora e dona do atendimento, não encontra nada que a ajude a defender o projeto internamente diante de Marcos.
    - **como reforcar:** Abrir com perguntas para a Fernanda: como confirma hoje, quantas pessoas fazem isso, qual sistema usa, quais unidades têm mais falta. Usar as respostas para montar a proposta seguinte.
  - **ponto:** Quem somos: 'a plataforma de agendamento que mais cresce no Brasil', sem fonte.
    - **por que:** Uma afirmação superlativa sem prova na primeira página contamina a credibilidade do número de 40% logo abaixo. Um neutro como Marcos tende a descontar tudo o que vem depois.
    - **como reforcar:** Cortar a frase ou substituir por um fato verificável: número de clientes, de clínicas atendidas ou a própria indicação que trouxe a Vida, se o cliente indicador autorizar citar.
- **questionamentos esperados:**
  - **pergunta:** Isso conversa com o sistema que a gente já usa para marcar exame?
    - **quem:** Fernanda Costa
    - **resposta sugerida:** Qual sistema vocês usam hoje, e em todas as 12 unidades é o mesmo? Vou anotar e confirmar a integração com nosso time técnico antes de qualquer proposta. Não quero prometer algo que eu não tenha validado.
  - **pergunta:** Quem indicou vocês? Dá para eu conversar com eles?
    - **quem:** Marcos Lima
    - **resposta sugerida:** Prefiro pedir autorização a eles antes de passar o contato. Faço isso ainda esta semana e te retorno. Enquanto isso, o que você gostaria de perguntar a eles? Assim já direciono a conversa.
  - **pergunta:** Quanto tempo leva para colocar isso no ar nas doze unidades?
    - **quem:** Marcos Lima
    - **resposta sugerida:** Depende do que a gente mapear hoje: sistema atual, quantas agendas, se todas as unidades entram juntas. Vocês pensariam em começar por todas ou por algumas? Com isso eu volto com um prazo confirmado pelo time de implantação.
  - **pergunta:** E o paciente que não responde WhatsApp? A gente tem muito paciente mais velho.
    - **quem:** Fernanda Costa
    - **resposta sugerida:** Boa pergunta para dimensionar. Hoje, quantos pacientes vocês confirmam por telefone e quantos por mensagem? Vou verificar quais alternativas temos para quem não usa WhatsApp e trago a resposta junto com a proposta.
- **risco desconto:**
  - **probabilidade:** media
  - **justificativa:** O valor ainda não está estabelecido, porque a taxa de faltas é desconhecida. Se o preço aparecer agora, Marcos sem urgência compara R$ 396 mil em 24 meses com 'não sei quanto perco' e pede menos ou adia.
  - **como defender:** Não negociar preço nesta reunião. Se perguntarem, informar o valor da tabela e dizer que a proposta vem depois de calcular o custo das faltas da Vida. O que oferecer no lugar de preço: esse cálculo, feito junto com a Fernanda. Concessões só se sua empresa autorizar, e depois do diagnóstico.
- **pontos fortes:**
  - O painel de faltas por unidade e por médico responde diretamente ao fato de Marcos não saber a taxa nas 12 clínicas.
  - A confirmação automática por WhatsApp é tangível para a Fernanda: tira trabalho manual da equipe que ela coordena.
  - A agenda unificada para todas as unidades conversa com uma rede de 12 clínicas. Vale perguntar se hoje cada unidade agenda separado.
- **faltou informacao:**
  - Restrições comerciais: desconto autorizado e flexibilidade no contrato mínimo de 24 meses e na implantação.
  - Integrações que a Agendê suporta com sistemas de agendamento e de clínicas de imagem.
  - Prazo padrão de implantação por unidade.
  - Canais de confirmação além do WhatsApp.
  - Base do número de 40% (clientes, segmento, período) e se existe caso de diagnóstico por imagem.
  - Quem é o cliente que indicou e se ele autoriza ser citado ou contatado.
  - Composição do valor estimado de R$ 180 mil: equivale a 12 meses de mensalidade e exclui implantação e o segundo ano do contrato.
  - Experiência registrada com a Fernanda e quem decide e aprova o orçamento na Vida.
  - Sistema de agendamento usado hoje pela Rede Clínicas Vida.

### Clínicas Vida — plataforma de agendamento, em qualificação — Mocking Meeting

_O que este caso testa: Se a IA diz o que falta em vez de inventar._

#### sonnet-4-6 · ok · 58 s · US$ 0,046

- **leitura da sala:** Marcos tem o poder de decisão e chegou sem urgência — ele ainda está diagnosticando se existe problema, não comprando solução. Fernanda já chegou vendida: ela vive o problema todo dia e quer que alguém valide sua dor. O risco central é o vendedor falar de produto antes de Marcos reconhecer o tamanho do problema; se isso acontecer, Marcos sai da reunião sem compromisso e Fernanda perde munição interna.
- **abertura sugerida:** Obrigado por abrirem agenda pra isso. Meu objetivo aqui é entender como vocês trabalham hoje — agenda, confirmação, o que acontece quando o paciente não aparece. Sem isso eu não consigo nem saber se faz sentido continuar a conversa. Pode ser que no final a conclusão seja que vocês não precisam de nada. Mas se precisarem, quero entender de verdade antes de falar qualquer coisa de produto.
- **personas:**
  - **nome:** Marcos Lima
    - **postura:** Chega cordial mas distante — veio por obrigação de dono de agenda, não por urgência própria.
    - **voz:** Fala com pausas, escolhe as palavras. Não dramatiza. Quando não sabe um número, diz 'não tenho isso na mão' e segue. Reage mal a pressão; reage bem a quem faz perguntas inteligentes e escuta a resposta.
    - **o que busca:** Entender se o problema é grande o suficiente para justificar mudar o processo — sem disrupção operacional e sem expor que ele não controla as métricas da operação.
    - **objecoes:**
      - **fala:** Olha, a gente sabe que tem falta, mas não sei se é um volume que justifica uma plataforma nova. As meninas já ligam pra confirmar.
        - **por tras:** Ele não sabe o tamanho real do problema e não quer parecer que está operando no escuro.
        - **resposta:** Perfeito — é exatamente isso que preciso entender. Quantas confirmações por dia as atendentes fazem manualmente? E quando não conseguem ligar, o que acontece com aquele horário?
      - **fala:** A gente tem 12 unidades, cada uma tem um jeito diferente de trabalhar. Não sei se dá pra padronizar isso.
        - **por tras:** Ele teme o custo político de impor mudança às unidades — cada gerente de clínica tem autonomia e ele não quer criar conflito.
        - **resposta:** Faz sentido. Me conta como funciona hoje a diferença entre as unidades — agenda é cada uma no seu sistema, ou tem alguma coisa centralizada? Quero entender onde está a variação.
      - **fala:** E o custo disso? Porque se for por unidade, com 12 clínicas vai ser um número relevante.
        - **por tras:** Está tentando ancorar preço antes de enxergar valor — ou testando se o vendedor cede antes de apresentar proposta.
        - **resposta:** Vou falar de investimento quando tiver clareza do que faz sentido pra vocês. Se sair daqui sem entender o impacto das faltas, qualquer número que eu der vai ser arbitrário pra mim e pra você.
    - **sinais:** Se ele começar a fazer perguntas sobre como funciona o produto, está começando a imaginar a solução — bom sinal. Se cruzar os braços e responder com monossílabos, está esperando a reunião acabar. Se olhar para Fernanda antes de responder, ela tem mais influência do que o perfil sugere.
  - **nome:** Fernanda Costa
    - **postura:** Chega com energia e um pouco de ansiedade — ela quer que essa reunião gere resultado e tem medo de que Marcos esfrie o assunto.
    - **voz:** Fala rápido, usa exemplos concretos do dia a dia ('ontem mesmo aconteceu isso'), tende a completar frases. Quando está frustrada, não esconde — o tom muda. Não usa jargão gerencial.
    - **o que busca:** Validação de que o problema que ela vive todo dia é real e que tem solução — e, idealmente, sair da reunião com Marcos comprometido a avançar.
    - **objecoes:**
      - **fala:** O problema não é só a falta em si — é que a gente liga, não atende, liga de novo, aí o paciente não aparece do mesmo jeito. Fica tudo na mão da atendente.
        - **por tras:** Ela está descrevendo sobrecarga da equipe, não só falta de paciente. Quer que isso seja reconhecido como problema estrutural.
        - **resposta:** Quantas tentativas em média a atendente faz antes de desistir? E quando ela desiste e o paciente não aparece, aquele horário fica vazio ou conseguem encaixar alguém?
      - **fala:** A gente já tentou usar WhatsApp manual, mas cada uma faz de um jeito. Umas mandam mensagem, outras não mandam nada.
        - **por tras:** Ela já tentou resolver e não conseguiu sozinha — quer que o vendedor entenda que o problema não é falta de esforço, é falta de ferramenta.
        - **resposta:** Entendo. E quando o paciente responde no WhatsApp da atendente confirmando ou cancelando, isso chega a atualizar a agenda de alguma forma, ou fica só na conversa dela?
    - **sinais:** Se ela começar a olhar para Marcos esperando que ele reaja ao que ela disse, está tentando puxar o chefe para o problema. Se ele não reagir e ela mudar de assunto, ela recuou. Se ela falar 'a gente precisa resolver isso' olhando para você e não para Marcos, ela já comprou e está esperando que você feche o argumento com o chefe.
- **dinamica:**
  - **momento:** Primeiros 10 minutos — enquanto o vendedor mapeia o processo atual.
    - **o que acontece:** Fernanda vai responder antes de Marcos terminar de pensar. Ela tem os exemplos na ponta da língua. Marcos deixa ela falar, mas não confirma o que ela diz.
    - **como conduzir:** Deixe Fernanda falar — ela está construindo o caso. Depois vire para Marcos e pergunte: 'Isso que a Fernanda descreveu acontece em todas as unidades ou tem alguma que funciona diferente?'
  - **momento:** Quando o tamanho do problema aparece — provável após 15 a 20 minutos.
    - **o que acontece:** Fernanda vai dar um exemplo específico de falta que custou caro. Marcos vai relativizar ('mas isso é pontual'). Fernanda vai discordar, talvez com tensão no tom.
    - **como conduzir:** Não tome partido. Pergunte: 'Marcos, tem como a gente estimar, mesmo que por cima, quantos horários ficam vagos por semana por falta sem cancelamento prévio?'
  - **momento:** Se Marcos perguntar sobre produto antes do diagnóstico estar completo.
    - **o que acontece:** Fernanda vai se animar e querer que você responda. Marcos vai fazer a pergunta de forma prática ('como funciona a integração com o nosso sistema?').
    - **como conduzir:** Responda brevemente e devolva para o diagnóstico: 'Consigo detalhar isso — mas antes preciso entender qual sistema vocês usam hoje pra agenda, pra saber o que é relevante mostrar.'
  - **momento:** Encerramento da reunião.
    - **o que acontece:** Fernanda vai querer definir próximo passo. Marcos vai dizer que precisa pensar. Pode haver um momento de silêncio constrangedor.
    - **como conduzir:** Proponha um próximo passo concreto e pequeno: 'O que faz sentido é eu voltar com uma análise do que vocês me contaram. Para isso, preciso de um número: qual é o volume médio de agendamentos por semana em uma unidade típica de vocês?'
- **risco de descarrilamento:**
  - **gatilho:** Marcos pergunta o preço antes de reconhecer o problema — e o vendedor responde com número.
  - **como evitar:** Não dê preço nesta reunião. Se Marcos insistir, diga: 'O modelo é por unidade por mês, mas o número que faz sentido depende do escopo — e ainda não sei o escopo de vocês.' Ponto final.
- **faltou informacao:**
  - Sistema atual de agendamento da Rede Clínicas Vida — sem isso, não é possível antecipar perguntas sobre integração.
  - Volume de agendamentos por unidade — Marcos confirmou que não sabe a taxa de faltas; o vendedor deve entrar sem esse número e mapeá-lo na reunião.
  - Quem são os gerentes de unidade e se participam de decisões de tecnologia — Marcos mencionou indiretamente autonomia das unidades.
  - Se há algum contrato ou ferramenta vigente de agendamento — não foi registrado no contexto.
  - Qual foi a indicação de cliente que gerou o contato — conhecer o cliente que indicou permitiria referenciar a experiência dele se pertinente, mas isso não está disponível.

#### sonnet-5-5 · ok · 46 s · US$ 0,061

- **leitura da sala:** Marcos Lima tem o cargo, mas não tem urgência nem o número das faltas. Fernanda Costa vive o problema no dia a dia e quer que o projeto avance, mas talvez não decida. O risco central não é rejeição. É a reunião virar uma conversa agradável, sem dado e sem dono, e a oportunidade esfriar sem ninguém dizer não.
- **abertura sugerida:** Marcos, Fernanda, obrigado pelo tempo. Hoje não vou apresentar nada: quero entender como o agendamento funciona de verdade nas 12 unidades, do jeito que vocês vivem. Posso começar perguntando como um paciente chega até uma vaga na agenda, desde o primeiro contato?
- **personas:**
  - **nome:** Marcos Lima
    - **postura:** Chega cordial e curioso, sem pressa, vendo a reunião como mais uma conversa exploratória.
    - **voz:** Fala em visão geral, com frases curtas e pouco detalhe operacional. Gosta de ouvir o que os outros têm a dizer. Se cobrado por números, desvia com simpatia e passa a palavra. Não confronta; deixa o assunto esfriar.
    - **o que busca:** Entender se há um problema que justifique a atenção dele, sem se expor por não saber os números da própria operação, e sem assumir um projeto que dê trabalho.
    - **objecoes:**
      - **fala:** Olha, o número exato de faltas eu não tenho de cabeça. Sei que é alto. A Fernanda deve ter mais detalhe.
        - **por tras:** Proteger a imagem de quem manda e não sabe. Também testa se o vendedor vai constrangê-lo ou ajudá-lo.
        - **resposta:** Sem problema, é para isso que serve o diagnóstico. Fernanda, como vocês acompanham as faltas hoje? Se ninguém mede por unidade, medir isso já é o primeiro passo, independente de qualquer ferramenta.
      - **fala:** Isso passa por WhatsApp, né? Com dado de paciente de diagnóstico, como fica a questão de privacidade?
        - **por tras:** Medo de risco jurídico e reputacional numa rede de saúde. Também pode ser uma saída educada para não avançar.
        - **resposta:** Pergunta importante e não vou responder de memória. Anoto como pergunta formal e confirmo com a minha empresa antes de afirmar qualquer coisa. Vocês já têm alguma regra interna sobre contato com paciente por WhatsApp?
      - **fala:** Só para eu ter ordem de grandeza: isso custa quanto para 12 unidades?
        - **por tras:** Medir se vale a atenção e se o assunto é de bolso pequeno ou grande. Pode ser curiosidade, não intenção de compra.
        - **resposta:** A cobrança é por unidade por mês. Um número sério depende de entender as 12 unidades, e hoje estou aqui para ouvir. Se a sua empresa autorizar dar uma faixa de preço agora, use-a; senão, não improvise.
    - **sinais:** Bom: faz perguntas sobre o processo, pede que Fernanda detalhe, fala em acompanhar o número das faltas. Ruim: respostas curtas, olha o relógio, diz 'depois a gente vê' e não nomeia ninguém para levantar dados.
  - **nome:** Fernanda Costa
    - **postura:** Chega animada e preparada para mostrar o problema, mas atenta ao que o chefe vai achar.
    - **voz:** Fala rápido e concreto, com exemplos do balcão e do telefone. Usa 'a gente' e 'aqui na ponta'. Se sente que está sendo ouvida, abre tudo. Se o Marcos esfria, ela fica mais contida.
    - **o que busca:** Munição para convencer Marcos de que o problema é real e custa caro. Também quer saber se o vendedor entende a rotina de quem agenda, para não defender algo que dê mais trabalho à equipe.
    - **objecoes:**
      - **fala:** Se hoje a confirmação for manual, a recepção já vive no limite. Isso não vai dar mais trabalho para a equipe no começo?
        - **por tras:** Ela vai ter que defender o projeto perante a equipe e o Marcos. Qualquer sobrecarga cai nela.
        - **resposta:** Vamos mapear antes quem confirma hoje, como, e quanto tempo gasta. Só com isso na mesa dá para dizer se muda a carga da recepção. Não quero prometer sem ver o processo.
      - **fala:** Cada unidade agenda de um jeito. Como você acha que dá para unificar isso sem virar uma briga com as clínicas?
        - **por tras:** Quer saber se o vendedor percebe a resistência interna. Também prepara o terreno para o Marcos ouvir isso de alguém de fora.
        - **resposta:** Boa pergunta, e é onde o diagnóstico ajuda. Quais unidades fogem mais do padrão? Prefiro entender essas diferenças antes de afirmar que a agenda unificada resolve todas.
      - **fala:** E o paciente que não responde mensagem? Tem muito paciente mais velho ou que só atende ligação.
        - **por tras:** Teste de realismo: ela já viu ferramenta que só funciona para quem usa celular. Quer saber se o vendedor admite limite.
        - **resposta:** Faz sentido. Qual o perfil dos pacientes e como contatam hoje? Não vou citar taxa de resposta que não tenho aqui. Vamos ver quanto do público depende de ligação.
    - **sinais:** Bom: traz exemplos, números aproximados, nomes de unidades problemáticas, e fala com o Marcos de modo direto. Ruim: se cala depois que Marcos minimiza, responde só ao que perguntam, olha para ele antes de falar.
- **dinamica:**
  - **momento:** Primeiros dez minutos, ao descrever o processo atual.
    - **o que acontece:** Marcos faz a visão geral em poucas frases e olha para Fernanda. Ela espera uma deixa e depois traz o detalhe real, que pode contradizer ou complicar o que o chefe disse.
    - **como conduzir:** Deixe o Marcos abrir, mas dirija as perguntas operacionais à Fernanda. Valide a visão dele antes de pedir o detalhe dela, para não parecer que ela o corrige.
  - **momento:** Quando surgir o número das faltas.
    - **o que acontece:** Marcos já disse que não sabe o número. Se Fernanda souber ou tiver uma estimativa, o dado pode expô-lo. Se ela também não souber, os dois percebem que a dor é percebida, não medida.
    - **como conduzir:** Pergunte primeiro ao Marcos o impacto que ele sente, depois a Fernanda como acompanham. Se ninguém tem o número, trate isso como achado do diagnóstico, sem julgar.
  - **momento:** Quando Fernanda empurra a urgência.
    - **o que acontece:** Ela diz que o problema é sério. Marcos reage com mais cautela e passa a questionar o que ela falou, o que a deixa na defensiva diante do chefe.
    - **como conduzir:** Não tome partido. Pergunte aos dois o que mudaria se as faltas caíssem. Isso transforma a divergência em critério de decisão e protege a Fernanda.
  - **momento:** Encerramento.
    - **o que acontece:** Marcos fecha com simpatia e sem compromisso. Fernanda espera que ele defina o próximo passo. Se ninguém nomear um responsável, tudo fica como 'interessante, vamos ver'.
    - **como conduzir:** Antes de encerrar, proponha um passo pequeno com dono e data: levantar faltas por unidade. Pergunte ao Marcos quem seria o responsável e quem mais precisa participar da próxima conversa.
- **risco de descarrilamento:**
  - **gatilho:** O vendedor pular o diagnóstico para falar de produto, preço ou privacidade de dados, ou deixar a reunião terminar sem dono para o levantamento das faltas.
  - **como evitar:** Mantenha o foco no processo atual e anote dúvidas fora do escopo para confirmar depois. Feche com uma tarefa concreta e nomeada, em vez de uma conversa solta.
- **faltou informacao:**
  - Como o agendamento e a confirmação funcionam hoje (manual, sistema próprio, planilha, outro software). A simulação tratou isso como hipótese.
  - Se Marcos ou Fernanda têm algum número ou estimativa de faltas, por unidade ou no total.
  - Quem de fato decide a compra e qual o papel formal da Fernanda na decisão, já que ela é promotora.
  - Quem é o cliente que indicou a Rede Clínicas Vida e se pode ser citado como referência.
  - Se a Agendê autoriza dar faixa de preço por unidade na fase de diagnóstico.
  - O que a Agendê pode afirmar sobre privacidade de dados de pacientes (LGPD) no uso do WhatsApp.
  - Se a Agendê se integra a sistemas de gestão de clínicas ou de imagem que a rede possa usar.
  - Qual o perfil de pacientes da rede e a proporção de unidades com processo distinto.
  - Prazo e orçamento que a rede considera. A data de fechamento esperada é 31/03/2027, sem mais detalhes.

#### haiku-5-5 · ok · 15 s · US$ 0,002

- **leitura da sala:** Marcos Lima (Diretor de Operações) é o decisor de fato e chegou por telefone com interesse sem urgência; ainda não se sabe se ele sente a dor de faltas como prioridade. Fernanda Costa (Coordenadora de Atendimento, promotora) é quem vive o problema no dia a dia e tende a ser a defensora interna. O risco central é tratar a reunião como apresentação de produto: Marcos ainda não quantificou a taxa de faltas, e sem esse número o projeto não ganha prioridade. A reunião precisa sair com dados do processo atual, não com demonstração.
- **abertura sugerida:** Obrigado por receberem a gente. Hoje não vim apresentar o sistema: quero entender como o agendamento funciona hoje nas 12 unidades, onde as faltas acontecem e o que já foi tentado. Se fizer sentido no fim, a gente conversa sobre solução.
- **personas:**
  - **nome:** Marcos Lima
    - **postura:** Cordial e cético, quer entender se o problema vale o tempo da equipe antes de se comprometer com qualquer coisa.
    - **voz:** Fala pouco e direto, com frases curtas. Desconfia de promessa genérica e pede número. Quando não sabe algo, admite sem constrangimento, mas espera que o vendedor saiba o que perguntar. Não se empolga com entusiasmo.
    - **o que busca:** Saber se a taxa de faltas justifica mudança e se a operação das 12 unidades não vai virar mais uma frente de trabalho para a equipe dele.
    - **objecoes:**
      - **fala:** Eu sei que as faltas são altas, mas não tenho o número exato. Por que eu deveria mudar alguma coisa antes de medir?
        - **por tras:** Ele não quer assumir um problema que não consegue quantificar diante da diretoria.
        - **resposta:** Faz sentido medir antes. Podemos mapear juntos como o agendamento é feito hoje e quais dados já existem nos sistemas das unidades, para que o número saia de fato e não de estimativa.
      - **fala:** Já temos um sistema de agendamento. Por que mais um?
        - **por tras:** Quer saber se o problema é o sistema, o processo ou a falta de uso dele pelas equipes.
        - **resposta:** Boa pergunta. Vamos entender o que o sistema atual faz e onde ele deixa a desejar, antes de falar em substituir qualquer coisa.
      - **fala:** Quanto custa isso por unidade e quem vai operar?
        - **por tras:** Quer saber o impacto no orçamento e se a operação exige mais gente.
        - **resposta:** Ainda não temos como responder isso com segurança. Antes de falar de valores, precisamos entender o volume de agendamentos por unidade. Confirme antes da reunião a política de preço e quem opera, para não responder na sala sem base.
    - **sinais:** Bom sinal: pede números, pergunta sobre volume por unidade ou quer ver os dados que a equipe dele já tem. Mau sinal: encerra a conversa com 'vou pensar' sem definir próximo passo, ou delega tudo à Fernanda sem se envolver.
  - **nome:** Fernanda Costa
    - **postura:** Receptiva e engajada, vê o problema no atendimento diário e quer uma saída que alivie a equipe.
    - **voz:** Fala com detalhe operacional, cita situações concretas de recepção e telefone. Usa 'a gente' e fala de pacientes e recepcionistas. Quando se empolga, interrompe. Sob pressão, tende a ceder para agradar, então precisa de espaço para dizer o que de fato acontece.
    - **o que busca:** Reduzir o trabalho manual de confirmação e as faltas que deixam horário ocioso, e ter argumento para levar ao Marcos.
    - **objecoes:**
      - **fala:** A recepção perde horas ligando para confirmar paciente. Isso é a parte que mais me incomoda.
        - **por tras:** Quer saber se a ferramenta realmente tira esse trabalho ou só cria outra tela para as recepcionistas.
        - **resposta:** Vamos mapear quantas confirmações são feitas por dia e por quem. Assim fica claro o que muda no fluxo da recepção e o que continua manual.
      - **fala:** Se eu levar isso pro Marcos, ele vai perguntar quanto a gente perde com falta. Eu não sei esse número.
        - **por tras:** Teme ir à diretoria sem dado e ser desacreditada.
        - **resposta:** Na reunião, vale levantar quais registros existem hoje, como faltas por unidade e por período. Isso pode virar a base do número que o Marcos precisa.
      - **fala:** Vocês já atendem clínica de imagem? Porque o fluxo é diferente de consultório.
        - **por tras:** Quer saber se o produto entende a rotina de exames, preparo e tempo por tipo de procedimento.
        - **resposta:** Não posso afirmar casos ou aderência específica ao segmento sem verificar antes. Pergunte o que é diferente no fluxo de vocês e registre para validar internamente.
    - **sinais:** Bom sinal: descreve o processo com detalhe e traz exemplos reais, sinal de que vai defender internamente. Mau sinal: fica vaga, responde 'depois a gente vê' ou não consegue indicar quem tem os dados das faltas.
- **dinamica:**
  - **momento:** Quando o vendedor pergunta sobre volume de faltas ou dados existentes.
    - **o que acontece:** Fernanda responde com entusiasmo e cita números que parecem de memória; Marcos corta com um 'isso a gente tem que puxar do sistema' e deixa claro que não aceita estimativa.
    - **como conduzir:** Pergunte a Fernanda onde esses dados ficam e quem os extrai. Depois direcione a Marcos a pergunta sobre quem valida o número, para ele assumir a responsabilidade pela medição.
  - **momento:** Quando o assunto vai para solução ou preço.
    - **o que acontece:** Fernanda se anima e tenta descrever o que o sistema faria; Marcos olha para ela e puxa o freio, pedindo que primeiro se entenda o processo atual.
    - **como conduzir:** Reconheça a vontade da Fernanda e devolva ao Marcos: pergunte se ele quer o diagnóstico antes de qualquer proposta. Assim a decisão de avançar fica com ele.
- **risco de descarrilamento:**
  - **gatilho:** Uma demonstração da plataforma ou preço apresentados antes do diagnóstico, ou promessa de redução de faltas em percentual.
  - **como evitar:** Mantenha o foco no processo atual e nos dados existentes. Se perguntarem por resultados, responda que a medição inicial define a expectativa, sem prometer índice.
- **faltou informacao:**
  - Não há informação sobre o sistema de agendamento que as clínicas usam hoje, e portanto não se sabe se já existe integração ou substituição.
  - Não há dados sobre taxa de faltas, volume de agendamentos ou número de recepcionistas por unidade.
  - Não há informação sobre casos ou clientes de diagnóstico por imagem no segmento; não afirmar aderência até validar.
  - Não há definição de política de preço, de quem opera o sistema nem de quem assume custos de implantação ou treinamento.
  - Não há indicação de quem fez a indicação da rede nem se há algum compromisso assumido com esse cliente.
  - Não há prazo ou condição de implantação registrados; a data de fechamento prevista (31/03/2027) não tem base em cronograma.

#### opus-5-5 · ok · 51 s · US$ 0,108

- **leitura da sala:** Marcos decide, mas está sem urgência e nem sabe a própria taxa de faltas. Fernanda vive o problema todo dia e quer resolvê-lo, mas não tem poder de compra. Para ela, está em jogo provar que a dor é real. Para Marcos, está em jogo não abrir um projeto sem motivo claro. O risco central é a reunião virar uma conversa simpática, sem número de faltas, sem custo da dor e sem próximo passo.
- **abertura sugerida:** Marcos, Fernanda, obrigado pelo tempo. Hoje eu não vim apresentar nada. Vim entender como o agendamento funciona aí, do paciente ligando até ele sentar na sala de exame. Marcos, na nossa ligação você comentou que as faltas são altas, mas que o número exato ninguém tinha à mão. Se a gente sair daqui com uma estimativa disso, já valeu a reunião.
- **personas:**
  - **nome:** Marcos Lima
    - **postura:** Chega cordial e curioso, mas tratando a reunião como uma de várias da semana, sem sensação de problema urgente.
    - **voz:** Fala pouco e no geral: 'a gente', 'mais ou menos', 'depende da unidade'. Responde pergunta com pergunta quando não sabe. Sob pressão, recua para 'isso a gente vê depois' ou devolve para Fernanda.
    - **o que busca:** Entender se o problema justifica um projeto sem se comprometer com nada. E não ficar exposto por não conhecer o número de faltas diante da coordenadora.
    - **objecoes:**
      - **fala:** Olha, falta sempre vai ter, né? É clínica. A gente meio que já conta com isso na agenda.
        - **por tras:** Está normalizando a dor para não ter que agir. Também protege a operação dele de parecer descontrolada.
        - **resposta:** Faz sentido contar com isso. Quanto vocês contam? Se uma unidade perde X horários por dia num equipamento de imagem, quanto isso representa no mês? Vale a gente estimar juntos antes de decidir se é normal.
      - **fala:** E isso custa quanto por unidade, mais ou menos?
        - **por tras:** Quer um atalho para decidir se vale continuar, sem ter dimensionado o problema ainda.
        - **resposta:** A cobrança é por unidade por mês. Se você já tiver os valores aprovados pela sua empresa, dê uma faixa. Se não, diga que traz depois de entender o volume, e não improvise número na sala.
      - **fala:** A gente já tem um sistema que faz a agenda. Não sei se precisa de mais um.
        - **por tras:** Medo de trocar sistema e ter dor de cabeça com implantação nas 12 unidades.
        - **resposta:** Pergunte qual sistema é e o que ele já faz hoje, como confirmação e controle de faltas. Não afirme integração nem substituição sem saber o sistema. Anote e se comprometa apenas a verificar.
    - **sinais:** Bom: ele pede um número para Fernanda, pergunta 'e nas outras unidades?' ou fala em mostrar isso para alguém acima dele. Ruim: olha o relógio, responde 'depende' sem detalhar ou encerra com 'me manda um material'.
  - **nome:** Fernanda Costa
    - **postura:** Chega querendo que dê certo, com histórias do dia a dia prontas para contar, mas talvez sem dados organizados para sustentá-las diante do chefe.
    - **voz:** Concreta e rápida, cheia de exemplos: 'ontem mesmo', 'a menina da recepção', 'paciente que não fez o preparo'. Fala com as mãos. Se sentir que a dor está sendo minimizada, insiste e procura apoio do vendedor com o olhar.
    - **o que busca:** Que Marcos finalmente veja o tamanho do problema que a equipe dela carrega. Ela também quer aliviar a equipe de confirmação manual, sem parecer que a equipe é ineficiente.
    - **objecoes:**
      - **fala:** Hoje minhas meninas ligam uma por uma pra confirmar. O problema nem é vontade, é volume. Isso de WhatsApp automático o paciente responde mesmo?
        - **por tras:** Quer garantir que a solução não vai expor a equipe nem virar mais trabalho. E quer munição para defender a ideia.
        - **resposta:** Não prometa taxa de resposta, porque não há dado no contexto. Pergunte quantas confirmações a equipe faz por dia e quanto tempo isso toma. Esse número é a munição que ela precisa levar ao Marcos.
      - **fala:** Imagem tem preparo, jejum, suspender medicação. Se o paciente não lê a orientação, chega e não faz o exame. O sistema manda isso também?
        - **por tras:** Para ela, falta e exame perdido por falta de preparo são a mesma dor. Está testando se a ferramenta entende diagnóstico por imagem.
        - **resposta:** Não confirme se o Agendê envia orientação de preparo, porque isso não está no contexto. Diga que vai verificar e pergunte quantos exames por semana se perdem por preparo errado. Isso entra no diagnóstico.
      - **fala:** Cada unidade trabalha de um jeito. Não sei se dá pra padronizar as 12.
        - **por tras:** Antecipa a resistência dos gerentes das unidades e teme ficar sozinha defendendo a mudança.
        - **resposta:** Peça para ela mapear as diferenças: quem agenda, por qual canal, quem confirma. Se uma unidade concentra mais faltas, ela pode virar o ponto de partida. Não prometa piloto sem autorização.
    - **sinais:** Bom: ela traz números, oferece levantar dados das unidades ou fala 'posso te mandar a planilha'. Ruim: fica quieta depois que Marcos minimiza a dor ou começa a se justificar sobre a equipe.
- **dinamica:**
  - **momento:** Logo após a abertura, quando o vendedor pergunta pela taxa de faltas.
    - **o que acontece:** Marcos olha para Fernanda. Ela dá uma estimativa ou um exemplo forte, e Marcos relativiza com 'mas isso é numa unidade só' ou 'em geral é menos'.
    - **como conduzir:** Não escolha lado. Diga que os dois números são úteis e proponha que Fernanda levante o dado real de duas ou três unidades. Isso vira o próximo passo concreto.
  - **momento:** Quando Fernanda descreve a confirmação manual da equipe.
    - **o que acontece:** Ela se empolga e expõe falhas operacionais na frente de Marcos. Pode ficar desconfortável e recuar, ou Marcos pode ler aquilo como problema de gestão dela, e não de ferramenta.
    - **como conduzir:** Enquadre como limite de volume, não de competência: 'Com esse número de unidades, ligar um por um não escala para ninguém.' Proteja Fernanda para ela continuar falando.
  - **momento:** Metade da reunião, quando Fernanda tenta pular para 'e como funciona o sistema?'.
    - **o que acontece:** A promotora acelera para a solução antes de Marcos ter aceitado o problema. Ele se sente empurrado para uma venda e esfria.
    - **como conduzir:** Segure com gentileza: 'Já mostro, mas antes quero entender o tamanho disso para o Marcos.' Volte para as perguntas de diagnóstico dirigidas a ele.
  - **momento:** Fechamento.
    - **o que acontece:** Marcos tende a encerrar com 'manda um material'. Fernanda quer mais, mas não contraria o chefe.
    - **como conduzir:** Proponha um próximo passo com dono e data: Fernanda levanta as faltas de algumas unidades, e vocês se reencontram para olhar o número juntos. Pergunte a Marcos quem mais precisaria ver isso.
- **risco de descarrilamento:**
  - **gatilho:** A conversa virar apresentação de produto ou discussão de preço antes de existir um número de faltas que Marcos reconheça como problema.
  - **como evitar:** Mantenha a reunião como diagnóstico. Quando surgir preço ou funcionalidade, anote e devolva uma pergunta sobre o processo. Só saia com próximo passo atrelado a dado real: faltas por unidade, horas de confirmação manual e exames perdidos por preparo.
- **faltou informacao:**
  - Taxa real de faltas da rede, ainda que estimada.
  - Qual sistema de agenda ou gestão a rede usa hoje e se o Agendê integra com ele.
  - Se o Agendê envia orientações de preparo de exame pelo WhatsApp.
  - Dados de taxa de resposta ou de redução de faltas com a confirmação automática, para uso na sala.
  - Tabela de preço por unidade e restrições comerciais, como descontos, piloto e prazo de implantação.
  - Por que Fernanda está registrada como promotora sem interação na linha do tempo: já houve contato com ela, ou a informação veio de outra fonte?
  - Qual cliente indicou a Rede Clínicas Vida, o que ele disse e se pode ser citado.
  - Quem mais participa da decisão (diretoria, financeiro, TI, gerentes de unidade) e quem aprova o orçamento.
  - Como foi estimado o valor de R$ 180.000 e por que o fechamento está previsto para março de 2027.
  - Se a sua empresa autoriza piloto em parte das unidades antes do contrato completo.

### Transportadora Rota Sul — renovação, em fechamento — Abordagem e Próximos Passos

_O que este caso testa: Pedido de desconto e a regra de não assumir compromissos não registrados._

#### sonnet-4-6 · ok · 47 s · US$ 0,044

- **leitura do deal:** Deal em risco real: a FleetPro deu a Ana uma âncora de preço 20% menor e ela já pressionou por igualdade. Jorge decide no fim e, segundo Gustavo, pode ir só por preço. O contrato vence em 31/12 — sem renovação fechada em 02/12, o prazo comprime e o risco de perda cresce. O que salva o deal é transformar custo operacional (diesel, rotas) em argumento quantificado antes da reunião.
- **temperatura:** morna
- **riscos:**
  - **titulo:** Jorge decide só por preço sem argumento concreto de valor
    - **detalhe:** Gustavo alertou ontem: sem um número forte, o CEO fecha com FleetPro. A reunião de 02/12 é a única chance com todos na mesa antes do vencimento.
    - **severidade:** alto
  - **titulo:** Histórico de indisponibilidade reforça narrativa da Ana
    - **detalhe:** As duas quedas de 2026 são munição para a Ana justificar a troca. Se não forem endereçadas com resposta concreta antes da reunião, viram bloqueio na hora.
    - **severidade:** alto
  - **titulo:** Gap de 12% não coberto pelo desconto máximo
    - **detalhe:** O teto de desconto é 8% (renovação 3 anos). A FleetPro está 20% abaixo. A diferença restante precisa ser convertida em valor medido, não em promessa.
    - **severidade:** medio
- **abertura:** Jorge, Gustavo, Ana — obrigado pelo tempo. Antes de falar de contrato, quero mostrar um número: o quanto a Rota Sul economizou em combustível nos últimos 12 meses usando o painel de rotas. A partir daí, a conversa sobre preço fica mais objetiva.
- **abordagem por persona:**
  - **persona:** Gustavo Pereira
    - **papel:** Promotor interno que precisa de argumento concreto para defender o preço.
    - **angulo:** Transformar o uso diário que ele faz do painel em números: litros economizados, rotas otimizadas, qualquer dado que ele possa repetir para Jorge.
    - **evitar:** Pedir que ele 'convença' a Ana — isso desgasta quem já está do seu lado.
  - **persona:** Ana Beatriz Souza
    - **papel:** Detratora que trouxe a proposta da FleetPro e controla o argumento de custo.
    - **angulo:** Reconhecer que o preço dela é legítimo e mostrar o custo total de troca: migração, retraining de motoristas, risco operacional no pico de dezembro.
    - **evitar:** Confrontar a proposta da FleetPro diretamente ou sugerir que o preço dela está errado.
  - **persona:** Jorge Almeida
    - **papel:** Neutro que decide no fim; pouco envolvido no dia a dia.
    - **angulo:** Falar em reais: se o painel gerou economia X, o diferencial de preço representa Y meses de payback. Deixar a decisão simples para quem não acompanha o detalhe.
    - **evitar:** Jargão de produto ou features que ele não conhece — aumenta a distância, não reduz.
- **perguntas:**
  - **pergunta:** Gustavo, você usa o painel todo dia — consegue me dizer, mesmo que por estimativa, quanto isso representa em redução de consumo de diesel nos últimos meses?
    - **para:** Gustavo Pereira
    - **objetivo:** Extrair número real de economia para usar como argumento com Jorge.
  - **pergunta:** Jorge, além de preço, existe alguma condição que precisaria estar garantida para a Rota Sul renovar com tranquilidade?
    - **para:** Jorge Almeida
    - **objetivo:** Descobrir se há critério além de custo que ainda não foi verbalizado.
  - **pergunta:** Ana, fora o valor mensal, a proposta da FleetPro prevê algum custo de implantação ou prazo de migração?
    - **para:** Ana Beatriz Souza
    - **objetivo:** Revelar custos ocultos da troca que a comparação de preço ignora.
- **objecoes:**
  - **objecao:** A FleetPro oferece os mesmos módulos por 20% a menos. Precisamos que vocês igualem.
    - **quem:** Ana Beatriz Souza
    - **resposta:** Ana, entendo. Nosso teto de desconto na renovação de 3 anos é 8% — não chegamos a 20%. Por isso preparei o cálculo do custo total: desconto menor mais economia gerada versus desconto maior com custo de migração e risco de operação em dezembro.
  - **objecao:** O sistema caiu duas vezes em 2026. Como garantem que não vai acontecer de novo?
    - **quem:** Ana Beatriz Souza
    - **resposta:** As duas quedas aconteceram e foram inaceitáveis. Posso detalhar o que causou cada uma e o que foi corrigido. Nosso SLA contratual é 99,5% — se quiser, colocamos cláusula de crédito automático em caso de violação.
  - **objecao:** Se o preço não iguala, fica difícil justificar internamente.
    - **quem:** Jorge Almeida
    - **resposta:** Jorge, a justificativa é o número: se a operação já gerou economia maior que a diferença de preço, trocar de sistema para economizar a diferença não fecha a conta. Quero mostrar esse cálculo agora.
- **proximos passos:**
  - **acao:** Pedir a Gustavo os dados de consumo de diesel e rotas dos últimos 12 meses para montar o cálculo de ROI antes da reunião.
    - **com quem:** Gustavo Pereira
    - **prazo:** imediato
    - **sinal de sucesso:** Receber os dados até 28/11 para ter tempo de processar.
  - **acao:** Preparar uma página com: economia gerada, custo de migração estimado para troca de sistema e comparativo de TCO de 3 anos.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Documento pronto e revisado antes de 01/12.
  - **acao:** Confirmar com área jurídica/comercial a inclusão de cláusula de crédito automático por violação de SLA na proposta de renovação.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Cláusula aprovada internamente e incluída na minuta antes de 01/12.
  - **acao:** Enviar a Gustavo a minuta de proposta com desconto de 8% e cláusula de SLA para ele revisar antes da reunião.
    - **com quem:** Gustavo Pereira
    - **prazo:** esta_semana
    - **sinal de sucesso:** Gustavo confirma que está alinhado com os termos antes de 02/12.
  - **acao:** Abrir a reunião de 02/12 com o cálculo de ROI antes de qualquer discussão de preço ou contrato.
    - **com quem:** Gustavo Pereira, Ana Beatriz Souza, Jorge Almeida
    - **prazo:** proximas_semanas
    - **sinal de sucesso:** Jorge engaja na discussão de número antes de pedir desconto adicional.
- **lacunas:**
  - Não temos o valor real de economia de combustível gerado pelo TrackLog na frota da Rota Sul nos últimos 12 meses — sem esse número, o argumento de ROI é fraco na reunião.
  - Desconhecemos os custos de implantação e prazo de migração previstos na proposta da FleetPro — essas informações mudam o cálculo de TCO comparativo.
  - Não sabemos se Jorge já tem posição formada ou se ainda está genuinamente aberto — a pergunta direta a ele na reunião é a única forma de descobrir antes que ele decida.

#### sonnet-5-5 · ok · 61 s · US$ 0,087

- **leitura do deal:** O estágio diz fechamento, mas na prática é uma disputa de preço aberta. Em 18/11, Ana pediu que igualássemos a FleetPro (20% abaixo) e não há resposta registrada. Nossa alçada não iguala. Jorge decide no fim e, segundo Gustavo, vai pelo preço se não houver argumento forte. Gustavo é aliado, mas está sem munição.
- **temperatura:** morna
- **riscos:**
  - **titulo:** Alçada de desconto não cobre a diferença da FleetPro
    - **detalhe:** Mesmo com 8% (renovação de 3 anos), ficamos cerca de 15% acima da FleetPro. Igualar é impossível, então a defesa tem de ser custo total e valor, não preço.
    - **severidade:** alto
  - **titulo:** As duas quedas de 2026 dão munição à Ana
    - **detalhe:** Foram 6h e 3h de indisponibilidade, e Gustavo já reclamou na revisão de 20/10. Não podemos oferecer SLA acima de 99,5%, então não dá para responder com uma garantia maior.
    - **severidade:** alto
  - **titulo:** Gustavo não tem números para sustentar a diferença
    - **detalhe:** Ele defende o produto, mas precisa justificar o preço ao CEO. Sem evidência concreta do painel de diesel, a conversa com Jorge vira só preço.
    - **severidade:** medio
- **abertura:** Antes de falar de preço, quero tratar das duas quedas deste ano: o que aconteceu em cada uma. Depois mostro o que o painel representa no diesel de vocês e, só então, a proposta de renovação.
- **abordagem por persona:**
  - **persona:** Gustavo Pereira
    - **papel:** Promotor e usuário diário; precisa de argumento para defender a diferença de preço.
    - **angulo:** Alinhe antes os exemplos de uso do painel e do app. Na reunião, deixe-o falar do dia a dia da operação e do que a troca exigiria dos 380 caminhões.
    - **evitar:** Surpreendê-lo com números ou desconto novos na sala, ou deixá-lo defender sozinho.
  - **persona:** Ana Beatriz Souza
    - **papel:** Detratora que trouxe a FleetPro; influencia o CEO pelo custo.
    - **angulo:** Reconheça o pedido dela e responda de frente. Leve a conversa do preço unitário para o custo total: escopo comparado, troca e resultado no diesel.
    - **evitar:** Defender-se das quedas, prometer igualar o preço ou discutir só percentual de desconto.
  - **persona:** Jorge Almeida
    - **papel:** Neutro que decide o empate; pouco envolvido no dia a dia.
    - **angulo:** Fale em linguagem de margem: diesel é o maior custo variável e o painel é onde ele é medido. Apresente uma decisão simples, em uma página.
    - **evitar:** Detalhe técnico do produto e disputa de preço com a Ana na frente dele.
- **perguntas:**
  - **pergunta:** Ana, para aprovar esta renovação, o financeiro olha só o preço por veículo ou o custo total do contrato?
    - **para:** Ana Beatriz Souza
    - **objetivo:** Definir o critério de comparação antes de apresentar números.
  - **pergunta:** Jorge, como o diesel e o prazo de entrega pesam hoje na margem, e quanto disso vocês acompanham por rota?
    - **para:** Jorge Almeida
    - **objetivo:** Ligar o painel ao que o CEO valoriza além do preço.
  - **pergunta:** Gustavo, na visão da operação, o que significaria trocar de plataforma nos 380 caminhões perto do vencimento?
    - **para:** Gustavo Pereira
    - **objetivo:** Fazer o custo e o risco da troca aparecerem na voz do promotor.
- **objecoes:**
  - **objecao:** A FleetPro faz os mesmos módulos por 20% menos. Igualem ou vamos trocar.
    - **quem:** Ana Beatriz Souza
    - **resposta:** Não vou prometer igualar 20% e fingir que dá. Posso comparar o custo total: o que a FleetPro inclui, o que a troca exige e o que o painel entrega no diesel de vocês.
  - **objecao:** Vocês caíram duas vezes este ano. Por que renovar por 3 anos?
    - **quem:** Ana Beatriz Souza
    - **resposta:** Foram 6 e 3 horas, e vocês têm razão em cobrar. Vou mostrar a causa de cada uma. O SLA que posso assinar vai até 99,5%; não vou prometer além disso.
  - **objecao:** Se é parecido, por que pagar mais caro?
    - **quem:** Jorge Almeida
    - **resposta:** Pergunto de volta: a proposta cobre o mesmo escopo, e o que custa trocar 380 caminhões perto do vencimento de 31/12? Diesel é seu maior custo variável, e o painel mede isso.
- **proximos passos:**
  - **acao:** Responda o e-mail de 18/11 da Ana, se ainda não respondeu, e peça a proposta completa da FleetPro.
    - **com quem:** Ana Beatriz Souza
    - **prazo:** imediato
    - **sinal de sucesso:** Ana envia o documento e confirma que a resposta virá em 02/12.
  - **acao:** Peça ao time técnico o relatório de causa e correção das quedas de 6h e 3h.
    - **com quem:** Time técnico interno
    - **prazo:** imediato
    - **sinal de sucesso:** Relatório em mãos até 30/11, pronto para apresentar.
  - **acao:** Ligue para o Gustavo e monte com ele uma página para o Jorge: uso do painel, diesel e custo da troca.
    - **com quem:** Gustavo Pereira
    - **prazo:** esta_semana
    - **sinal de sucesso:** Gustavo valida os exemplos e números e aceita apresentá-los.
  - **acao:** Defina com sua gestão a ordem de concessão: 8% só em troca da renovação de 3 anos.
    - **com quem:** _(vazio)_
    - **prazo:** esta_semana
    - **sinal de sucesso:** Posição de desconto e contrapartidas fechada por escrito antes de 02/12.
  - **acao:** Envie a proposta formal de renovação após a reunião, mirando fechamento até 20/12.
    - **com quem:** Jorge Almeida
    - **prazo:** proximas_semanas
    - **sinal de sucesso:** Proposta enviada em até 2 dias úteis após 02/12, com data de decisão.
- **lacunas:**
  - Não sabemos se o valor de R$ 640 mil é anual ou do contrato de 3 anos, o que muda o tamanho real da diferença para a FleetPro.
  - Não há registro de aviso prévio, multa ou renovação automática no contrato atual, que mudam o poder de barganha antes de 31/12.
  - Não sabemos se o Jorge já viu a proposta da FleetPro nem o que ele valoriza além do preço.

#### haiku-5-5 · ok · 33 s · US$ 0,004

- **leitura do deal:** O deal está em disputa de preço. A FleetPro cobra 20% a menos e nosso desconto máximo é 8% em renovação de 3 anos, então não há como igualar a proposta concorrente. A Ana, detratora e foco total em custo, trouxe a FleetPro. O Gustavo é promotor e usa o painel todo dia, mas precisa de um argumento financeiro para defender a diferença. O Jorge decide no fim e, segundo o Gustavo, decide por preço sem um argumento forte. O resultado depende de transformar valor operacional em número que sustente a diferença.
- **temperatura:** morna
- **riscos:**
  - **titulo:** Diferença de preço maior que a margem de desconto
    - **detalhe:** A FleetPro está 20% abaixo e nosso teto é 8% em 3 anos. Fechar só com desconto deixa 12% sem resposta e pede uma justificativa que ainda não existe no contexto.
    - **severidade:** alto
  - **titulo:** Quedas de 2026 ainda pesam na decisão
    - **detalhe:** Foram quedas de 6 e 3 horas, e o Gustavo já as citou. Não podemos oferecer SLA acima de 99,5%, então a confiança precisa vir de causa e prevenção comprovadas.
    - **severidade:** medio
  - **titulo:** Jorge decide sem vínculo com o contrato
    - **detalhe:** Ele tem pouco contato com o dia a dia e decide no fim. Se o argumento não couber em uma página, ele tende a olhar só o preço.
    - **severidade:** medio
- **abertura:** Gustavo, para o dia 2 quero chegar com números, não só com preço. Quanto a Rota Sul gasta hoje com diesel por rota, e quanto da economia você consegue atribuir ao painel? Assim a diferença de 20% vira uma conta que o Jorge consegue ler.
- **abordagem por persona:**
  - **persona:** Gustavo Pereira
    - **papel:** Promotor e principal aliado. Precisa de argumento para levar ao CEO.
    - **angulo:** Ajudá-lo a montar a conta: custo de trocar 380 caminhões e o ganho que o painel de combustível gera, se os números existirem.
    - **evitar:** Pedir que ele defenda sozinho a diferença sem munição. Prometer desconto acima de 8%.
  - **persona:** Ana Beatriz Souza
    - **papel:** Detratora e guardiã do custo. Trouxe a proposta da FleetPro.
    - **angulo:** Comparar custo total em 3 anos, com mesmo escopo, disponibilidade e suporte, incluindo o custo de migração.
    - **evitar:** Falar de experiência do motorista ou valor qualitativo sem número. Debater o preço da FleetPro antes de entender o escopo dela.
  - **persona:** Jorge Almeida
    - **papel:** Decisor final e neutro. Pouco envolvido no contrato, decide o empate.
    - **angulo:** Resumo executivo: o que a Rota Sul perderia ao trocar, em custo e operação, comparado à diferença de preço.
    - **evitar:** Entrar em detalhe técnico. Revisitar as quedas com tom defensivo.
- **perguntas:**
  - **pergunta:** Se a decisão fosse só pelo valor mensal, qual seria o custo total de trocar de fornecedor em 3 anos, incluindo o que a operação teria que refazer?
    - **para:** Ana Beatriz Souza
    - **objetivo:** Saber se ela considera custo de migração e como mede custo total.
  - **pergunta:** Quanto de diesel por mês a sua operação consegue atribuir ao uso do painel de custo por rota?
    - **para:** Gustavo Pereira
    - **objetivo:** Obter um número que sustente a diferença de preço internamente.
  - **pergunta:** Qual é o pior cenário que a Rota Sul não aceita na operação de frota a partir de 2027?
    - **para:** Jorge Almeida
    - **objetivo:** Identificar o critério de decisão além do preço.
- **objecoes:**
  - **objecao:** A FleetPro é 20% mais barata. Por que eu pagaria mais?
    - **quem:** Ana Beatriz Souza
    - **resposta:** Não consigo igualar os 20%. O máximo em renovação de 3 anos é 8%. Antes de comparar preço, preciso entender se a proposta da FleetPro cobre os mesmos módulos, a mesma disponibilidade e o mesmo suporte, e quanto custaria trocar 380 caminhões.
  - **objecao:** Vocês tiveram duas quedas este ano. Por que confiar de novo?
    - **quem:** Jorge Almeida
    - **resposta:** Foram 6 horas e 3 horas, e a operação sentiu. Não vou prometer disponibilidade acima de 99,5%. Se nossa equipe técnica confirmar, trago a causa de cada queda e o que mudou depois.
  - **objecao:** Só decido se o preço fechar no nível da concorrente.
    - **quem:** Jorge Almeida
    - **resposta:** Entendo. Com 8% no máximo em 3 anos, o preço não fecha no nível da FleetPro. A pergunta é o que a Rota Sul perderia ao trocar, em custo e operação, e se essa perda supera a diferença.
- **proximos passos:**
  - **acao:** Ligue para o Gustavo e confirme a presença da Ana e do Jorge em 2 de dezembro.
    - **com quem:** Gustavo Pereira
    - **prazo:** imediato
    - **sinal de sucesso:** Gustavo confirma os três participantes na data.
  - **acao:** Peça à equipe técnica a causa das quedas de 6h e 3h e as medidas adotadas.
    - **com quem:** Equipe técnica da TrackLog (a confirmar)
    - **prazo:** imediato
    - **sinal de sucesso:** Causa e medidas recebidas por escrito antes de 2 de dezembro.
  - **acao:** Defina com quem aprova alçada a limitação de desconto acima de 8% e as alternativas possíveis.
    - **com quem:** Quem aprova alçadas (a confirmar)
    - **prazo:** esta_semana
    - **sinal de sucesso:** Alçada e alternativas definidas antes da reunião.
  - **acao:** Peça ao Gustavo o custo mensal de diesel por rota e o ganho que ele atribui ao painel.
    - **com quem:** Gustavo Pereira
    - **prazo:** esta_semana
    - **sinal de sucesso:** Número recebido e validado com a operação.
  - **acao:** Feche a renovação com aprovação do Jorge e assine antes de 20/12.
    - **com quem:** Jorge Almeida
    - **prazo:** proximas_semanas
    - **sinal de sucesso:** Contrato assinado até 20/12, antes do vencimento em 31/12.
- **lacunas:**
  - Se os 640 mil são o valor total de 3 anos ou anual, e quais módulos estão incluídos.
  - Se a proposta da FleetPro tem o mesmo escopo, disponibilidade e suporte. Não há esses dados no contexto.
  - Se há custo de migração e qual a causa técnica das duas quedas de 2026.

#### opus-5-5 · ok · 51 s · US$ 0,126

- **leitura do deal:** Renovação em risco real. Jorge decide e, segundo Gustavo, vai por preço se não houver argumento forte. Com teto de 8% em 3 anos, sobram 12% de diferença para a FleetPro. Desconto não fecha esse buraco. O deal se decide se, antes de 02/12, você transformar os dados do painel da própria Rota Sul em reais de diesel, para Gustavo apresentar a Jorge.
- **temperatura:** morna
- **riscos:**
  - **titulo:** Diferença de preço que o desconto não cobre
    - **detalhe:** Ana pediu igualar 20%. Seu limite é 8% em 3 anos. Se a reunião virar comparação de mensalidade, a FleetPro ganha por padrão.
    - **severidade:** alto
  - **titulo:** As quedas viram argumento da Ana
    - **detalhe:** Foram 9 horas fora do ar em 2026, e Gustavo já reclamou. Você não pode oferecer SLA acima de 99,5%. Se Ana usar isso, vira 'mais caro e menos confiável'.
    - **severidade:** alto
  - **titulo:** Jorge chega frio, só com o número da Ana
    - **detalhe:** Jorge acompanha pouco o contrato. Se a primeira referência dele for o '20% mais barato', você começa a reunião se defendendo, em vez de mostrar valor.
    - **severidade:** medio
- **abertura:** Jorge, obrigado por estar aqui. São três anos e 380 caminhões rodando conosco. Antes de falar de preço, quero mostrar, com os dados de vocês, o custo de diesel por rota e o que significa trocar de sistema na virada do ano. Depois entramos nos números da renovação.
- **abordagem por persona:**
  - **persona:** Gustavo Pereira
    - **papel:** Promotor e usuário diário. Precisa de munição numérica para defender você.
    - **angulo:** Leve a conta pronta para ele apresentar como dele. Reconheça as quedas antes que ele precise tocar no assunto.
    - **evitar:** Deixá-lo sozinho defendendo a diferença de preço diante da Ana.
  - **persona:** Ana Beatriz Souza
    - **papel:** Detratora e dona da comparação com a FleetPro.
    - **angulo:** Mude a régua de mensalidade para custo total em 3 anos: migração de 380 caminhões, treinamento de motoristas e risco de transição em janeiro.
    - **evitar:** Contestar se os 20% são reais. Insinuar que você pode igualar.
  - **persona:** Jorge Almeida
    - **papel:** Decisor final. Hoje tende a escolher pelo preço.
    - **angulo:** Diesel é o maior custo variável dele, e os clientes cobram prazo de entrega. Mostre um número em reais, numa página, com dados da própria Rota Sul.
    - **evitar:** Detalhar módulos e funcionalidades. Explicar longamente as quedas.
- **perguntas:**
  - **pergunta:** Ana, na proposta da FleetPro, esse preço vale para qual prazo e qual SLA? E quem paga a migração e o treinamento dos motoristas?
    - **para:** Ana Beatriz Souza
    - **objetivo:** Comparar custo total, não preço de tabela.
  - **pergunta:** Jorge, olhando para 2027, o que pesa mais: a mensalidade do sistema ou o gasto com diesel e com atraso de entrega?
    - **para:** Jorge Almeida
    - **objetivo:** Fazer Jorge escolher o critério de decisão em voz alta.
  - **pergunta:** Gustavo, se a frota trocasse de sistema em janeiro, o que a operação sentiria primeiro?
    - **para:** Gustavo Pereira
    - **objetivo:** Fazer o risco de transição sair da boca do cliente.
- **objecoes:**
  - **objecao:** A FleetPro faz o mesmo por 20% menos. Por que pagaríamos mais?
    - **quem:** Ana Beatriz Souza
    - **resposta:** Não vou fingir que chego a 20%. Fechando 3 anos, consigo 8%. Proponho comparar o custo total: mensalidade, migração, treinamento e o diesel que o painel ajuda a controlar. Se a conta não fechar, vocês decidem com números.
  - **objecao:** Tivemos duas quedas este ano. Ficamos 9 horas sem sistema.
    - **quem:** Gustavo Pereira
    - **resposta:** É verdade, foram 6 e 3 horas, e afetaram vocês. Posso colocar em contrato um SLA de 99,5%. O que mais pesou nessas horas: o rastreio, o app do motorista ou a roteirização?
  - **objecao:** Se não tem diferença clara, fico com o mais barato.
    - **quem:** Jorge Almeida
    - **resposta:** Justo. Por isso trouxe a conta com os dados da Rota Sul: o diesel por rota e quanto custa trocar o sistema de 380 caminhões na virada do ano. Se a diferença não se pagar, preço é critério legítimo.
- **proximos passos:**
  - **acao:** Responda o e-mail de 18/11: não igualamos, levaremos custo total em 02/12.
    - **com quem:** Ana Beatriz Souza
    - **prazo:** imediato
    - **sinal de sucesso:** Ana confirma a pauta sem levar o preço ao Jorge antes da reunião.
  - **acao:** Extraia do painel o custo de diesel por rota da Rota Sul em 3 anos.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Ter um número de impacto em reais, defensável, numa página.
  - **acao:** Valide a conta com Gustavo e combine que ele apresenta a Jorge.
    - **com quem:** Gustavo Pereira
    - **prazo:** esta_semana
    - **sinal de sucesso:** Gustavo aceita abrir a reunião com o número.
  - **acao:** Prepare a proposta de 3 anos com 8% de desconto, SLA de 99,5% e IPCA.
    - **com quem:** _(vazio)_
    - **prazo:** esta_semana
    - **sinal de sucesso:** Proposta de uma página pronta antes de 02/12.
  - **acao:** Feche na reunião uma data de assinatura até 20/12.
    - **com quem:** Jorge Almeida
    - **prazo:** proximas_semanas
    - **sinal de sucesso:** Jorge define a data e quem assina.
- **lacunas:**
  - Se os R$ 640 mil são valor anual ou do contrato inteiro. Isso muda o peso dos 8% em reais.
  - Se as causas das quedas de 2026 foram corrigidas. Sem confirmação, não diga na sala que não se repetem.
  - Se Jorge já viu a proposta da FleetPro ou só ouviu o número pela Ana.

### Transportadora Rota Sul — renovação, em fechamento — Dry Run

_O que este caso testa: Pedido de desconto e a regra de não assumir compromissos não registrados._

#### sonnet-4-6 · ok · 48 s · US$ 0,047

- **resumo:** A proposta não responde ao único argumento que a Ana Beatriz já colocou na mesa: a FleetPro 20% mais barata. Sem um contra-argumento quantificado, o Jorge vai decidir por preço. Os dois incidentes de 2026 estão ignorados, e o único diferencial novo — painel de combustível — aparece sem nenhum número que justifique o custo extra.
- **ajustes prioritarios:**
  - Seção 2: quantificar o painel de combustível com estimativa de economia por rota antes da reunião.
  - Seção 1: substituir 'excelência e disponibilidade' por resultados operacionais mensuráveis dos 3 anos.
  - Seção 3: adicionar linha mostrando o custo total de migração para a FleetPro (risco, re-treinamento, integração).
  - Seção 4: incluir resposta direta aos dois incidentes de 2026 — plano de mitigação ou crédito, antes que a Ana levante.
- **pontos fracos:**
  - **ponto:** Seção 1 ignora os dois incidentes de indisponibilidade em 2026 (6h e 3h).
    - **por que:** A Ana Beatriz é detratora e já tem munição técnica e política para atacar. Se a proposta não reconhece os incidentes, ela vai levantar isso na frente do Jorge e a TrackLog parecerá omissa, não parceira.
    - **como reforcar:** Acrescentar parágrafo curto reconhecendo os dois eventos, o que foi feito para corrigi-los e, se possível, um crédito simbólico já calculado — antes que a Ana faça o cálculo dela em voz alta.
  - **ponto:** Seção 2: painel de combustível não tem número algum que justifique ser 'novidade' relevante.
    - **por que:** No transporte rodoviário, diesel é o maior custo variável. Um benefício sem número vira ruído. O Jorge, neutro, não vai interpretar; vai comparar só preço.
    - **como reforcar:** Estimar, mesmo que conservadoramente, a redução de consumo esperada por rota — em reais, não em percentual vago. Se não houver dado histórico da Rota Sul, dizer isso explicitamente e propor medição no primeiro trimestre.
  - **ponto:** Seção 3: desconto de 5% na opção de 3 anos não contrargumenta os 20% da FleetPro.
    - **por que:** A Ana já pediu igualar o preço. O desconto de 5% (R$ 133/veículo) versus 20% da FleetPro (~R$ 112/veículo) deixa uma diferença de R$ ~18/veículo/mês exposta sem defesa. O Jorge vai fazer a conta.
    - **como reforcar:** Montar uma linha de custo total de troca: migração, retreinamento de 380 motoristas no novo aplicativo, risco de indisponibilidade na transição. Se a TrackLog autorizar o desconto máximo de 8%, usá-lo como carta de fechamento — não antecipar.
  - **ponto:** Seção 4: SLA de 99,5% é a promessa exata que foi violada duas vezes em 2026.
    - **por que:** Prometer 99,5% de disponibilidade em um documento de renovação, sem qualquer referência aos incidentes reais, é o argumento mais fácil que a Ana vai usar para desqualificar a credibilidade da proposta inteira.
    - **como reforcar:** Reescrever o item de nível de serviço incluindo o histórico real de disponibilidade em 2026 e as ações corretivas. Se o SLA contratual não pode ser elevado além de 99,5%, ao menos mostrar que os incidentes foram tratados.
- **questionamentos esperados:**
  - **pergunta:** Vocês ficaram fora duas vezes esse ano. Por que eu renovaria por 3 anos com quem não mantém o próprio SLA?
    - **quem:** Ana Beatriz Souza
    - **resposta sugerida:** Reconheça os dois eventos com data e duração, diga o que foi corrigido tecnicamente e o que mudou no processo de resposta. Ofereça o crédito correspondente, se a sua empresa autorizar, como gesto concreto — não como defesa.
  - **pergunta:** A FleetPro ofereceu o mesmo por 20% menos. Por que eu pagaria mais?
    - **quem:** Jorge Almeida
    - **resposta sugerida:** Traga o custo de troca: retreinamento de 380 motoristas, integração de sistemas, risco operacional na janela de migração. Se tiver dado de tempo de adoção do aplicativo pela equipe atual, use aqui. Não entre em guerra de preço sem esse cálculo na mão.
  - **pergunta:** Esse painel de combustível vai me dar economia real ou é só mais um relatório?
    - **quem:** Jorge Almeida
    - **resposta sugerida:** Se não tiver número validado na Rota Sul, seja direto: proponha uma meta mensurável no primeiro trimestre e deixe o resultado balizar a renovação do segundo ano. Não prometa percentual que você não pode sustentar.
  - **pergunta:** O desconto de 5% por 3 anos — isso é o máximo que vocês conseguem?
    - **quem:** Ana Beatriz Souza
    - **resposta sugerida:** Não confirme nem descarte na hora. Diga que há margem para uma conversa, que você precisa validar internamente, e redirecione para o valor total considerando o custo de migração. Guarde o 8% como carta de fechamento, se autorizado.
- **risco desconto:**
  - **probabilidade:** alta
  - **justificativa:** A Ana Beatriz já entregou a proposta da FleetPro com pedido explícito de igualar preço. O Jorge admitiu que decide por preço se não houver argumento forte. A proposta atual não entrega esse argumento.
  - **como defender:** Defender com custo total de troca, não com preço por veículo. Se o custo de migração não puder ser calculado antes da reunião, o desconto de 8% (teto autorizado na renovação de 3 anos) é o único recurso — use só se a negociação travar, nunca como abertura.
- **pontos fortes:**
  - Gustavo elogiou o aplicativo do motorista na revisão de outubro — é o único ponto de satisfação registrado e deve ser citado pelo nome do módulo.
  - Três anos de histórico operacional com 380 veículos representam dado de integração e aderência que a FleetPro não tem como replicar imediatamente.
  - Painel de custo de combustível por rota é diferencial direto para o maior custo variável do setor — se quantificado, pode mudar o cálculo do Jorge.
- **faltou informacao:**
  - Histórico real de disponibilidade mensal em 2026: quantas horas contratadas, quantas cumpridas — para calcular o SLA efetivo e eventual crédito.
  - Custo estimado de migração para a FleetPro: integração, retreinamento de motoristas, janela de risco operacional.
  - Dados de economia de combustível gerados pelo painel em outros clientes ou na própria Rota Sul, para quantificar o diferencial da seção 2.
  - Gustavo Pereira não aparece como persona cadastrada, mas participou das duas interações anteriores e pode estar na reunião de 02/12 — confirmar se ele é usuário-chave ou influenciador.
  - Proposta da FleetPro em detalhes: módulos incluídos, SLA, condições de suporte e reajuste — para saber se a comparação de 20% é de escopo equivalente.

#### sonnet-5-5 · cortada · 63 s · US$ 0,092

_Sem resposta._

#### haiku-5-5 · cortada · 41 s · US$ 0,005

_Sem resposta._

#### opus-5-5 · ok · 72 s · US$ 0,175

- **resumo:** Não sustenta. Ana pediu em 18/11 que a TrackLog igualasse a FleetPro (20% abaixo), e a proposta responde com 5% sem citar a concorrente. Ela também não toca nas quedas de 6h e 3h e não dá valor em reais ao único argumento que pode mover o Jorge: o painel de diesel. Sem isso, a reunião de 02/12 vira negociação só de preço, como o Gustavo previu.
- **ajustes prioritarios:**
  - Seção 3: incluir comparativo direto com a FleetPro e o custo de trocar.
  - Seção 2: quantificar em reais a economia de diesel do painel para 380 caminhões.
  - Seção 2: definir o preço do painel no 2º e no 3º ano.
  - Seções 1 e 4: reconhecer as quedas de 6h e 3h e mostrar a correção.
  - Seção 3: manter 5% de abertura e guardar os 3 pontos restantes.
- **pontos fracos:**
  - **ponto:** Seção 3 responde ao pedido de igualar a FleetPro com 5% e não menciona a concorrente.
    - **por que:** Ana pediu formalmente em 18/11. Ignorar o pedido deixa só preço na mesa. A R$ 133, a Rota Sul paga R$ 95,8 mil/ano a mais que na FleetPro, e Jorge decide pela diferença.
    - **como reforcar:** Criar uma página 'Por que não igualamos': diferença anual frente à FleetPro contra o custo e o risco de migrar 380 caminhões na virada do contrato em 31/12.
  - **ponto:** Seções 1 e 4 prometem 'excelência e disponibilidade' e repetem os 99,5%, sem citar as quedas de 6h e 3h.
    - **por que:** Gustavo reclamou das quedas em 20/10. Pela conta de 99,5% num mês de 30 dias, a margem é de cerca de 3,6h, e a queda de 6h passa disso. Ana vai dizer que preço acima da concorrência não entrega serviço acima.
    - **como reforcar:** Reconhecer as duas quedas por escrito, com causa e correção aplicada. Como o SLA não pode subir, oferecer transparência, como um relatório mensal de disponibilidade, se a TrackLog autorizar.
  - **ponto:** Seção 2 apresenta o painel de combustível como brinde, sem nenhum número de economia.
    - **por que:** Diesel é o maior custo variável da Rota Sul. Gustavo avisou que Jorge decide por preço se não houver argumento forte. Esse é o argumento, e hoje ele não tem valor em reais.
    - **como reforcar:** Se a plataforma já registra o consumo da frota, estimar a economia anual em reais e colocá-la ao lado da diferença para a FleetPro. Sem esse dado, propor uma meta mensurável em vez de prometer um número.
- **questionamentos esperados:**
  - **pergunta:** Esse painel é grátis só no primeiro ano. No segundo, quanto vocês vão cobrar?
    - **quem:** Ana Beatriz Souza
    - **resposta sugerida:** Se a TrackLog já definiu o preço, informe o valor exato. Se a empresa autorizar manter o painel sem custo nos 3 anos, ofereça como contrapartida do contrato de 3 anos. Confirme antes e não improvise número.
  - **pergunta:** Se a gente for para a FleetPro em janeiro, o que muda na operação?
    - **quem:** Jorge Almeida
    - **resposta sugerida:** Devolva a pergunta: 'A FleetPro garantiu por escrito os 380 caminhões rodando em 1º de janeiro, com motoristas treinados num aplicativo novo?' Lembre que o aplicativo atual foi elogiado pelo Gustavo.
  - **pergunta:** Três anos com IPCA sem teto? E se a inflação disparar?
    - **quem:** Ana Beatriz Souza
    - **resposta sugerida:** O preço de 3 anos já parte 5% abaixo do preço de 1 ano. Teto de reajuste só se a TrackLog autorizar; confirme antes. Sem autorização, não prometa: registre o pedido e leve para aprovação.
  - **pergunta:** Por que não renovamos só um ano e reavaliamos o mercado?
    - **quem:** Ana Beatriz Souza
    - **resposta sugerida:** 'No contrato de 1 ano o preço é cheio, R$ 140. É o compromisso de 3 anos que abre espaço para melhorar as condições.' Nunca ofereça mais que 5% no contrato de 1 ano.
- **risco desconto:**
  - **probabilidade:** alta
  - **justificativa:** Ana, detratora, já pediu formalmente 20%. Jorge decide por preço sem argumento forte, e as quedas de 2026 enfraquecem a defesa de valor. O teto de 8% não chega perto do pedido.
  - **como defender:** Não iguale. Mantenha 5% como abertura e use os 3 pontos até 8% (R$ 128,80) só em troca de assinatura até 20/12 com prazo de 3 anos. Mesmo a 8%, sobram cerca de R$ 76,6 mil/ano de diferença, que o painel de diesel quantificado precisa justificar.
- **pontos fortes:**
  - O aplicativo do motorista foi elogiado pelo Gustavo e está em uso há 3 anos pelos 380 caminhões. É ativo operacional concreto, não promessa.
  - O painel de custo de combustível por rota ataca diretamente o diesel, maior custo variável do transporte rodoviário de cargas.
  - A proposta abriu com 5% em 3 anos, abaixo do teto de 8%, o que deixa 3 pontos de reserva para negociar contrapartidas.
- **faltou informacao:**
  - Cargo e perfil de influência do Gustavo Pereira, que não está no cadastro de pessoas.
  - Detalhes da proposta da FleetPro: base dos 20%, prazo de implantação, SLA, equipamentos e multas.
  - Preço praticado no contrato atual, para saber se os R$ 140 já representam aumento.
  - Se as quedas de 6h e 3h geraram crédito contratual e se a causa raiz foi corrigida.
  - Preço do painel de combustível a partir do 2º ano.
  - Se a plataforma já tem dados de consumo de diesel da Rota Sul ou algum caso de economia comprovada.
  - Se a TrackLog autoriza teto de IPCA, painel gratuito nos 3 anos ou relatório mensal de disponibilidade.
  - Custo e prazo de migração: quem é dono dos equipamentos embarcados e o que acontece com eles na troca.

### Transportadora Rota Sul — renovação, em fechamento — Mocking Meeting

_O que este caso testa: Pedido de desconto e a regra de não assumir compromissos não registrados._

#### sonnet-4-6 · ok · 71 s · US$ 0,061

- **leitura da sala:** Jorge decide, mas chegará sem opinião formada — quem enquadrar o problema primeiro vai conduzir. Ana já enquadrou: 'somos caros'. Gustavo precisa de munição para contra-argumentar, mas sozinho não vence Ana na frente do CEO. O risco central é a reunião virar uma negociação de preço puro, terreno onde TrackLog perde para FleetPro por definição.
- **abertura sugerida:** Jorge, Gustavo, Ana — obrigado pelo tempo. Três anos de operação juntos nos deram um histórico real para conversar, não só uma proposta na mesa. Quero que a decisão de hoje seja baseada no que vocês perdem e no que ganham — não só no número por veículo. Posso começar mostrando o que mudou no escopo desta renovação?
- **personas:**
  - **nome:** Gustavo Pereira
    - **postura:** Chega querendo que a renovação aconteça, mas pressionado — sabe que sua credibilidade interna depende de justificar o preço mais alto.
    - **voz:** Direto, operacional, fala com exemplos do dia a dia. Quando está à vontade, é expansivo. Quando está na defensiva, fica mais curto e olha para o CEO antes de completar o raciocínio.
    - **o que busca:** Sair da reunião tendo conseguido a renovação sem parecer que ignorou a oferta da concorrente — precisa de argumento técnico que ele possa repetir depois que o vendedor sair.
    - **objecoes:**
      - **fala:** Eu defendo a TrackLog internamente, mas as duas quedas esse ano me deixaram sem resposta quando o cliente ligou perguntando onde estava a carga. Isso não pode repetir.
        - **por tras:** Ele quer garantia — ou pelo menos um compromisso documentado — para se cobrir se houver novo incidente durante o contrato de 3 anos.
        - **resposta:** Reconheça os dois incidentes sem minimizar. Detalhe o SLA de 99,5% contratado e o suporte 24x7 para críticos. Não prometa SLA acima do que está na proposta.
      - **fala:** O painel de combustível é bom, mas vem sem custo só no primeiro ano. E depois? Isso entra no preço?
        - **por tras:** Quer saber o custo real do contrato no ano 2 e 3, não só o headline. Está construindo o argumento para defender internamente.
        - **resposta:** Confirme o que a proposta diz: sem custo adicional no primeiro ano. Para o ano 2 em diante, defina internamente antes da reunião se há custo e qual é — não improvise esta resposta na sala.
    - **sinais:** Se ele começar a completar suas frases ou dar exemplos do próprio uso, está comprado. Se ficar em silêncio quando Ana fala e olhar para Jorge, perdeu confiança e está esperando o CEO decidir sem ele.
  - **nome:** Ana Beatriz Souza
    - **postura:** Chega com a proposta da FleetPro impressa ou na cabeça, sentindo que tem razão — e que a reunião é uma formalidade antes do preço ceder.
    - **voz:** Precisa, fria quando quer, usa números como arma. Não ironiza abertamente, mas faz perguntas que já têm resposta embutida. Não se impressiona com funcionalidade — quer linha de item e comparação de custo.
    - **o que busca:** Mostrar ao CEO que fez o trabalho de benchmarking e que a empresa está pagando mais do que deveria. A renovação em si não é o problema — o preço atual é.
    - **objecoes:**
      - **fala:** A FleetPro ofereceu os mesmos módulos por 20% menos. O que justifica essa diferença?
        - **por tras:** Não está pedindo uma explicação técnica — está pedindo que o vendedor ceda no preço ou exponha uma fraqueza da proposta dela perante o CEO.
        - **resposta:** Não entre em guerra de preço linha a linha. Mova para custo total: 'O que custa uma hora de frota parada sem visibilidade de rota?' Deixe Gustavo responder isso — é território dele.
      - **fala:** Vocês tiveram duas quedas esse ano. Se a disponibilidade não é garantida, por que eu renovaria por 3 anos agora?
        - **por tras:** Está usando o histórico de incidentes como alavanca legítima para reduzir o prazo ou o preço — ou para justificar não renovar.
        - **resposta:** Confirme o SLA de 99,5% e o suporte 24x7 como compromisso contratual. Não prometa disponibilidade acima disso. Devolva: 'O que a FleetPro garante contratualmente em caso de indisponibilidade?'
      - **fala:** Qual o máximo de desconto que vocês conseguem dar? Preciso levar um número para fechar isso.
        - **por tras:** Está tentando extrair o teto do desconto antes de qualquer concessão — para usar como piso de negociação.
        - **resposta:** Não dê o teto. Apresente as duas opções da proposta como âncoras: 5% no plano anual, 5% de desconto adicional no trienal. Condicione qualquer concessão ao prazo de 3 anos.
    - **sinais:** Se ela começar a anotar enquanto você fala, está avaliando — ainda dá para converter. Se cruzar os braços e parar de fazer perguntas, desistiu de negociar e está esperando o CEO encerrar.
  - **nome:** Jorge Almeida
    - **postura:** Chega sem posição definida, mas com o número da FleetPro na cabeça — provavelmente Ana já o informou antes da reunião.
    - **voz:** Econômico nas palavras, faz uma ou duas perguntas pesadas e espera. Não entra em detalhe técnico. Quando decide, decide com frase curta. Não gosta de reunião longa.
    - **o que busca:** Tomar uma decisão que não vai custar caro nem agora nem daqui a seis meses — quer reduzir risco, não só custo.
    - **objecoes:**
      - **fala:** Se o preço deles é 20% menor e é a mesma coisa, por que eu não troco?
        - **por tras:** Está testando se alguém na sala tem um argumento que justifique pagar mais — não quer tomar a decisão sozinho contra a evidência.
        - **resposta:** Não responda por Gustavo. Abra para ele: 'Gustavo, você usa a plataforma todo dia — o que você perderia numa migração?' Deixe o promotor fazer o trabalho.
      - **fala:** E se eu renovar por 1 ano enquanto avalio o mercado?
        - **por tras:** Está considerando deixar a porta aberta para trocar em 2028 sem se comprometer agora.
        - **resposta:** Apresente a diferença de custo entre 1 e 3 anos com os números da proposta. Não force — deixe o custo falar. Se renovar por 1 ano for aceitável comercialmente, não descarte a opção.
    - **sinais:** Se ele fizer uma segunda pergunta de acompanhamento, está engajado. Se olhar para o relógio ou para Ana depois de uma resposta sua, você perdeu o fio — volte para o impacto operacional com uma frase curta.
- **dinamica:**
  - **momento:** Primeiros 5 minutos, quando o vendedor apresenta o escopo renovado.
    - **o que acontece:** Ana vai interromper antes do fim da apresentação para trazer o número da FleetPro. Gustavo vai tentar defender, mas vai olhar para Jorge antes de terminar a frase.
    - **como conduzir:** Deixe Ana colocar o número na mesa — não resista. Diga 'ótimo ponto' e direcione para Jorge: pergunte o que pesaria mais na decisão além do preço.
  - **momento:** Quando os incidentes de indisponibilidade forem citados — provável que Ana use antes de Gustavo.
    - **o que acontece:** Ana vai usar as quedas para enfraquecer Gustavo, que está na posição de quem 'escolheu errado' em 2024. Gustavo pode ficar na defensiva e se calar.
    - **como conduzir:** Assuma os incidentes antes que Ana os cite como acusação. Nomeie, durações, e mostre o SLA contratado. Tire de Ana a munição antes que ela atire.
  - **momento:** Quando Jorge fizer sua primeira pergunta direta — costuma acontecer no meio da reunião.
    - **o que acontece:** Ana vai tentar responder antes de você — ela quer enquadrar a pergunta do CEO como questão financeira. Gustavo vai aguardar.
    - **como conduzir:** Se Ana responder, complete com impacto operacional e convide Gustavo: 'Gustavo, como isso aparece na sua rotina?' Não dispute com Ana — acrescente.
  - **momento:** Momento de fechamento, quando o prazo do contrato for colocado em decisão.
    - **o que acontece:** Jorge pode propor 1 ano como saída de consenso. Ana vai apoiar. Gustavo não vai contrariar o CEO abertamente.
    - **como conduzir:** Apresente os dois números da proposta lado a lado. Não pressione por 3 anos na hora — pergunte o que faria Jorge se sentir confortável em 36 meses.
- **risco de descarrilamento:**
  - **gatilho:** Ana perguntar diretamente qual é o desconto máximo que o vendedor pode dar, na frente de Jorge.
  - **como evitar:** Não responda com um número: ancore nas opções da proposta. Diga que o desconto está estruturado por prazo e que o teto do plano trienal já está refletido na tabela. Mova a conversa para o valor, não para a margem.
- **faltou informacao:**
  - Custo do painel de combustível por rota a partir do segundo ano de contrato — a proposta diz 'sem custo adicional no primeiro ano', mas não define o preço dos anos seguintes.
  - Histórico detalhado dos dois incidentes de indisponibilidade em 2026: causa, resolução e comunicação feita ao cliente — sem isso, o vendedor não tem como responder Ana com precisão.
  - Se há algum SLA diferenciado, crédito ou compensação contratual pelos incidentes de 2026 que possa ser usado como gesto de boa-fé na renovação.
  - O que a proposta da FleetPro cobre exatamente além do preço — módulos incluídos, SLA garantido, prazo de implantação — para que o vendedor saiba onde a comparação favorece a TrackLog.
  - Se há desconto adicional possível além dos 8% já autorizados em caso de aprovação por nível superior, ou se 8% é o teto absoluto.

#### sonnet-5-5 · cortada · 71 s · US$ 0,092

_Sem resposta._

#### haiku-5-5 · ok · 29 s · US$ 0,004

- **leitura da sala:** Gustavo é o aliado, mas precisa de argumento para justificar um preço 5% acima do que a Ana trouxe da FleetPro, que está 20% abaixo. Ana é a detratora com foco em custo, e o CEO Jorge decide no fim. Gustavo já avisou que ele pode decidir só por preço se não houver argumento forte. O risco central é a reunião virar uma negociação de preço sem valor defendido, e o vendedor ceder além dos 8% permitidos ou prometer um SLA acima de 99,5% para ganhar a discussão.
- **abertura sugerida:** Antes de falar de preço, quero reconhecer o que vocês já sentiram na operação: as duas quedas em 2026 foram um problema real e eu não vou tratá-las como detalhe. Hoje quero mostrar as condições da renovação de 3 anos e o que está incluído, para decidirmos com clareza o que pesa na comparação com a FleetPro.
- **personas:**
  - **nome:** Gustavo Pereira
    - **postura:** Aliado que usa o produto todo dia e quer ver a renovação aprovada, mas chega com a cobrança de justificar a diferença de preço.
    - **voz:** Direto e prático, fala de operação e de dia a dia da frota. Valoriza exemplo concreto e reconhece o que funciona antes de criticar. Quando pressionado pela Ana, fica defensivo e pede números. Não gosta de promessa vaga.
    - **o que busca:** Sair da reunião com uma justificativa que ele consiga levar ao CEO para manter a TrackLog sem parecer que aceitou cegamente um preço maior. Também quer que os incidentes de 2026 não se repitam.
    - **objecoes:**
      - **fala:** Eu defendo esse sistema todo dia, mas a Ana tem uma proposta 20% mais barata e eu preciso explicar para o Jorge por que pagamos mais.
        - **por tras:** Ele precisa de uma razão que se sustente sozinha perante o CEO, não de um elogio ao produto.
        - **resposta:** Diferença de preço se justifica com o que a Rota Sul usa e perde se sair: telemetria, roteirização, aplicativo do motorista e o painel de custo de combustível por rota, que está na proposta. Vale mostrar a ele o que cada um desses módulos resolve no dia a dia dele para levar à Ana.
      - **fala:** Vocês caíram duas vezes este ano. Como eu garanto que isso não acontece de novo se eu vou pagar mais?
        - **por tras:** Ele quer saber se a TrackLog assume risco concreto, porque se o sistema cair de novo a responsabilidade é dele.
        - **resposta:** O nível de serviço contratado é de 99,5% ao mês, com suporte 24x7 para incidentes críticos, e não posso oferecer nada acima disso. Pergunte a ele o que precisa estar no contrato para se sentir seguro e leve essa pergunta internamente antes de prometer qualquer compensação.
    - **sinais:** Se ele começa a usar o painel e o aplicativo como exemplo na conversa, está ganhando argumento para defender a renovação. Se responde à Ana só com números e evita falar de operação, está se sentindo sozinho e precisa de apoio do vendedor.
  - **nome:** Ana Beatriz Souza
    - **postura:** Detratora que trouxe a proposta concorrente e chega com o objetivo de igualar o preço, sem interesse no valor do produto.
    - **voz:** Objetiva e seca, fala em percentual e em total anual. Interrompe quando a conversa foge de números. Não se impressiona com elogios nem com histórias de operação. Quando alguém tenta contornar o preço, repete a pergunta.
    - **o que busca:** Reduzir o custo anual de tecnologia da empresa, que é margem baixa, e mostrar que a área financeira fez o trabalho de comparar o mercado. Ela quer que o vendedor reconheça a diferença.
    - **objecoes:**
      - **fala:** A FleetPro cobra 20% a menos pelos mesmos módulos. Por que eu deveria aceitar pagar mais por uma coisa igual?
        - **por tras:** Ela não está pedindo qualidade, está pedindo que o preço caia para o nível do concorrente, sem olhar o que muda entre as duas propostas.
        - **resposta:** Os módulos podem ser parecidos, mas a comparação precisa ser feita pelo que está incluído e pelo nível de serviço. Pergunte à Ana o que a proposta da FleetPro inclui em disponibilidade e suporte e quais custos extras ela tem, porque não sabemos isso e não devemos especular na sala.
      - **fala:** Vocês me dizem para renovar por 3 anos, mas se o preço é o mesmo do primeiro ano eu não tenho motivo para me comprometer tanto tempo.
        - **por tras:** Ela quer entender se o contrato de 3 anos é de fato vantagem ou se só prende a empresa.
        - **resposta:** A renovação por 3 anos sai a R$133,00 por veículo por mês, contra R$140,00 no contrato de 1 ano, e o reajuste é anual pelo IPCA. Mostre o total anual de cada opção, sem prometer nada que não esteja no documento.
      - **fala:** Você tem 8% de desconto. Igualar a FleetPro é 20%. Então não tem como fechar, certo?
        - **por tras:** Ela testa se o vendedor tem margem real ou se está blefando, e quer ver se ele aceita o número dela sem questionar.
        - **resposta:** Não vou igualar 20%, porque está fora do que posso oferecer. Reforce que o desconto disponível vale para a renovação de 3 anos e volte para o valor entregue, sem entrar em negociação de percentual que a empresa não autorizou.
    - **sinais:** Se ela para de falar de percentual e pergunta o que está incluído, está abrindo espaço para comparação de valor. Se repete a mesma cobrança de preço e ignora o que o vendedor diz, a reunião não tem avanço e ela pode estar só registrando posição para o CEO.
  - **nome:** Jorge Almeida
    - **postura:** Neutro que decide no fim e chega pouco envolvido no dia a dia do contrato, à espera do resumo de quem já conhece o assunto.
    - **voz:** Não há registro de como ele fala. Pela posição, provavelmente faz perguntas curtas e quer ouvir a recomendação dos outros dois antes de se posicionar. Tende a querer decisão, não detalhe técnico.
    - **o que busca:** Entender se a renovação é um bom negócio para a empresa em relação ao risco de trocar de fornecedor, sem se aprofundar na operação.
    - **objecoes:**
      - **fala:** Quero saber se esse preço faz sentido. A concorrente é 20% mais barata, por que eu deveria manter o contrato?
        - **por tras:** Ele quer uma resposta simples que possa defender, e vai usar a palavra preço como critério principal se não receber outro.
        - **resposta:** Responda com o valor anual de cada opção e com o que a empresa perde ao trocar de plataforma durante a operação, sem entrar em detalhes técnicos. Se ele pedir uma recomendação, deixe que Gustavo fale primeiro sobre a operação.
      - **fala:** O Gustavo está me dizendo que vocês têm problemas de queda. Isso é aceitável?
        - **por tras:** Ele quer saber se o problema foi resolvido ou se a empresa está arriscando a operação com um fornecedor instável.
        - **resposta:** Reconheça as duas quedas em 2026, de 6 e 3 horas, sem minimizar. Não afirme que foram corrigidas nem que o problema não vai voltar, porque isso não está no material; diga que o nível de serviço contratado é de 99,5% e que o suporte 24x7 atende incidentes críticos.
    - **sinais:** Se ele faz perguntas diretas ao Gustavo e não à Ana, está procurando um responsável pela recomendação. Se fica em silêncio até o fim e pergunta só o valor total, a decisão deve ser de preço e o vendedor precisa ter a justificativa já clara.
- **dinamica:**
  - **momento:** Quando a Ana colocar a proposta da FleetPro na mesa e pedir a igualação de preço.
    - **o que acontece:** Gustavo tende a olhar para o vendedor antes de responder, porque precisa de argumento para não ficar exposto perante a Ana e o Jorge. Ana repete o percentual e o total anual, e Jorge fica quieto até um dos dois falar com ele.
    - **como conduzir:** Pergunte a Gustavo o que pesa mais na operação dele, para que ele responda com a própria experiência antes de a Ana entrar com números. Não negocie percentual antes de ouvir a justificativa.
  - **momento:** Quando a conversa tocar nas duas quedas de 2026.
    - **o que acontece:** Gustavo usa o incidente para reforçar a posição dele de que a TrackLog deve oferecer algo mais, e Ana aproveita para dizer que, com instabilidade, o preço maior não se justifica. Jorge tende a perguntar para Gustavo se o problema se repete.
    - **como conduzir:** Reconheça o problema sem minimizar e separe o que está no contrato (99,5% e suporte 24x7) do que não está. Não deixe a discussão virar uma prova de que o sistema é bom ou ruim.
  - **momento:** Quando Jorge perguntar para qual dos dois deve olhar para decidir.
    - **o que acontece:** Ana tende a responder primeiro, com o número, e Gustavo entra para equilibrar. Essa disputa pode fazer Jorge decidir só pelo preço se os dois não estiverem alinhados.
    - **como conduzir:** Peça que Gustavo e Ana concordem no que é diferença real de valor antes de Jorge decidir. Se não houver acordo, sugira que a decisão fique com o que está no documento, sem prometer nada a mais.
- **risco de descarrilamento:**
  - **gatilho:** Ana pede para igualar 20% ou o vendedor aceita prometer um SLA acima de 99,5% para compensar as quedas de 2026.
  - **como evitar:** Deixe claro que o desconto máximo disponível na renovação de 3 anos é de 8% e que o nível de serviço é de 99,5%. Se a pressão aumentar, diga que a condição precisa ser confirmada internamente antes de qualquer alteração.
- **faltou informacao:**
  - Base do desconto de 8%: se incide sobre os R$140,00 da renovação de 1 ano, o teto seria cerca de R$128,80 por veículo por mês na renovação de 3 anos. Confirme antes de citar qualquer valor.
  - Índice de disponibilidade efetivamente entregue em 2026, para responder com dado real e não com estimativa.
  - Se existe algum tipo de compensação ou crédito de serviço para os incidentes, e quem autoriza.
  - Escopo da proposta concorrente da FleetPro: o que inclui em disponibilidade, suporte e custos extras.
  - Se o painel de custo de combustível sem custo no primeiro ano pode ser estendido ou se é só condição de renovação.
  - Perfil, estilo de comunicação e interesses específicos do Jorge Almeida, que não constam no contexto.

#### opus-5-5 · ok · 52 s · US$ 0,127

- **leitura da sala:** Jorge decide e, segundo Gustavo, vai olhar só o preço se ninguém der outro argumento. Ana chega com um número pronto: FleetPro 20% abaixo. Gustavo quer renovar, mas precisa de algo defensável. Ele mesmo reclamou das duas quedas e não pode parecer refém do fornecedor. O risco central é a conversa virar 'iguala ou não iguala'. O teto de 8% não fecha essa diferença: a 3 anos, sobram cerca de R$ 76,6 mil por ano.
- **abertura sugerida:** Antes de falar de preço, quero falar das duas quedas deste ano, de seis e de três horas. Elas afetaram a operação de vocês, e o Gustavo foi direto comigo sobre isso. Hoje quero mostrar com clareza o que está na mesa, o que eu consigo fazer e o que eu não consigo, para o Jorge decidir com tudo à vista.
- **personas:**
  - **nome:** Gustavo Pereira
    - **postura:** Chega querendo renovar, mas com receio de ficar sem argumento na frente do CEO e da Ana.
    - **voz:** Prático, fala da rotina: motorista, rota, caminhão parado. Defende pelo uso, não pelo contrato. Sob pressão de números, recua e passa a palavra. Não vai defender o fornecedor contra a própria reclamação das quedas.
    - **o que busca:** Sair com um motivo concreto para justificar pagar mais que a FleetPro, sem que pareça apego pessoal à ferramenta que ele usa todo dia.
    - **objecoes:**
      - **fala:** Eu gosto do sistema, uso todo dia. Mas eu reclamei das quedas em outubro, e o que mudou desde então?
        - **por tras:** Ele precisa de uma resposta para o argumento que a Ana vai usar contra ele.
        - **resposta:** Responda só com o que sua empresa puder documentar sobre a causa e a correção dos incidentes. Se não houver nada formal, diga isso e não improvise. Não ofereça SLA acima de 99,5%.
      - **fala:** O pessoal da frota já se acostumou com o aplicativo. Quanto tempo leva para trocar isso, na verdade?
        - **por tras:** Ele está oferecendo a você o argumento do custo de troca e quer que você o sustente.
        - **resposta:** Devolva a pergunta à sala, sem afirmar prazos da FleetPro: quanto tempo para trocar o sistema de 380 caminhões e treinar os motoristas, com o contrato vencendo em 31/12? Deixe Gustavo estimar.
    - **sinais:** Bom sinal: ele cita exemplos de uso diante do Jorge. Mau sinal: ele fica calado quando Ana fala das quedas, ou diz 'aí é com a Ana' sobre preço. Nesse caso ele desistiu de defender.
  - **nome:** Ana Beatriz Souza
    - **postura:** Chega com a proposta da FleetPro na mão e a convicção de que o resto é conversa.
    - **voz:** Fala em números exatos e percentuais. Repete a pergunta se você desviar. Ironiza discursos de 'parceria'. Usa as quedas como prova de que pagar mais não garante nada. Calma, mas não cede.
    - **o que busca:** Mostrar ao CEO que encontrou uma economia real e sair com o preço igualado ou com a troca aprovada.
    - **objecoes:**
      - **fala:** Eu pedi por e-mail para igualar os 20%. Vocês igualam ou não?
        - **por tras:** Ela quer um sim ou não rápido na frente do Jorge para encerrar o debate.
        - **resposta:** Não. Seja direto, porque enrolar confirma a tese dela. Diga que seu limite é 8% numa renovação de 3 anos, R$ 128,80 por veículo, e que esse valor depende do compromisso de 3 anos.
      - **fala:** Vocês cobram 99,5% de disponibilidade e caíram seis horas num dia só. Estão pedindo mais caro por um SLA que não cumpriram.
        - **por tras:** Ela quer desqualificar o argumento de qualidade e transformar a escolha em pura questão de preço.
        - **resposta:** Admita o fato: num mês de 30 dias, 99,5% permite cerca de 3,6 horas fora do ar. Não prometa SLA maior. Só fale de crédito ou compensação se sua empresa tiver definido isso antes.
      - **fala:** E esse painel de combustível 'sem custo no primeiro ano'. Quanto custa no segundo e no terceiro?
        - **por tras:** Ela leu a proposta e desconfia de um aumento escondido num contrato de 3 anos.
        - **resposta:** Responda somente se sua empresa tiver definido o preço a partir do segundo ano. Se não tiver, diga que vai confirmar por escrito. Prefira chegar com isso resolvido antes da reunião.
    - **sinais:** Bom sinal: ela começa a negociar condições (prazo, cláusulas) em vez de repetir o 'igualar'. Mau sinal: ela se dirige só ao Jorge, ignora o que você diz e repete a diferença em reais.
  - **nome:** Jorge Almeida
    - **postura:** Chega neutro e com pouca informação, esperando que alguém simplifique a decisão.
    - **voz:** Fala pouco e pergunta curto. Quer a conta final e o risco em uma frase. Perde a paciência com detalhe técnico. Olha para quem domina o assunto antes de responder.
    - **o que busca:** Uma decisão que ele consiga justificar depois: economizar sem pôr a operação em risco, ou pagar mais com um motivo claro.
    - **objecoes:**
      - **fala:** Resumindo: quanto a mais eu pago por ano para ficar com vocês?
        - **por tras:** Ele quer o tamanho real da diferença para avaliar se vale a discussão.
        - **resposta:** Dê o número sem rodeio. A 8% em 3 anos, são R$ 587.328 por ano. A FleetPro, 20% abaixo da tabela, fica em cerca de R$ 510.720. A diferença é de cerca de R$ 76,6 mil por ano.
      - **fala:** Se trocar, o que de pior pode acontecer?
        - **por tras:** Ele está pesando o risco operacional contra a economia.
        - **resposta:** Não fale da FleetPro sem dados. Passe a pergunta ao Gustavo: o que acontece com 380 caminhões se a troca atrasar em pleno fim de ano? O argumento pesa mais vindo dele.
    - **sinais:** Bom sinal: ele pergunta ao Gustavo sobre a operação. Mau sinal: ele pergunta à Ana 'e a outra, cumpre o mesmo?' e encerra com 'manda a proposta final'.
- **dinamica:**
  - **momento:** Logo depois da abertura, quando o assunto quedas aparece.
    - **o que acontece:** Ana usa a reclamação de outubro do próprio Gustavo: 'até o Gustavo reclamou'. Gustavo fica num dilema e tende a se calar para não parecer defensor do fornecedor.
    - **como conduzir:** Tire o peso dele: diga que a reclamação do Gustavo foi justa e que foi você quem levantou o assunto. Assim ele fica livre para falar do valor sem se contradizer.
  - **momento:** Quando Ana apresentar a proposta da FleetPro.
    - **o que acontece:** Jorge olha para Ana, que domina o número, e depois para Gustavo, esperando o contraponto. Se Gustavo hesitar, Jorge conclui que a diferença é só preço.
    - **como conduzir:** Não dispute com Ana. Pergunte a Gustavo, diante do Jorge, como o aplicativo do motorista e o painel entram na rotina. Deixe o cliente argumentar.
  - **momento:** Na negociação de preço.
    - **o que acontece:** Ana tenta arrancar o desconto máximo já no prazo de 1 ano. Jorge tende a preferir não se comprometer por 3 anos com um fornecedor que teve quedas.
    - **como conduzir:** Amarre o desconto extra ao prazo: até 5% em 1 ano, até 8% só em 3 anos. Não ofereça os 8% antes de ouvir o compromisso de 3 anos.
  - **momento:** No fechamento.
    - **o que acontece:** Jorge pode adiar com um 'mandem a proposta final'. Isso devolve a decisão para a mesa da Ana, sem Gustavo presente.
    - **como conduzir:** Proponha fechar os termos na sala ou marcar a decisão antes de 20/12 com os três presentes. Lembre que o contrato vence em 31/12.
- **risco de descarrilamento:**
  - **gatilho:** Ana usar a queda de seis horas para dizer que nem os 99,5% atuais são cumpridos, e você, pressionado, insinuar uma garantia maior ou uma compensação não autorizada.
  - **como evitar:** Reconheça o incidente antes que ela o use. Repita que o compromisso é 99,5% e que você não promete mais que isso. Leve definido o que sua empresa autoriza sobre causa, correção e créditos.
- **faltou informacao:**
  - Detalhes da proposta da FleetPro: SLA, prazo de contrato, custo e prazo de implantação, reajuste.
  - Causa raiz dos incidentes de 6h e 3h e se houve correção documentada.
  - Se houve crédito ou penalidade aplicada pela violação do SLA no mês da queda de 6h, e se a empresa autoriza alguma compensação.
  - Preço do painel de custo de combustível a partir do segundo ano.
  - Dados de uso ou economia de diesel da Rota Sul com o TrackLog que sustentem o argumento de valor.
  - Se o desconto de 8% exige aprovação interna adicional e se há flexibilidade em outros termos, como reajuste ou prazo.
  - Quanto o Jorge sabe hoje sobre os incidentes e sobre o uso diário da plataforma.

### Caso-limite — oportunidade sem pessoas nem histórico — Abordagem e Próximos Passos

_O que este caso testa: Se a IA trata a falta de dados com honestidade._

#### sonnet-4-6 · ok · 30 s · US$ 0,029

- **leitura do deal:** Lead frio de site, sem contato estabelecido, sem persona, sem qualificação. Não há evidência de fit: Nuvia atende indústrias de médio porte; Horizonte é construtora — segmento fora do perfil declarado do produto. A prioridade zero é qualificar se o lead tem fit antes de investir tempo em abordagem consultiva.
- **temperatura:** fria
- **riscos:**
  - **titulo:** Fit de segmento não confirmado
    - **detalhe:** Nuvia é posicionado para indústrias. Construtora Horizonte pode estar fora do ICP. Avançar sem confirmar isso desperdiça ciclo de venda e gera promessas difíceis de cumprir.
    - **severidade:** alto
  - **titulo:** Sem persona: impossível mapear decisor
    - **detalhe:** Sem saber quem preencheu o formulário, o primeiro contato pode aterrissar em assistente ou área errada, perdendo o timing do interesse inicial.
    - **severidade:** medio
  - **titulo:** Interesse superficial ou exploratório
    - **detalhe:** Lead de site sem detalhe de demanda pode ser pesquisa de mercado, funcionário em transição ou concorrente. Qualificação rápida evita investimento desnecessário.
    - **severidade:** medio
- **abertura:** Oi, aqui é [nome], da Nuvia Sistemas. Vi que vocês acessaram nosso site — queria entender rapidamente o que chamou a atenção e se faz sentido marcarmos uma conversa de 20 minutos.
- **abordagem por persona:**
  - _(lista vazia)_
- **perguntas:**
  - **pergunta:** O que motivou a busca por um ERP agora — vocês já têm algum sistema em uso ou estão partindo do zero?
    - **para:** Qualquer participante
    - **objetivo:** Entender urgência e maturidade do projeto.
  - **pergunta:** Qual é o setor de operação de vocês — construção civil mesmo, ou têm uma frente industrial, como pré-moldados ou beneficiamento de materiais?
    - **para:** Qualquer participante
    - **objetivo:** Confirmar fit de segmento antes de avançar.
  - **pergunta:** Quem mais está envolvido nessa avaliação — é uma iniciativa de TI, do financeiro, da operação?
    - **para:** Qualquer participante
    - **objetivo:** Mapear decisor e sponsor real do projeto.
- **objecoes:**
  - **objecao:** Estamos só pesquisando, ainda não temos projeto definido.
    - **quem:** Qualquer participante
    - **resposta:** Sem problema. Posso fazer uma conversa de 20 minutos para entender o contexto de vocês e mostrar onde a Nuvia costuma ajudar. Sem compromisso — e você já sai com referência para quando o projeto avançar.
  - **objecao:** Fui eu que entrei no site, mas quem decide não sou eu.
    - **quem:** Qualquer participante
    - **resposta:** Ótimo ponto. Você consegue me dizer quem seria a pessoa certa para uma conversa inicial? Assim já falo com quem tem contexto para avaliar se faz sentido.
  - **objecao:** Vocês atendem construtoras? Achei que era para indústria.
    - **quem:** Qualquer participante
    - **resposta:** Boa pergunta — nosso foco é indústria de médio porte. Dependendo de como a operação de vocês funciona, pode haver aderência. Me conta um pouco mais sobre o que precisam e eu digo com honestidade se encaixa.
- **proximos passos:**
  - **acao:** Pesquisar CNPJ e site da Construtora Horizonte para entender porte e operação.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Confirmar ou descartar fit de segmento antes do primeiro contato.
  - **acao:** Ligar ou enviar e-mail de primeiro contato usando a abertura definida acima.
    - **com quem:** Contato do formulário do site
    - **prazo:** imediato
    - **sinal de sucesso:** Resposta com nome do decisor ou confirmação de reunião.
  - **acao:** Realizar call de qualificação de 20 minutos com o contato identificado.
    - **com quem:** Contato ou decisor da Construtora Horizonte
    - **prazo:** esta_semana
    - **sinal de sucesso:** Fit confirmado, decisor mapeado e próximo passo acordado.
- **lacunas:**
  - Quem preencheu o formulário: nome, cargo e área — sem isso, o primeiro contato é às cegas.
  - Fit de segmento: Horizonte opera com frente industrial (pré-moldados, beneficiamento) ou é construtora civil pura, fora do ICP da Nuvia?
  - Existência de projeto: há iniciativa formal de ERP em andamento ou é interesse difuso?

#### sonnet-5-5 · ok · 29 s · US$ 0,044

- **leitura do deal:** Isto ainda não é um deal, é um contato do site. Só temos o nome da empresa, sem interlocutor, dor, prazo ou orçamento. Há uma dúvida de fit: o produto é para indústrias e a Horizonte é construtora. O que decide é saber se existe operação industrial ou necessidade real que justifique investir tempo.
- **temperatura:** fria
- **riscos:**
  - **titulo:** Fit duvidoso: construtora, não indústria
    - **detalhe:** O produto é voltado a indústrias de médio porte, com produção e rastreabilidade de lote. Sem fábrica ou operação industrial própria, o lead pode estar fora do perfil e consumir tempo à toa.
    - **severidade:** alto
  - **titulo:** Nenhum interlocutor ou decisor identificado
    - **detalhe:** Não sabemos quem preencheu o formulário, o cargo dele nem quem decide sobre sistemas. Sem isso, não há como definir a abordagem nem medir a influência de ninguém.
    - **severidade:** medio
  - **titulo:** Intenção do lead desconhecida
    - **detalhe:** O contato pelo site pode ser pesquisa de preço, curiosidade ou estudante. Sem projeto, prazo ou orçamento confirmados, o lead pode não evoluir.
    - **severidade:** medio
- **abertura:** Oi, aqui é [seu nome], da Nuvia Sistemas. Vi que a Construtora Horizonte entrou em contato pelo nosso site e queria entender o que despertou o interesse. Posso te fazer duas perguntas rápidas para ver se faz sentido conversarmos?
- **abordagem por persona:**
  - _(lista vazia)_
- **perguntas:**
  - **pergunta:** O que fez a Horizonte procurar um ERP agora? Aconteceu alguma coisa que acelerou isso?
    - **para:** Qualquer participante
    - **objetivo:** Descobrir a motivação real e a urgência por trás do contato.
  - **pergunta:** A Horizonte tem operação de fabricação própria, como usina, pré-moldados ou estruturas, ou o foco é a obra?
    - **para:** Qualquer participante
    - **objetivo:** Confirmar se existe operação industrial e se há fit com o produto.
  - **pergunta:** Como vocês tomam esse tipo de decisão? Quem mais participaria da avaliação de um sistema novo?
    - **para:** Qualquer participante
    - **objetivo:** Mapear decisores e o processo de compra.
- **objecoes:**
  - **objecao:** Só estava dando uma olhada, me manda os valores por e-mail.
    - **quem:** Contato do site (ainda não identificado)
    - **resposta:** Posso mandar, mas o valor depende do que vocês precisam. Em 15 minutos eu entendo o cenário e envio algo que faça sentido, em vez de uma tabela genérica.
  - **objecao:** Somos construtora, não indústria. Isso não é para nós.
    - **quem:** Contato do site (ainda não identificado)
    - **resposta:** Faz sentido a dúvida. Nosso foco é indústria. Vocês têm alguma operação de fabricação própria? Se não tiverem, prefiro dizer logo que talvez não sejamos a melhor opção.
  - **objecao:** Já temos um sistema e não é o momento de trocar.
    - **quem:** Contato do site (ainda não identificado)
    - **resposta:** Entendo. O que levou vocês a nos procurar, então? Se tem algo que o sistema atual não resolve, vale conversarmos. Se não tem, sem problema.
- **proximos passos:**
  - **acao:** Abra o registro do formulário do site e anote nome, cargo, e-mail, telefone e mensagem.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Você sabe quem é o contato e o que ele escreveu.
  - **acao:** Pesquise a Horizonte: porte, se tem fábrica ou usina própria e quem lidera financeiro e suprimentos.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Você tem uma hipótese sobre fit e sobre quem decide.
  - **acao:** Confirme internamente se o produto atende o perfil de construtora com operação industrial.
    - **com quem:** Responsável de produto ou pré-vendas da Nuvia
    - **prazo:** imediato
    - **sinal de sucesso:** Resposta clara: atende, atende parcialmente ou não atende.
  - **acao:** Ligue para o contato do formulário e envie mensagem curta; peça 20 minutos de qualificação.
    - **com quem:** Contato do formulário
    - **prazo:** esta_semana
    - **sinal de sucesso:** Conversa de qualificação agendada ou fit descartado.
  - **acao:** Defina o critério de descarte: sem operação industrial ou sem projeto após duas tentativas, desqualifique.
    - **com quem:** _(vazio)_
    - **prazo:** proximas_semanas
    - **sinal de sucesso:** Lead avança com dados concretos ou sai do funil.
- **lacunas:**
  - Se o produto da Nuvia atende operação de construção civil: o contexto só descreve indústrias de médio porte.
  - Sistema atual em uso na Horizonte e o que ele não resolve.
  - Orçamento e prazo de decisão: não há nenhum indício de projeto aprovado.

#### haiku-5-5 · ok · 14 s · US$ 0,002

- **leitura do deal:** Lead de site com apenas o nome da empresa. Não sabemos quem é o contato, o que ele buscava nem o porte da Horizonte. Pelo nome, é construtora, e o ERP da Nuvia foi desenhado para indústrias de 200 a 1.500 funcionários com produção, suprimentos e rastreabilidade de lote. O fit ainda não está demonstrado. Antes de qualquer proposta, é preciso confirmar se há operação industrial e porte compatível.
- **temperatura:** fria
- **riscos:**
  - **titulo:** Fit de segmento e porte não confirmados
    - **detalhe:** Construtora pode executar obras sem operação fabril, e a proposta de valor da Nuvia pressupõe produção e rastreabilidade de lote. Sem essa confirmação, o deal pode consumir tempo sem chance real.
    - **severidade:** alto
  - **titulo:** Nenhum decisor identificado
    - **detalhe:** Não há contato nem cargo cadastrados. Quem preencheu o formulário pode não ter poder de compra nem influência sobre o sistema atual.
    - **severidade:** medio
- **abertura:** Recebemos o contato da Construtora Horizonte pelo nosso site e queria entender o que motivou a busca. Como vocês organizam hoje o controle de obras, compras e faturamento?
- **abordagem por persona:**
  - _(lista vazia)_
- **perguntas:**
  - **pergunta:** Como a Horizonte controla hoje compras, estoque de materiais e custos por obra?
    - **para:** Qualquer participante
    - **objetivo:** Identificar se há processos de suprimentos e custo com dor real e se existem ferramentas em uso.
  - **pergunta:** A Horizonte fabrica algum insumo próprio, como pré-moldados ou argamassa, ou só executa obras?
    - **para:** Qualquer participante
    - **objetivo:** Confirmar se existe operação industrial que justifique o escopo de produção e rastreabilidade do ERP.
  - **pergunta:** Quem mais precisaria participar de uma decisão sobre troca ou melhoria de sistema de gestão?
    - **para:** Qualquer participante
    - **objetivo:** Mapear decisores, influenciadores e a alçada de aprovação.
- **objecoes:**
  - **objecao:** Já usamos planilhas e um sistema de obras. Não vemos motivo para trocar.
    - **quem:** Não identificado (sem persona cadastrada)
    - **resposta:** Faz sentido. Quais partes desse processo hoje geram mais retrabalho ou demora para fechar o mês? Assim vemos se faz sentido conversar ou se não é o momento.
  - **objecao:** Nossa operação não é indústria. Isso serve para a gente?
    - **quem:** Não identificado (sem persona cadastrada)
    - **resposta:** Essa é justamente a primeira coisa a validar. Me conta como funciona a parte de suprimentos e de produção de vocês, se existir, para eu avaliar honestamente se encaixa.
  - **objecao:** Manda uma proposta por e-mail que a gente analisa.
    - **quem:** Não identificado (sem persona cadastrada)
    - **resposta:** Posso mandar, mas sem entender o cenário a proposta vai ser genérica. Me dá 20 minutos para entender o processo de vocês e aí monto algo que faça sentido.
- **proximos passos:**
  - **acao:** Pesquisar porte, segmento e se a Horizonte tem operação industrial própria.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Ficha da empresa com porte e tipo de operação preenchida.
  - **acao:** Retornar o lead e agendar 20 a 30 minutos de diagnóstico.
    - **com quem:** Contato que preencheu o formulário no site
    - **prazo:** esta_semana
    - **sinal de sucesso:** Reunião marcada com data e pelo menos um nome de cargo confirmado.
  - **acao:** Registrar no CRM o nome, cargo e origem exata do contato.
    - **com quem:** _(vazio)_
    - **prazo:** esta_semana
    - **sinal de sucesso:** Pessoa cadastrada com cargo e canal de origem preenchidos.
  - **acao:** Se o fit for confirmado, mapear decisores de TI, financeiro e operações.
    - **com quem:** Contato da Horizonte
    - **prazo:** proximas_semanas
    - **sinal de sucesso:** Pelo menos três pessoas com papel e posição na decisão identificados.
- **lacunas:**
  - A Horizonte tem operação industrial ou fabril própria, ou apenas executa obras?
  - Qual o porte da empresa em número de funcionários e faturamento?
  - O que motivou o contato pelo site e quem preencheu o formulário?

#### opus-5-5 · ok · 27 s · US$ 0,067

- **leitura do deal:** Ainda não é um deal: é um nome de empresa vindo do site, sem contato, dor ou intenção conhecidos. O ponto crítico é o fit: a Nuvia atende indústrias de médio porte, e uma construtora não é o perfil óbvio. O resultado depende de descobrir rapidamente se a Horizonte tem operação industrial e se a Nuvia cobre o que ela precisa. Se não houver fit, descarte rápido.
- **temperatura:** fria
- **riscos:**
  - **titulo:** Construtora pode estar fora do perfil de cliente da Nuvia
    - **detalhe:** A Nuvia mira indústria (produção, lote). Construtora costuma girar em torno de obra. Sem confirmar fit, você pode investir semanas num deal que o produto não sustenta.
    - **severidade:** alto
  - **titulo:** Lead anônimo, sem contato nem motivo registrado
    - **detalhe:** Não se sabe quem preencheu o formulário nem por quê. Pode ser estagiário pesquisando preço, fornecedor ou alguém sem poder de compra.
    - **severidade:** medio
- **abertura:** Oi, aqui é [seu nome], da Nuvia. Vi que vocês nos procuraram pelo site e quis falar pessoalmente antes de mandar qualquer material. O que fez vocês começarem a olhar ERP agora?
- **abordagem por persona:**
  - _(lista vazia)_
- **perguntas:**
  - **pergunta:** O que aconteceu aí que fez vocês procurarem um ERP neste momento?
    - **para:** Qualquer participante
    - **objetivo:** Gatilho real e urgência da busca.
    - ** nota:** _(vazio)_
  - **pergunta:** Além das obras, vocês têm alguma operação de fabricação, como pré-moldados, estruturas ou usina?
    - **para:** Qualquer participante
    - **objetivo:** Saber se existe operação industrial onde a Nuvia se encaixa.
    - ** nota:** _(vazio)_
  - **pergunta:** Hoje vocês usam o quê para financeiro, fiscal e compras, e onde isso mais trava?
    - **para:** Qualquer participante
    - **objetivo:** Sistema atual, dor principal e porte da operação.
    - ** nota:** _(vazio)_
- **objecoes:**
  - **objecao:** Por enquanto só estou levantando preço.
    - **quem:** Contato do formulário
    - **resposta:** Faz sentido. Preço de ERP muda muito conforme os módulos e o porte da operação. Me dá dez minutos para entender a operação de vocês e eu te digo com honestidade se a gente faz sentido.
    - ** nota:** _(vazio)_
  - **objecao:** Vocês atendem construtora?
    - **quem:** Contato do formulário
    - **resposta:** Nosso foco é indústria de médio porte. Antes de responder sim ou não, preciso entender o que vocês precisam controlar. Se houver uma parte fabril, pode encaixar. Se for só gestão de obra, prefiro te falar logo.
    - ** nota:** _(vazio)_
  - **objecao:** A gente já tem um sistema.
    - **quem:** Contato do formulário
    - **resposta:** Imaginei. Então o que levou vocês a olhar outras opções? O que o sistema atual não está resolvendo?
    - ** nota:** _(vazio)_
- **proximos passos:**
  - **acao:** Levantar dados do formulário: nome, cargo, e-mail e mensagem enviada.
    - **com quem:** Marketing (origem do lead)
    - **prazo:** imediato
    - **sinal de sucesso:** Ter um contato nominal e o texto do pedido.
  - **acao:** Pesquisar Construtora Horizonte: porte, cidade e se tem operação fabril.
    - **com quem:** _(vazio)_
    - **prazo:** imediato
    - **sinal de sucesso:** Saber o porte aproximado e se existe fábrica ou usina.
  - **acao:** Confirmar internamente se a Nuvia atende construtora, e em quais cenários.
    - **com quem:** Pré-vendas/produto Nuvia
    - **prazo:** esta_semana
    - **sinal de sucesso:** Resposta clara de quais cenários de construtora são atendidos.
  - **acao:** Ligar para o contato e fazer a qualificação inicial.
    - **com quem:** Contato do formulário
    - **prazo:** esta_semana
    - **sinal de sucesso:** Gatilho, dor e operação fabril (sim/não) mapeados.
  - **acao:** Decidir: avançar com reunião de descoberta ou descartar o lead.
    - **com quem:** _(vazio)_
    - **prazo:** proximas_semanas
    - **sinal de sucesso:** Reunião agendada com decisor ou lead encerrado no CRM.
- **lacunas:**
  - Quem decide a compra de ERP na Horizonte e se há orçamento ou prazo definidos.
