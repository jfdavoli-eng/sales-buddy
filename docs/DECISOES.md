# Registro de decisões — Sales Buddy

Por que cada caminho foi escolhido. Uma decisão nova entra no fim da seção da versão em que foi tomada. Uma decisão revista não é apagada: ganha uma linha dizendo o que mudou e quando.

Princípio que guia todas: **"Entrega valor no MVP, sofistica nas próximas versões."**

## Produto (documento de requisitos v2.0, junho de 2026)

| Decisão | Escolha | Por quê |
| --- | --- | --- |
| Integração com CRM | Fora do MVP | Cada CRM é um projeto separado. O app standalone valida o produto primeiro |
| Cadastro | Formulários simples, não chat | Para entrada de dados, velocidade vale mais que conversa |
| Probabilidade de fechamento | Análise qualitativa, não percentual | Sem histórico, um número seria impreciso e enganoso |
| Celular | PWA, não app nativo | Cobre iOS e Android sem custo de lojas e de código nativo |
| Mocking Meeting | Coração do produto | É o diferencial; nenhum app de vendas faz isso a sério |
| Leads | Fora do MVP | Todo deal começa como oportunidade |
| Público | O vendedor primeiro | Feature que só serve ao gestor vai para o roadmap |

## Construção da V1 (agosto e setembro de 2026)

| Decisão | Escolha | Por quê |
| --- | --- | --- |
| Pasta do projeto | `~/Projetos/sales-buddy`, fora do OneDrive | A sincronização conflita com `node_modules` |
| Pessoa no deal | Uma entidade só para contato e persona | Menos telas e menos código |
| Documentos para a IA | Arquivo inteiro no contexto, sem busca semântica (RAG) | Os documentos cabem no contexto do modelo; RAG fica para quando não couberem |
| Geração da IA | Sob demanda, por botão | Custo só quando o vendedor pede |
| Tempo de resposta | Meta de 45 s (era 15 s) | Profundidade da resposta vale mais que velocidade |
| Tamanho padrão da resposta | 4.000 tokens | Com 2.000, o Roteiro era cortado no meio |
| Arquivos no armazenamento | Regras de acesso por organização | As regras abertas a qualquer usuário logado violavam o isolamento entre clientes |
| Contexto da IA | Ler todas as colunas (`select('*')`) | Campo novo chega à IA sem mexer nas rotas. Revisto em 02/12/2026: para pessoas, só uma lista fechada de campos do avatar |
| Modelo de cobrança da IA | Custo embutido, não chave própria do cliente (BYOK) | Com poucos usuários, o BYOK não se paga |
| Mocking Meeting | Estático no MVP; conversa na V2 | Valida o valor antes do custo maior |
| Personas internas | Para a V2 | Escopo e questão de LGPD em aberto |
| Estágios do deal | Avança e volta livremente | O vendedor sabe quando um deal regride |

### Decisões D1 a D10 (escopo final do MVP, setembro de 2026)

| # | Decisão | Escolha |
| --- | --- | --- |
| D1 | Linha do tempo | Uma tabela `events`, com reunião como um dos tipos, em vez de tabelas separadas |
| D2 | Reorganização das abas | O dado entrou primeiro; o app fechou a V1 com quatro abas: Contexto, Cadastros, Eventos e Inteligência |
| D3 | Geradores da aba Inteligência | Abordagem e Próximos Passos substitui Análise Qualitativa e Roteiro, que diziam coisas parecidas |
| D4 | Dry Run e Mocking ligados a uma reunião | Vínculo opcional: a análise pode ficar solta na oportunidade |
| D5 | O que a empresa vende | Um campo global em Configurações, usado por todas as análises |
| D6 | Campos do deal | Editáveis, para corrigir erros sem recriar a oportunidade |
| D7 | Feedback depois da reunião | Registrado no próprio evento da reunião |
| D8 | Persona nova durante o preparo | Cadastro rápido sem sair da tela, reaproveitando o formulário existente |
| D9 | Repetição nas respostas da IA | Ajuste de prompt para não repetir argumentos entre seções |
| D10 | Quantos eventos vão para a IA | Os 15 mais recentes; regra mais sofisticada fica para depois |

## V2 (novembro de 2026)

