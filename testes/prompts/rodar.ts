/**
 * testes/prompts/rodar.ts
 *
 * Testes de regressão dos prompts. Roda cada caso fictício nos três geradores
 * (Abordagem, Dry Run e Mocking) em cada modelo, mede tempo, tokens e custo,
 * confere o formato da resposta e escreve um relatório para leitura humana.
 *
 * Uso, na raiz do projeto:
 *   npm run testar-prompts
 *   npm run testar-prompts -- --modelos=sonnet-5-5,haiku-5-5
 *   npm run testar-prompts -- --casos=clinicas-vida --geradores=abordagem
 *   npm run testar-prompts -- --seco      monta as mensagens sem chamar a IA (custo zero)
 *
 * Nenhum dado real é usado: os casos ficam em testes/prompts/casos e os
 * materiais em testes/prompts/materiais. O banco não é acessado.
 */

import * as fs from 'node:fs'
import * as path from 'node:path'
import { montarContexto, chamarModelo, extrairJson, type BlocoConteudo } from '@/lib/ai/server'
import {
  SYSTEM_ABORDAGEM,
  SEM_REUNIAO_EM_FOCO,
  blocoReuniaoEmFoco,
  mensagemAbordagem,
} from '@/lib/ai/prompts/abordagem'
import { SYSTEM_DRY_RUN, mensagemDryRun } from '@/lib/ai/prompts/dry-run'
import { SYSTEM_MOCKING, mensagemMocking } from '@/lib/ai/prompts/mocking-meeting'
import { restaurarNomes } from '@/lib/ai/pseudonimo'
import { MODELOS, type Modelo } from './modelos'

/* -------------------------------------------------------------------------- */
/* Tipos                                                                       */
/* -------------------------------------------------------------------------- */

type Gerador = 'abordagem' | 'dry_run' | 'mocking'

const NOME_GERADOR: Record<Gerador, string> = {
  abordagem: 'Abordagem e Próximos Passos',
  dry_run: 'Dry Run',
  mocking: 'Mocking Meeting',
}

type Caso = {
  id: string
  titulo: string
  o_que_testa: string
  agora: string
  product_context: string | null
  oportunidade: Record<string, any>
  personas: Record<string, any>[]
  eventos: Record<string, any>[]
  geradores: {
    abordagem?: { evento_em_foco: string | null }
    dry_run?: { material: string; personaIds: string[]; objetivo: string }
    mocking?: { material: string | null; personaIds: string[]; objetivo: string; desafio: string }
  }
}

type Montagem = { system: string; blocos: BlocoConteudo[]; maxTokens: number }

type Resultado = {
  caso: Caso
  gerador: Gerador
  modelo: Modelo
  status: string
  ms: number
  entrada: number
  saida: number
  custo: number
  faltando: string[]
  json: any
  texto: string
}

/* -------------------------------------------------------------------------- */
/* Leitura dos casos e montagem das mensagens (igual às rotas do app)         */
/* -------------------------------------------------------------------------- */

const DIR = path.join(process.cwd(), 'testes', 'prompts')

function lerCasos(): Caso[] {
  return fs
    .readdirSync(path.join(DIR, 'casos'))
    .filter((f) => f.endsWith('.json'))
    .sort()
    .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, 'casos', f), 'utf8')) as Caso)
}

function pdf(nome: string): BlocoConteudo {
  const data = fs.readFileSync(path.join(DIR, 'materiais', nome)).toString('base64')
  return { type: 'document', source: { type: 'base64', media_type: 'application/pdf', data } }
}

function contexto(caso: Caso, personaIds?: string[]) {
  return montarContexto({
    oportunidade: caso.oportunidade,
    productContext: caso.product_context,
    personas: caso.personas,
    eventos: caso.eventos,
    personaIdsSelecionadas: personaIds,
    agora: new Date(caso.agora),
  })
}

