/**
 * lib/ai/prompts/pessoas.ts
 *
 * Regras sobre as pessoas do cliente, comuns aos três prompts (adequação à
 * LGPD, decisão de 02/12/2026). Entra em cada SYSTEM logo antes do formato da
 * resposta.
 */

export const REGRAS_SOBRE_PESSOAS = `SOBRE AS PESSOAS DO CLIENTE:

Cada pessoa aparece no contexto com um rótulo (por exemplo, "Pessoa A") no lugar do nome. Use sempre o rótulo exatamente como está escrito: o app troca o rótulo pelo nome na tela do vendedor. Nunca invente nomes.

Baseie-se apenas no cargo, no papel na decisão, na posição em relação ao projeto, nas prioridades do cargo e no que foi registrado sobre o projeto. Não faça inferências sobre personalidade, saúde, crenças, religião, política, origem, vida pessoal ou vulnerabilidades de ninguém, mesmo que algo no contexto pareça sugerir. O que você simula é o papel no projeto, não a pessoa real.`