| Decisão | Escolha | Por quê |
| --- | --- | --- |
| Escopo da V2 | Blocos 0 (pré-requisitos), 1 (valor alto e custo baixo) e 2 (só com gatilho de uso) | Menor custo possível; uma única aposta cara, o Mocking interativo |
| Feedback de usuários | Seguir sem esperar feedback formal | Um só testador, pouco engajado; a prioridade vem do uso do próprio Juliano |
| Acesso às oportunidades | Cada vendedor vê só as suas; pode compartilhar uma oportunidade com outro vendedor, que ganha os mesmos direitos do dono | Privacidade entre vendedores, com colaboração quando faz sentido |
| Log de mudanças | Registra quem fez cada alteração | Necessário quando há mais de uma pessoa no mesmo deal |
| Mocking interativo | Limite inicial de 5 sessões por usuário por mês | Controlar custo; um plano PRO com mais sessões fica para avaliar |
| Escolha do modelo de IA | Por testes de regressão com casos fictícios, comparando custo e qualidade | Trocar de modelo sem adivinhar o efeito |
| Segundo idioma | Inglês primeiro, depois espanhol | Prioridade de mercado |
| LGPD | Seguir a LGPD como guia, usando as análises geradas por IA, sem consulta jurídica formal nesta fase | Decidir depois se o risco permite comercializar |
| Contato e avatar (19/11/2026) | Separar: o contato fica como em um CRM e nunca vai para a IA; a IA vê só um avatar com o papel e a posição no projeto | Simular o comportamento de uma pessoa identificada é o maior risco apontado pelas análises de LGPD |
| Criação de avatar | Tem que ser quase instantânea: a IA sugere, o vendedor confirma | Se der trabalho, o vendedor abandona |
| Histórico de perfil da persona | Retirado da V2 | Registraria ao longo do tempo como uma pessoa identificada é avaliada |
| Enriquecimento web | Só dados da empresa, nunca de pessoas | Coerência com a promessa dos Termos |
| Fechamento da V2 | 29/01/2027 (era 15/01) | Acomodar a adequação à LGPD sem cortar escopo |
| Testes de regressão dos prompts (26/11/2026) | Casos fictícios, sem acesso ao banco; verificação automática só de formato; a qualidade é julgada pelo Juliano | Nenhum dado real em teste; o especialista em vendas avalia melhor que uma nota dada por outra IA |
| Lugar dos prompts (26/11/2026) | Um arquivo por gerador em `lib/ai/prompts/` | App e testes usam exatamente o mesmo texto |
| Modelo de IA (27/11/2026) | Manter o Sonnet 4.6 | No teste de 26/11 teve o melhor custo-benefício: respondeu bem e custou menos por geração (Abordagem US$ 0,038; Dry Run 0,047; Mocking 0,061). O Opus 5.5 ficou perto em qualidade, mas custa cerca de 2,7 vezes mais; o Sonnet 5.5 ficou abaixo dos dois |
| Haiku 5.5 nos testes (27/11/2026) | Excluído das próximas rodadas | Não atingiu os critérios mínimos de qualidade, apesar de muito mais barato |
| Ressalva do teste de 26/11 | Refazer a comparação com os modelos 5.5 antes de aposentar o Sonnet 4.6 | Nos modelos 5.5, o raciocínio interno consumiu boa parte do limite de 8.000 tokens: 5 das 10 respostas do Sonnet 5.5 vieram cortadas. Com essa configuração ajustada, o resultado pode mudar |
| MFA (27/11/2026) | Opcional, ativado pelo vendedor em Configurações; para quem ativou, o banco exige o código | Segurança sem atrito na entrada enquanto o app busca os primeiros usuários. Obrigatoriedade por empresa fica para depois |
| Tempo máximo das rotas de IA (27/11/2026) | 300 segundos, o máximo do plano Hobby | O limite de 60 s cortava o Mocking em deals com muito contexto |
| Nomes e IA (02/12/2026) | Rótulo fixo por pessoa; nomes trocados por rótulos em todo texto enviado à IA e trocados de volta na tela | O vendedor continua lendo os nomes; a IA nunca os recebe. Limite aceito: apelidos e pessoas não cadastradas passam como foram escritos |
| Contato e avatar na mesma tabela (02/12/2026) | Uma linha por pessoa, com as duas partes | Mantém os vínculos existentes (eventos, documentos, histórico) sem migração de dados |
| Posição no projeto (02/12/2026) | Promotor, neutro e detrator viram "apoia o projeto", "neutro" e "resiste ao projeto", só na tela e para a IA | Descreve o deal, não a pessoa; o dado gravado continua valendo |
| Papéis prontos (03/12/2026) | Decisor financeiro, decisor técnico, usuário ou operação, compras e patrocinador executivo, cada um com prioridades típicas do cargo | Criar avatar com um clique, sem depender da IA |
| Formulário de pessoa (03/12/2026) | Um só formulário para criar, editar e cadastro rápido; nome opcional | Mesma regra em todo lugar e menos código para manter |