function montar(caso: Caso, gerador: Gerador): Montagem {
  if (gerador === 'abordagem') {
    const cfg = caso.geradores.abordagem!
    const ctx = contexto(caso)
    let bloco = SEM_REUNIAO_EM_FOCO
    if (cfg.evento_em_foco) {
      const ev = caso.eventos.find((e) => e.id === cfg.evento_em_foco)
      if (!ev) throw new Error(`Evento ${cfg.evento_em_foco} não existe no caso ${caso.id}`)
      // Igual à rota: participantes pelo rótulo, textos sem nomes.
      const nomes = (ev.event_personas ?? [])
        .map((ep: any) => ctx.rotuloPorPersonaId.get(ep.persona_id))
        .filter(Boolean) as string[]
      bloco = blocoReuniaoEmFoco(
        {
          titulo: ctx.pseudonimizar(ev.title),
          occurredAt: ev.occurred_at,
          objetivo: ev.objective ? ctx.pseudonimizar(ev.objective) : null,
          participantes: nomes,
        },
        new Date(caso.agora)
      )
    }
    return {
      system: SYSTEM_ABORDAGEM,
      blocos: [{ type: 'text', text: mensagemAbordagem(ctx.texto, bloco) }],
      maxTokens: 8000,
    }
  }

  if (gerador === 'dry_run') {
    const cfg = caso.geradores.dry_run!
    const ctx = contexto(caso, cfg.personaIds)
    return {
      system: SYSTEM_DRY_RUN,
      blocos: [
        pdf(cfg.material),
        {
          type: 'text',
          text: mensagemDryRun({ nomeMaterial: cfg.material, contextoTexto: ctx.texto, objetivo: ctx.pseudonimizar(cfg.objetivo) }),
        },
      ],
      maxTokens: 8000,
    }
  }

  const cfg = caso.geradores.mocking!
  const ctx = contexto(caso, cfg.personaIds)
  const blocos: BlocoConteudo[] = []
  if (cfg.material) blocos.push(pdf(cfg.material))
  blocos.push({
    type: 'text',
    text: mensagemMocking({
      nomeDocumento: cfg.material,
      contextoTexto: ctx.texto,
      objetivo: ctx.pseudonimizar(cfg.objetivo),
      desafio: ctx.pseudonimizar(cfg.desafio),
    }),
  })
  return { system: SYSTEM_MOCKING, blocos, maxTokens: 8000 }
}

/**
 * Nomes cadastrados que aparecem na resposta da IA (LGPD). A IA só recebe
 * rótulos; se um nome voltar, algo vazou no caminho.
 */
