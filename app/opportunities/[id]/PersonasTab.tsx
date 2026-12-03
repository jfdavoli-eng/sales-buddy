'use client'

/**
 * app/opportunities/[id]/PersonasTab.tsx
 *
 * As pessoas do deal. Cada uma tem duas partes (LGPD, decisões de 19/11 e
 * 02/12/2026): o avatar, que a IA usa, e o contato, que fica só com o vendedor.
 * Criar e editar usam o mesmo formulário (FormularioPessoa).
 */

import { useCallback, useEffect, useMemo, useState } from 'react'
import { createClient } from '@/lib/supabase-client'
import { iniciais, nomeExibicao, posicaoDe, ROTULO_PAPEL } from '@/lib/pessoas'
import FormularioPessoa, { type Pessoa } from './FormularioPessoa'

export default function PersonasTab({ opportunityId }: { opportunityId: string }) {
  const supabase = useMemo(() => createClient(), [])

  const [pessoas, setPessoas] = useState<Pessoa[]>([])
  const [carregando, setCarregando] = useState(true)
  const [criando, setCriando] = useState(false)
  const [selecionada, setSelecionada] = useState<Pessoa | null>(null)
  const [aviso, setAviso] = useState('')

  const carregar = useCallback(async () => {
    const { data } = await supabase
      .from('personas')
      .select('*')
      .eq('opportunity_id', opportunityId)
      .order('created_at', { ascending: true })
    setPessoas((data as Pessoa[]) ?? [])
    setCarregando(false)
  }, [supabase, opportunityId])

  useEffect(() => {
    carregar()
  }, [carregar])

  function avisar(msg: string) {
    setAviso(msg)
    setTimeout(() => setAviso(''), 2000)
  }

  async function remover(p: Pessoa) {
    if (!confirm(`Remover ${nomeExibicao(p)} desta oportunidade?`)) return
    const { error } = await supabase.from('personas').delete().eq('id', p.id)
    if (!error) {
      setPessoas((lista) => lista.filter((x) => x.id !== p.id))
      setSelecionada(null)
      avisar('Pessoa removida')
    }
  }

  if (carregando) {
    return <p className="py-8 text-center text-sm text-gray-400">Carregando pessoas…</p>
  }

  return (
    <div>
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-gray-400">
        Pessoas desta oportunidade
      </p>

      {pessoas.length === 0 && !criando && (
        <div className="mb-2 rounded-xl border border-gray-200 bg-white p-8 text-center">
          <p className="mb-1 text-sm text-gray-400">Nenhuma pessoa cadastrada</p>
          <p className="text-xs text-gray-400">Adicione quem participa da decisão de compra</p>
        </div>
      )}

      <div className="mb-2 space-y-2">
        {pessoas.map((p) => {
          const pos = posicaoDe(p.influence_profile)
          const detalhe = [p.full_name ? p.job_title : null, p.decision_role ? ROTULO_PAPEL[p.decision_role] : null]
            .filter(Boolean)
            .join(' · ')
          return (
            <button
              key={p.id}
              onClick={() => setSelecionada(p)}
              className="flex w-full items-center gap-2.5 rounded-xl border border-gray-200 bg-white p-3 text-left transition-colors hover:border-gray-300"
            >
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold ${pos.selo}`}>
                {iniciais(p)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-gray-900">{nomeExibicao(p)}</p>
                <p className="truncate text-xs text-gray-500">{detalhe || 'Complete o avatar para melhorar as análises'}</p>
              </div>
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${pos.selo}`}>{pos.rotulo}</span>
              <svg className="h-4 w-4 shrink-0 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          )
        })}
      </div>

      {!criando ? (
        <button
          onClick={() => setCriando(true)}
          className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-gray-300 py-2.5 text-[13px] font-medium text-[#185FA5] transition-colors hover:bg-blue-50"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Adicionar pessoa
        </button>
      ) : (
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="mb-3 text-sm font-semibold text-gray-900">Nova pessoa</p>
          <FormularioPessoa
            opportunityId={opportunityId}
            onSalva={(p) => {
              setPessoas((lista) => [...lista, p])
              setCriando(false)
              avisar('Pessoa adicionada')
            }}
            onCancelar={() => setCriando(false)}
          />
        </div>
      )}

      {selecionada && (
        <div className="fixed inset-0 z-40 flex justify-end">
          <div className="absolute inset-0 bg-black/30" onClick={() => setSelecionada(null)} />
          <div className="relative h-full w-full max-w-md overflow-y-auto bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-3.5">
              <button
                onClick={() => setSelecionada(null)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 hover:bg-gray-50"
              >
                <svg className="h-4 w-4 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-semibold text-gray-900">{nomeExibicao(selecionada)}</p>
                <p className="text-[11px] text-gray-400">Para a IA: {selecionada.rotulo}</p>
              </div>
              <button onClick={() => remover(selecionada)} className="text-xs text-red-600 hover:underline">
                Remover
              </button>
            </div>
            <div className="p-4">
              <FormularioPessoa
                key={selecionada.id}
                opportunityId={opportunityId}
                inicial={selecionada}
                onSalva={(p) => {
                  setPessoas((lista) => lista.map((x) => (x.id === p.id ? p : x)))
                  setSelecionada(null)
                  avisar('Alterações salvas')
                }}
                onCancelar={() => setSelecionada(null)}
              />
            </div>
          </div>
        </div>
      )}

      {aviso && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-gray-900 px-4 py-2 text-[13px] text-white shadow-lg">
          {aviso}
        </div>
      )}
    </div>
  )
}
