'use client'

/**
 * app/opportunities/[id]/NovaPersonaRapida.tsx
 *
 * D8 — cadastro de pessoa sem sair da tela (Eventos, Mocking e Dry Run).
 *
 * Desde 03/12/2026 usa o mesmo formulário do cadastro completo, em versão
 * compacta: o vendedor descreve a pessoa numa frase e a IA sugere o avatar,
 * ou ele escolhe um papel pronto. O nome é opcional.
 *
 * O componente não conhece a tela que o usa: devolve a linha criada em
 * `onCriada`, e cada tela decide o que fazer (em geral, já deixar marcada).
 */

import { useState } from 'react'
import FormularioPessoa from './FormularioPessoa'

export default function NovaPersonaRapida({
  opportunityId,
  onCriada,
  tamanho = 'sm',
}: {
  opportunityId: string
  /** Recebe a linha completa da tabela personas, recém-criada. */
  onCriada: (persona: { id: string; [coluna: string]: unknown }) => void
  /** 'xs' acompanha os chips menores da aba Eventos. */
  tamanho?: 'xs' | 'sm'
}) {
  const [aberto, setAberto] = useState(false)
  const texto = tamanho === 'xs' ? 'text-xs' : 'text-sm'

  if (!aberto) {
    return (
      <button
        type="button"
        onClick={() => setAberto(true)}
        className={`rounded-full border border-dashed border-gray-300 px-3 py-1 ${texto} text-[#185FA5] hover:bg-blue-50`}
      >
        + Nova pessoa
      </button>
    )
  }

  return (
    <div className="mt-2 w-full">
      <FormularioPessoa
        opportunityId={opportunityId}
        compacto
        textoSalvar="Adicionar e marcar"
        onSalva={(p) => {
          onCriada(p)
          setAberto(false)
        }}
        onCancelar={() => setAberto(false)}
      />
    </div>
  )
}
