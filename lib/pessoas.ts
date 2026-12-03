/**
 * lib/pessoas.ts
 *
 * Peças de tela sobre as pessoas do deal (contato e avatar), usadas no
 * cadastro completo, no cadastro rápido e nos seletores de pessoas.
 */

import { ROTULO_PAPEL, ROTULO_POSICAO } from '@/lib/ai/pseudonimo'

export { ROTULO_PAPEL, ROTULO_POSICAO }

/**
 * Como a pessoa aparece na tela: o nome do contato, se houver; senão o rótulo
 * do avatar com o cargo ("Pessoa B · Diretora Financeira").
 */
export function nomeExibicao(p: { full_name?: string | null; rotulo?: string | null; job_title?: string | null }): string {
  const nome = (p.full_name ?? '').trim()
  if (nome) return nome
  const rotulo = (p.rotulo ?? '').trim() || 'Pessoa'
  const cargo = (p.job_title ?? '').trim()
  return cargo ? `${rotulo} · ${cargo}` : rotulo
}

/** Iniciais para o círculo da lista; sem nome, a letra do rótulo. */
export function iniciais(p: { full_name?: string | null; rotulo?: string | null }): string {
  const nome = (p.full_name ?? '').trim()
  if (nome) return nome.split(/\s+/).map((n) => n[0]).slice(0, 2).join('').toUpperCase()
  return ((p.rotulo ?? '').trim().split(' ').pop() ?? '?').slice(0, 2).toUpperCase()
}

/** Posição em relação ao projeto. O valor gravado continua promotor/neutro/detrator. */
export const POSICOES = [
  { chave: 'promotor', rotulo: ROTULO_POSICAO.promotor, ativo: 'bg-[#EAF3DE] text-[#27500A] border-[#C0DD97]', selo: 'bg-[#EAF3DE] text-[#27500A]' },
  { chave: 'neutro', rotulo: ROTULO_POSICAO.neutro, ativo: 'bg-[#F1EFE8] text-[#444441] border-[#B4B2A9]', selo: 'bg-[#F1EFE8] text-[#444441]' },
  { chave: 'detrator', rotulo: ROTULO_POSICAO.detrator, ativo: 'bg-[#FCEBEB] text-[#791F1F] border-[#F7C1C1]', selo: 'bg-[#FCEBEB] text-[#791F1F]' },
]

export function posicaoDe(chave: string | null | undefined) {
  return POSICOES.find((p) => p.chave === chave) ?? POSICOES[1]
}

/**
 * Papéis prontos: um clique preenche o papel na decisão e as prioridades
 * típicas do cargo. O vendedor ajusta se quiser.
 */
export const PAPEIS_PRONTOS = [
  {
    papel: 'decisor_financeiro',
    rotulo: 'Decisor financeiro',
    prioridades: 'Retorno do investimento e payback; previsibilidade de custo; risco financeiro do projeto',
  },
  {
    papel: 'decisor_tecnico',
    rotulo: 'Decisor técnico',
    prioridades: 'Integração com os sistemas atuais; segurança; esforço da equipe interna; risco de implantação',
  },
  {
    papel: 'usuario_operacao',
    rotulo: 'Usuário ou operação',
    prioridades: 'Facilidade de uso; impacto na rotina da equipe; continuidade da operação durante a mudança',
  },
  {
    papel: 'compras',
    rotulo: 'Compras',
    prioridades: 'Preço e condições comerciais; comparação com concorrentes; contrato, prazos e garantias',
  },
  {
    papel: 'patrocinador',
    rotulo: 'Patrocinador executivo',
    prioridades: 'Resultado estratégico; prazo para ver valor; exposição interna se o projeto falhar',
  },
]
