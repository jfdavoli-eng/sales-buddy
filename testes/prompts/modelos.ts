/**
 * testes/prompts/modelos.ts
 *
 * Modelos comparados nos testes de regressão e seus preços de tabela, em US$
 * por milhão de tokens. Os preços servem só para estimar o custo de cada
 * chamada no relatório: confira e atualize quando a Anthropic mudar a tabela.
 *
 * Preços conferidos em 26/11/2026.
 *
 * Haiku 5.5 saiu da comparação em 27/11/2026: não atingiu os critérios mínimos
 * de qualidade no teste de 26/11 (ver docs/DECISOES.md).
 */

export type Modelo = {
  apelido: string
  id: string
  precoEntrada: number
  precoSaida: number
  nota: string
}

export const MODELOS: Modelo[] = [
  {
    apelido: 'sonnet-4-6',
    id: 'claude-sonnet-4-6',
    precoEntrada: 3,
    precoSaida: 15,
    nota: 'Modelo da V1.0. Preço não confirmado em fonte oficial.',
  },
  {
    apelido: 'sonnet-5-5',
    id: 'claude-sonnet-5-5',
    precoEntrada: 2,
    precoSaida: 10,
    nota: 'Candidato natural.',
  },
  {
    apelido: 'opus-5-5',
    id: 'claude-opus-5-5',
    precoEntrada: 4,
    precoSaida: 20,
    nota: 'Teto de qualidade.',
  },
]
