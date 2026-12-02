/**
 * lib/ai/pseudonimo.ts
 *
 * Troca de nomes por rótulos (adequação à LGPD, decisões de 19/11 e 02/12/2026).
 *
 * A IA nunca recebe o nome das pessoas do cliente: antes do envio, cada nome
 * cadastrado vira o rótulo fixo da pessoa ("Pessoa A"). Na volta, a tela troca
 * o rótulo de novo pelo nome, para o vendedor ler "Helena" e não "Pessoa A".
 *
 * Limite conhecido: só são trocados o nome completo e o primeiro nome de quem
 * está cadastrado. Apelidos, erros de digitação e pessoas não cadastradas
 * passam como foram escritos.
 *
 * Este arquivo não tem nada de servidor: é usado pelas rotas de IA, pela tela
 * (histórico das análises) e pelos testes de regressão.
 */

type PessoaComNome = { full_name?: string | null; rotulo?: string | null }

export const ROTULO_PAPEL: Record<string, string> = {
  decisor_financeiro: 'Decisor financeiro',
  decisor_tecnico: 'Decisor técnico',
  usuario_operacao: 'Usuário ou operação',
  compras: 'Compras',
  patrocinador: 'Patrocinador executivo',
  outro: 'Outro',
}

/** influence_profile guarda promotor/neutro/detrator; a tela e a IA veem a posição no projeto. */
export const ROTULO_POSICAO: Record<string, string> = {
  promotor: 'Apoia o projeto',
  neutro: 'Neutro',
  detrator: 'Resiste ao projeto',
}

function letra(n: number): string {
  return n <= 26 ? String.fromCharCode(64 + n) : String(n)
}

/** O rótulo gravado no banco; sem ele (dados antigos ou testes), um rótulo pela posição na lista. */
export function rotuloDe(pessoa: PessoaComNome, indice: number): string {
  return (pessoa.rotulo ?? '').trim() || `Pessoa ${letra(indice + 1)}`
}

function primeiroNome(nome: string): string {
  return nome.trim().split(/\s+/)[0] ?? ''
}

const escapar = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * Expressão que acha a palavra inteira, inclusive com acentos.
 * Para primeiro nome, ignora nomes de lugar como "São Paulo" e "Santa Maria".
 */
function palavra(texto: string, ignorarCaixa: boolean, primeiroNome = false): RegExp {
  const lugar = primeiroNome ? '(?<!(?:São|Sao|Santo|Santa|Porto|Rio)\\s)' : ''
  return new RegExp(`${lugar}(?<![\\p{L}\\p{N}])${escapar(texto)}(?![\\p{L}\\p{N}])`, ignorarCaixa ? 'giu' : 'gu')
}

type Troca = { re: RegExp; para: string; tamanho: number }

/**
 * Monta a lista de trocas nome → rótulo a partir de TODAS as pessoas da
 * oportunidade (não só as selecionadas para a reunião).
 *
 * - Nome completo: troca sem diferenciar maiúsculas.
 * - Primeiro nome: só se tiver 3 letras ou mais, se nenhuma outra pessoa do
 *   deal tiver o mesmo primeiro nome, e só com inicial maiúscula (evita trocar
 *   palavras comuns, como "clara" em "proposta clara").
 */
export function trocasDeNomes(pessoas: PessoaComNome[]): Troca[] {
  const contagem = new Map<string, number>()
  for (const p of pessoas) {
    const pn = primeiroNome(p.full_name ?? '').toLowerCase()
    if (pn) contagem.set(pn, (contagem.get(pn) ?? 0) + 1)
  }

  const trocas: Troca[] = []
  pessoas.forEach((p, i) => {
    const nome = (p.full_name ?? '').trim()
    if (!nome) return
    const rotulo = rotuloDe(p, i)
    trocas.push({ re: palavra(nome, true), para: rotulo, tamanho: nome.length })
    const pn = primeiroNome(nome)
    if (pn.length >= 3 && pn !== nome && contagem.get(pn.toLowerCase()) === 1) {
      trocas.push({ re: palavra(pn, false, true), para: rotulo, tamanho: pn.length })
    }
  })
  // Nomes mais longos primeiro: "Helena Martins" antes de "Helena".
  return trocas.sort((a, b) => b.tamanho - a.tamanho)
}

export function pseudonimizar(texto: string, trocas: Troca[]): string {
  let t = texto
  for (const { re, para } of trocas) t = t.replace(re, para)
  return t
}

/**
 * Troca os rótulos de volta pelos nomes em qualquer resposta da IA (objeto,
 * lista ou texto). Pessoas sem nome cadastrado continuam com o rótulo.
 */
export function restaurarNomes<T>(valor: T, pessoas: PessoaComNome[]): T {
  const pares = pessoas
    .map((p, i) => ({ rotulo: rotuloDe(p, i), nome: (p.full_name ?? '').trim() }))
    .filter((x) => x.nome)
    .sort((a, b) => b.rotulo.length - a.rotulo.length)
    .map((x) => ({ re: palavra(x.rotulo, false), nome: x.nome }))
  if (pares.length === 0) return valor

  const trocar = (v: unknown): unknown => {
    if (typeof v === 'string') {
      let t = v
      for (const { re, nome } of pares) t = t.replace(re, nome)
      return t
    }
    if (Array.isArray(v)) return v.map(trocar)
    if (v && typeof v === 'object') {
      return Object.fromEntries(Object.entries(v as Record<string, unknown>).map(([k, x]) => [k, trocar(x)]))
    }
    return v
  }
  return trocar(valor) as T
}
