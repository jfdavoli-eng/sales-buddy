# Testes de regressão dos prompts

Servem para responder, antes de publicar, a pergunta: "a IA continua respondendo bem?". Rode sempre que:

- um prompt mudar (arquivos em `lib/ai/prompts/`);
- o que a IA recebe mudar (função `montarContexto` em `lib/ai/server.ts`);
- sair um modelo novo, ou chegar aviso de aposentadoria do modelo em uso.

## Como rodar

Na raiz do projeto:

| Comando | O que faz | Custo |
| --- | --- | --- |
| `npm run testar-prompts -- --seco` | Só monta as mensagens, sem chamar a IA. Bom para conferir o que a IA vai receber | Zero |
| `npm run testar-prompts` | Todos os casos, nos três geradores, em todos os modelos | Menos de US$ 5 |
| `npm run testar-prompts -- --modelos=sonnet-5-5` | Só um modelo | Cerca de US$ 1 |
| `npm run testar-prompts -- --casos=clinicas-vida --geradores=abordagem` | Um caso e um gerador | Centavos |

Os filtros podem ser combinados. Os nomes dos modelos estão em `modelos.ts`; os dos casos, no campo `id` de cada arquivo em `casos/`.

## O que fica em cada pasta

| Pasta ou arquivo | Conteúdo |
| --- | --- |
| `casos/` | As oportunidades fictícias, uma por arquivo, no mesmo formato do banco |
| `materiais/` | Os PDFs fictícios usados no Dry Run e no Mocking |
| `modelos.ts` | Os modelos comparados e seus preços de tabela |
| `rodar.ts` | O executor |
| `resultados/AAAA-MM-DD_HHhMM/relatorio.md` | O relatório de cada rodada |
| `resultados/.../brutos/` | A resposta original de cada chamada, para comparações futuras |

## Como ler o relatório

1. **Resumo por modelo:** quantas chamadas deram certo, tempo e custo.
2. **Custo médio por geração:** o número que vai para a planilha econômica.
3. **Sua avaliação:** uma tabela para você dar nota de 1 a 5 a cada resposta. A qualidade é julgada por você, não por outra IA.
4. **Respostas:** as respostas de cada modelo, uma depois da outra, para cada caso e gerador.

O executor confere sozinho quatro coisas: se a resposta veio em JSON válido, se não foi cortada, se trouxe todos os campos que o prompt pede e se algum nome real de pessoa voltou na resposta (status "nome vazado"). No relatório, as respostas aparecem como o vendedor vê, com os rótulos trocados pelos nomes. Qualquer falha aparece na coluna Status.

## Regras

- Os casos são sempre fictícios. Nunca copie dados reais de clientes para cá.
- Ao mudar um caso de propósito (por exemplo, na troca de persona por avatar), registre no CHANGELOG, porque os resultados antigos deixam de ser comparáveis.
