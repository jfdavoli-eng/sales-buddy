'use client'

/**
 * app/opportunities/[id]/FormularioPessoa.tsx
 *
 * Cadastro e edição de uma pessoa do deal, em duas partes (decisões de 19/11 e
 * 02/12/2026):
 *   - Avatar: o que a IA vê. Cargo, papel na decisão, posição no projeto,
 *     prioridades do cargo, objeções já levantadas e notas.
 *   - Contato (opcional): nome, e-mail e LinkedIn. Nunca vão para a IA.
 *
 * Criar tem que ser quase instantâneo, senão o vendedor abandona:
 *   1. colar o perfil ou escrever uma frase e pedir a sugestão da IA, ou
 *   2. escolher um papel pronto, que já traz as prioridades típicas do cargo.
 * O vendedor só confere e salva. O texto colado não é gravado.
 *
 * Usado no cadastro completo (aba Cadastros), na edição (painel lateral) e no
 * cadastro rápido (Eventos, Mocking e Dry Run), com `compacto`.
 */

import { useMemo, useState } from 'react'
import { createClient } from '@/lib/supabase-client'
import { PAPEIS_PRONTOS, POSICOES, ROTULO_PAPEL } from '@/lib/pessoas'

export type Pessoa = {
  id: string
  opportunity_id: string
  rotulo: string
  full_name: string | null
  job_title: string | null
  email: string | null
  linkedin_url: string | null
  influence_profile: string
  decision_role: string | null
  role_priorities: string | null
  raised_objections: string | null
  personal_experience: string | null
  created_at: string
}

const campo =
  'w-full rounded-lg border border-gray-200 px-3 text-sm outline-none focus:border-[#185FA5] focus:ring-4 focus:ring-blue-50'
const rotuloCampo = 'mb-1.5 block text-xs font-medium text-gray-600'