function nomesVazados(caso: Caso, resposta: string): string[] {
  const nomes = new Set<string>()
  for (const p of caso.personas) {
    const nome = String(p.full_name ?? '').trim()
    if (!nome) continue
    nomes.add(nome)
    const primeiro = nome.split(/\s+/)[0]
    if (primeiro.length >= 3) nomes.add(primeiro)
  }
  return [...nomes].filter((n) =>
    new RegExp(`(?<![\\p{L}\\p{N}])${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'u').test(resposta)
  )
}

/** Campos de primeiro nível que o próprio prompt pede no JSON de resposta. */
function camposEsperados(system: string): string[] {
  return [...new Set([...system.matchAll(/^ {2}"([a-z_]+)":/gm)].map((m) => m[1]))]
}

/* -------------------------------------------------------------------------- */
/* Execução                                                                    */
/* -------------------------------------------------------------------------- */

function argumento(nome: string): string[] | null {
  const a = process.argv.find((x) => x.startsWith(`--${nome}=`))
  return a ? a.split('=')[1].split(',').map((s) => s.trim()).filter(Boolean) : null
}

async function executar(caso: Caso, gerador: Gerador, modelo: Modelo): Promise<Resultado> {
  const m = montar(caso, gerador)
  const base = { caso, gerador, modelo, entrada: 0, saida: 0, custo: 0, faltando: [] as string[], json: null, texto: '' }
  const inicio = Date.now()
  try {
    const r = await chamarModelo(m.system, m.blocos, m.maxTokens, modelo.id)
    const ms = Date.now() - inicio
    const entrada = r.usage.input_tokens
    const saida = r.usage.output_tokens
    const custo = (entrada * modelo.precoEntrada + saida * modelo.precoSaida) / 1_000_000

    let status = r.stopReason === 'max_tokens' ? 'cortada' : 'ok'
    let json: any = null
    try {
      json = extrairJson(r.texto)
    } catch {
      if (status === 'ok') status = 'JSON inválido'
    }
    const faltando = json ? camposEsperados(m.system).filter((k) => !(k in json)) : []
    if (status === 'ok' && faltando.length > 0) status = 'campos faltando'
    const vazados = nomesVazados(caso, r.texto)
    if (vazados.length > 0) status = `nome vazado: ${vazados.join(', ')}`

    return { ...base, status, ms, entrada, saida, custo, faltando, json, texto: r.texto }
  } catch (erro: any) {
    return { ...base, status: `erro: ${erro?.message ?? erro}`, ms: Date.now() - inicio }
  }
}

async function emParalelo<T, R>(itens: T[], limite: number, fn: (item: T, i: number) => Promise<R>) {
  const saida: R[] = new Array(itens.length)
  let proximo = 0
  const trabalhadores = Array.from({ length: Math.min(limite, itens.length) }, async () => {
    while (proximo < itens.length) {
      const i = proximo++
      saida[i] = await fn(itens[i], i)
    }
  })
  await Promise.all(trabalhadores)
  return saida
}

/* -------------------------------------------------------------------------- */
/* Relatório                                                                   */
/* -------------------------------------------------------------------------- */

const us = (v: number) => v.toFixed(3).replace('.', ',')
const seg = (ms: number) => String(Math.round(ms / 1000))
const rot = (k: string) => k.replace(/_/g, ' ')

/** Converte o JSON da resposta em tópicos legíveis. */
function emTopicos(v: unknown, nivel = 0): string {
  const ind = '  '.repeat(nivel)
  if (v === null || v === undefined || v === '') return `${ind}- _(vazio)_`
  if (Array.isArray(v)) {
    if (v.length === 0) return `${ind}- _(lista vazia)_`
    return v
      .map((item) => {
        if (item !== null && typeof item === 'object') {
          const linhas = emTopicos(item, nivel + 1).split('\n')
          const primeira = `${ind}- ${linhas[0].trimStart().replace(/^- /, '')}`
          return [primeira, ...linhas.slice(1)].join('\n')
        }
        return `${ind}- ${String(item)}`
      })
      .join('\n')
  }
  if (typeof v === 'object') {
    return Object.entries(v as Record<string, unknown>)
      .map(([k, val]) =>
        val !== null && typeof val === 'object'
          ? `${ind}- **${rot(k)}:**\n${emTopicos(val, nivel + 1)}`
          : `${ind}- **${rot(k)}:** ${val === '' || val == null ? '_(vazio)_' : String(val)}`
      )
      .join('\n')
  }
  return `${ind}- ${String(v)}`
}

function escreverRelatorio(pasta: string, resultados: Resultado[], modelos: Modelo[], casos: Caso[]) {
  const l: string[] = []
  const total = resultados.reduce((s, r) => s + r.custo, 0)
  const agora = new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })

  l.push(`# Testes de regressão dos prompts — ${agora}`, '')
  l.push(`${resultados.length} chamadas · ${casos.length} casos · ${modelos.length} modelos · custo total estimado US$ ${us(total)}`, '')
  l.push('Casos, pessoas e materiais são fictícios. Os custos são estimativas pelos preços de `testes/prompts/modelos.ts`.', '')

  l.push('## Resumo por modelo', '')
  l.push('| Modelo | Chamadas ok | Com problema | Tempo médio (s) | Tokens de saída (média) | Custo total (US$) | Custo médio por chamada (US$) |')
  l.push('| --- | --- | --- | --- | --- | --- | --- |')
  for (const m of modelos) {
    const rs = resultados.filter((r) => r.modelo.apelido === m.apelido)
    const ok = rs.filter((r) => r.status === 'ok')
    const media = (f: (r: Resultado) => number) => (rs.length ? rs.reduce((s, r) => s + f(r), 0) / rs.length : 0)
    l.push(`| ${m.apelido} | ${ok.length} | ${rs.length - ok.length} | ${seg(media((r) => r.ms))} | ${Math.round(media((r) => r.saida))} | ${us(rs.reduce((s, r) => s + r.custo, 0))} | ${us(media((r) => r.custo))} |`)
  }
  l.push('')

  l.push('## Custo médio por geração (US$)', '')
  l.push('Base para a planilha econômica: quanto custa, em média, cada uso de cada gerador.', '')
  l.push(`| Gerador | ${modelos.map((m) => m.apelido).join(' | ')} |`)
  l.push(`| --- | ${modelos.map(() => '---').join(' | ')} |`)
  for (const g of Object.keys(NOME_GERADOR) as Gerador[]) {
    const celulas = modelos.map((m) => {
      const rs = resultados.filter((r) => r.gerador === g && r.modelo.apelido === m.apelido && r.custo > 0)
      return rs.length ? us(rs.reduce((s, r) => s + r.custo, 0) / rs.length) : '—'
    })
    l.push(`| ${NOME_GERADOR[g]} | ${celulas.join(' | ')} |`)
  }
  l.push('')

  l.push('## Sua avaliação', '')
  l.push('Leia as respostas abaixo e dê uma nota de 1 (inútil) a 5 (usaria na reunião sem mudar nada). Anote o motivo quando a nota for baixa.', '')
  l.push(`| Caso · gerador | ${modelos.map((m) => m.apelido).join(' | ')} | Comentário |`)
  l.push(`| --- | ${modelos.map(() => '---').join(' | ')} | --- |`)
  const pares = [...new Set(resultados.map((r) => `${r.caso.id}|${r.gerador}`))]
  for (const par of pares) {
    const [casoId, g] = par.split('|')
    l.push(`| ${casoId} · ${NOME_GERADOR[g as Gerador]} | ${modelos.map(() => ' ').join(' | ')} |  |`)
  }
  l.push('')

  l.push('## Detalhe das chamadas', '')
  l.push('| Caso | Gerador | Modelo | Status | Tempo (s) | Tokens de entrada | Tokens de saída | Custo (US$) |')
  l.push('| --- | --- | --- | --- | --- | --- | --- | --- |')
  for (const r of resultados) {
    l.push(`| ${r.caso.id} | ${NOME_GERADOR[r.gerador]} | ${r.modelo.apelido} | ${r.status} | ${seg(r.ms)} | ${r.entrada} | ${r.saida} | ${us(r.custo)} |`)
  }
  l.push('')

  l.push('## Respostas', '')
  for (const par of pares) {
    const [casoId, g] = par.split('|')
    const caso = casos.find((c) => c.id === casoId)!
    l.push(`### ${caso.titulo} — ${NOME_GERADOR[g as Gerador]}`, '')
    l.push(`_O que este caso testa: ${caso.o_que_testa}._`, '')
    for (const r of resultados.filter((x) => x.caso.id === casoId && x.gerador === g)) {
      l.push(`#### ${r.modelo.apelido} · ${r.status} · ${seg(r.ms)} s · US$ ${us(r.custo)}`, '')
      if (r.faltando.length) l.push(`> Campos que o prompt pede e não vieram: ${r.faltando.join(', ')}`, '')
      // Como o vendedor vê: rótulos trocados de volta pelos nomes.
      if (r.json) l.push(emTopicos(restaurarNomes(r.json, r.caso.personas)), '')
      else if (r.texto) l.push('```', r.texto.slice(0, 4000), '```', '')
      else l.push('_Sem resposta._', '')
    }
  }

  fs.writeFileSync(path.join(pasta, 'relatorio.md'), l.join('\n'))
}

/* -------------------------------------------------------------------------- */
/* Principal                                                                   */
/* -------------------------------------------------------------------------- */

async function main() {
  const filtroModelos = argumento('modelos')
  const filtroCasos = argumento('casos')
  const filtroGeradores = argumento('geradores') as Gerador[] | null
  const seco = process.argv.includes('--seco')

  const modelos = MODELOS.filter((m) => !filtroModelos || filtroModelos.includes(m.apelido))
  const casos = lerCasos().filter((c) => !filtroCasos || filtroCasos.includes(c.id))
  const geradores = (Object.keys(NOME_GERADOR) as Gerador[]).filter((g) => !filtroGeradores || filtroGeradores.includes(g))

  const tarefas: { caso: Caso; gerador: Gerador; modelo: Modelo }[] = []
  for (const caso of casos)
    for (const gerador of geradores)
      if (caso.geradores[gerador])
        for (const modelo of modelos) tarefas.push({ caso, gerador, modelo })

  if (tarefas.length === 0) {
    console.log('Nada para rodar. Confira os filtros --modelos, --casos e --geradores.')
    return
  }

  const carimbo = new Date()
    .toLocaleString('sv-SE', { timeZone: 'America/Sao_Paulo' })
    .slice(0, 16)
    .replace(' ', '_')
    .replace(':', 'h')
  const pasta = path.join(DIR, 'resultados', seco ? `${carimbo}_seco` : carimbo)
  fs.mkdirSync(pasta, { recursive: true })

  if (seco) {
    for (const caso of casos)
      for (const gerador of geradores) {
        if (!caso.geradores[gerador]) continue
        const m = montar(caso, gerador)
        const textos = m.blocos.map((b) => (b.type === 'text' ? b.text : `[PDF anexado, ${b.source.data.length} caracteres em base64]`))
        const conteudo = [
          `# ${caso.titulo} — ${NOME_GERADOR[gerador]}`,
          '',
          `Campos esperados na resposta: ${camposEsperados(m.system).join(', ')}`,
          '',
          '## Mensagem enviada ao modelo',
          '',
          '```',
          ...textos,
          '```',
        ].join('\n')
        fs.writeFileSync(path.join(pasta, `${caso.id}__${gerador}.md`), conteudo)
      }
    console.log(`Teste a seco: mensagens montadas em ${path.relative(process.cwd(), pasta)} (nenhuma chamada à IA).`)
    return
  }

  console.log(`Rodando ${tarefas.length} chamadas (${casos.length} casos, ${geradores.length} geradores, ${modelos.length} modelos)...`)
  let feitas = 0
  const resultados = await emParalelo(tarefas, 3, async (t) => {
    const r = await executar(t.caso, t.gerador, t.modelo)
    feitas++
    console.log(`[${feitas}/${tarefas.length}] ${t.caso.id} · ${t.gerador} · ${t.modelo.apelido} → ${r.status} (${seg(r.ms)} s, US$ ${us(r.custo)})`)
    return r
  })

  const brutos = path.join(pasta, 'brutos')
  fs.mkdirSync(brutos, { recursive: true })
  for (const r of resultados) {
    fs.writeFileSync(
      path.join(brutos, `${r.caso.id}__${r.gerador}__${r.modelo.apelido}.json`),
      JSON.stringify(
        { modelo: r.modelo.id, status: r.status, ms: r.ms, tokens_entrada: r.entrada, tokens_saida: r.saida, custo_usd: r.custo, resposta: r.json ?? r.texto },
        null,
        2
      )
    )
  }

  escreverRelatorio(pasta, resultados, modelos, casos)
  const total = resultados.reduce((s, r) => s + r.custo, 0)
  console.log(`\nPronto. Custo estimado: US$ ${us(total)}.`)
  console.log(`Relatório: ${path.relative(process.cwd(), path.join(pasta, 'relatorio.md'))}`)
}

main().catch((erro) => {
  console.error(erro)
  process.exit(1)
})