export default function FormularioPessoa({
  opportunityId,
  inicial,
  compacto = false,
  textoSalvar,
  onSalva,
  onCancelar,
}: {
  opportunityId: string
  /** Com uma pessoa, o formulário edita; sem, cria. */
  inicial?: Pessoa
  compacto?: boolean
  textoSalvar?: string
  onSalva: (pessoa: Pessoa) => void
  onCancelar: () => void
}) {
  const supabase = useMemo(() => createClient(), [])
  const editando = Boolean(inicial)

  const [descricao, setDescricao] = useState('')
  const [sugerindo, setSugerindo] = useState(false)

  const [cargo, setCargo] = useState(inicial?.job_title ?? '')
  const [papel, setPapel] = useState(inicial?.decision_role ?? '')
  const [posicao, setPosicao] = useState(inicial?.influence_profile ?? 'neutro')
  const [prioridades, setPrioridades] = useState(inicial?.role_priorities ?? '')
  const [objecoes, setObjecoes] = useState(inicial?.raised_objections ?? '')
  const [notas, setNotas] = useState(inicial?.personal_experience ?? '')

  const [nome, setNome] = useState(inicial?.full_name ?? '')
  const [email, setEmail] = useState(inicial?.email ?? '')
  const [linkedin, setLinkedin] = useState(inicial?.linkedin_url ?? '')
  const [maisContato, setMaisContato] = useState(Boolean(inicial?.email || inicial?.linkedin_url))

  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')

  /* ---------------------------------------------------------------------- */
  /* Atalhos de criação                                                     */
  /* ---------------------------------------------------------------------- */

  async function sugerir() {
    if (descricao.trim().length < 3) {
      setErro('Escreva uma frase ou cole o perfil da pessoa.')
      return
    }
    setSugerindo(true)
    setErro('')
    try {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        setErro('Sessão expirada. Entre de novo para continuar.')
        return
      }
      const resposta = await fetch('/api/sugerir-avatar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` },
        body: JSON.stringify({ texto: descricao }),
      })
      const dados = await resposta.json()
      if (!resposta.ok) {
        setErro(dados.error ?? 'Não foi possível sugerir o avatar.')
        return
      }
      const s = dados.sugestao
      if (s.cargo) setCargo(s.cargo)
      if (s.papel_decisao) setPapel(s.papel_decisao)
      if (s.posicao) setPosicao(s.posicao)
      if (s.prioridades) setPrioridades(s.prioridades)
      if (s.objecoes) setObjecoes(s.objecoes)
      // O texto colado não fica guardado nem na tela.
      setDescricao('')
    } catch {
      setErro('Não foi possível falar com o servidor. Tente de novo.')
    } finally {
      setSugerindo(false)
    }
  }

  function usarPapelPronto(p: (typeof PAPEIS_PRONTOS)[number]) {
    setPapel(p.papel)
    // Só troca as prioridades se estiverem vazias ou vierem de outro papel pronto.
    const ehPadrao = !prioridades.trim() || PAPEIS_PRONTOS.some((x) => x.prioridades === prioridades)
    if (ehPadrao) setPrioridades(p.prioridades)
  }

  /* ---------------------------------------------------------------------- */
  /* Gravação                                                               */
  /* ---------------------------------------------------------------------- */

  async function salvar() {
    if (!cargo.trim() && !papel && !nome.trim()) {
      setErro('Informe ao menos o cargo, o papel na decisão ou o nome.')
      return
    }
    setSalvando(true)
    setErro('')

    const valores = {
      job_title: cargo.trim() || null,
      decision_role: papel || null,
      influence_profile: posicao,
      role_priorities: prioridades.trim() || null,
      raised_objections: objecoes.trim() || null,
      personal_experience: notas.trim() || null,
      full_name: nome.trim() || null,
      email: email.trim() || null,
      linkedin_url: linkedin.trim() || null,
    }

    // .select().single(): sem isso, um bloqueio silencioso do RLS passaria
    // como sucesso.
    const consulta = editando
      ? supabase.from('personas').update({ ...valores, updated_at: new Date().toISOString() }).eq('id', inicial!.id)
      : supabase.from('personas').insert({ ...valores, opportunity_id: opportunityId })
    const { data, error } = await consulta.select().single()

    setSalvando(false)
    if (error || !data) {
      setErro('Não foi possível salvar: ' + (error?.message ?? 'sem retorno do banco'))
      return
    }
    onSalva(data as Pessoa)
  }

  /* ---------------------------------------------------------------------- */
  /* Tela                                                                   */
  /* ---------------------------------------------------------------------- */

  const linhas = compacto ? 2 : 3

  return (
    <div className={compacto ? 'w-full rounded-lg border border-gray-200 bg-gray-50 p-3' : ''}>
      {!editando && (
        <div className="mb-4 rounded-xl border border-blue-100 bg-blue-50/50 p-3">
          <label className={rotuloCampo}>Descreva a pessoa ou cole o perfil</label>
          <textarea
            autoFocus
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            rows={2}
            placeholder='Ex.: "CFO, segurou o orçamento na última reunião" ou o texto do perfil profissional'
            className={`${campo} resize-none bg-white py-2 leading-relaxed`}
          />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={sugerir}
              disabled={sugerindo}
              className="h-8 rounded-lg bg-[#185FA5] px-3 text-xs font-medium text-white hover:opacity-90 disabled:opacity-60"
            >
              {sugerindo ? 'Sugerindo…' : 'Sugerir com IA'}
            </button>
            <span className="text-[11px] text-gray-500">O texto colado não é gravado.</span>
          </div>

          <p className="mb-1.5 mt-3 text-xs font-medium text-gray-600">Ou escolha um papel pronto:</p>
          <div className="flex flex-wrap gap-1.5">
            {PAPEIS_PRONTOS.map((p) => (
              <button
                key={p.papel}
                type="button"
                onClick={() => usarPapelPronto(p)}
                className={`rounded-full border px-3 py-1 text-xs ${
                  papel === p.papel
                    ? 'border-[#185FA5] bg-white font-medium text-[#185FA5]'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                }`}
              >
                {p.rotulo}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Avatar — o que a IA vê */}
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-gray-400">
        Avatar · o que a IA usa
      </p>

      <div className="mb-3 grid gap-3 sm:grid-cols-2">
        <div>
          <label className={rotuloCampo}>Cargo</label>
          <input value={cargo} onChange={(e) => setCargo(e.target.value)} placeholder="CFO, Diretor de TI…" className={`${campo} h-9`} />
        </div>
        <div>
          <label className={rotuloCampo}>Papel na decisão</label>
          <select value={papel} onChange={(e) => setPapel(e.target.value)} className={`${campo} h-9 bg-white`}>
            <option value="">Não definido</option>
            {Object.entries(ROTULO_PAPEL).map(([chave, r]) => (
              <option key={chave} value={chave}>{r}</option>
            ))}
          </select>
        </div>
      </div>

      <label className={rotuloCampo}>Posição em relação a este projeto</label>
      <div className="mb-3 flex gap-1.5">
        {POSICOES.map((p) => (
          <button
            key={p.chave}
            type="button"
            onClick={() => setPosicao(p.chave)}
            className={`flex-1 rounded-lg border py-1.5 text-xs font-medium ${
              posicao === p.chave ? p.ativo : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300'
            }`}
          >
            {p.rotulo}
          </button>
        ))}
      </div>

      <label className={rotuloCampo}>Prioridades do cargo</label>
      <textarea value={prioridades} onChange={(e) => setPrioridades(e.target.value)} rows={2} placeholder="Payback; risco de implantação…" className={`${campo} mb-3 resize-none py-2 leading-relaxed`} />

      <label className={rotuloCampo}>Objeções já levantadas sobre o projeto</label>
      <textarea value={objecoes} onChange={(e) => setObjecoes(e.target.value)} rows={2} placeholder="O que esta pessoa já questionou na proposta ou no projeto" className={`${campo} mb-3 resize-none py-2 leading-relaxed`} />

      <label className={rotuloCampo}>Suas notas</label>
      <textarea
        value={notas}
        onChange={(e) => setNotas(e.target.value)}
        rows={linhas}
        placeholder="Sobre o projeto e a relação comercial: o que pediu, como decide, o que já aconteceu."
        className={`${campo} resize-none py-2 leading-relaxed`}
      />
      <p className="mb-4 mt-1 text-[11px] text-gray-400">
        Não registre vida pessoal, saúde, religião, política ou família. Esses dados não ajudam a vender e não podem ser tratados.
      </p>

      {/* Contato — nunca vai para a IA */}
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-gray-400">
        Contato · opcional, nunca vai para a IA
      </p>
      <label className={rotuloCampo}>Nome</label>
      <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Para você reconhecer a pessoa" className={`${campo} mb-2 h-9`} />

      {maisContato ? (
        <div className="mb-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={rotuloCampo}>E-mail profissional</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nome@empresa.com" className={`${campo} h-9`} />
          </div>
          <div>
            <label className={rotuloCampo}>LinkedIn</label>
            <input value={linkedin} onChange={(e) => setLinkedin(e.target.value)} placeholder="linkedin.com/in/…" className={`${campo} h-9`} />
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => setMaisContato(true)} className="mb-3 text-xs text-[#185FA5] hover:underline">
          + E-mail e LinkedIn
        </button>
      )}

      {erro && <p className="mb-2 text-xs text-red-600">{erro}</p>}

      <div className="flex gap-2">
        <button type="button" onClick={onCancelar} className="h-9 flex-1 rounded-lg border border-gray-200 bg-white text-sm text-gray-600 hover:bg-gray-50">
          Cancelar
        </button>
        <button
          type="button"
          onClick={salvar}
          disabled={salvando}
          className="h-9 flex-[2] rounded-lg bg-[#1B3A6B] text-sm font-medium text-white hover:bg-[#152d54] disabled:opacity-60"
        >
          {salvando ? 'Salvando…' : textoSalvar ?? (editando ? 'Salvar alterações' : 'Adicionar pessoa')}
        </button>
      </div>
    </div>
  )
}
