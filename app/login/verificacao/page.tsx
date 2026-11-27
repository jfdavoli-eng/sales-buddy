'use client'

/**
 * app/login/verificacao/page.tsx
 *
 * Segunda etapa do login, só para quem ativou a verificação em duas etapas.
 * O vendedor digita os 6 números do aplicativo autenticador; ao completar o
 * sexto número, o código é enviado sozinho.
 */

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'

export default function VerificacaoPage() {
  const router = useRouter()
  const supabase = useMemo(() => createClient(), [])

  const [fatorId, setFatorId] = useState<string | null>(null)
  const [codigo, setCodigo] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [verificando, setVerificando] = useState(false)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregar() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.replace('/login')
        return
      }
      const { data } = await supabase.auth.mfa.listFactors()
      const fator = data?.totp?.[0]
      if (!fator) {
        // Quem não ativou o MFA não precisa desta tela.
        router.replace('/dashboard')
        return
      }
      setFatorId(fator.id)
      setCarregando(false)
    }
    carregar()
  }, [supabase, router])

  async function verificar(valor: string) {
    if (!fatorId || valor.length !== 6) {
      setErro('Digite os 6 números que aparecem no aplicativo.')
      return
    }
    setVerificando(true)
    setErro('')

    const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId: fatorId, code: valor })

    if (error) {
      setErro('Código inválido ou expirado. Confira o aplicativo e tente de novo.')
      setCodigo('')
      setVerificando(false)
      return
    }

    router.replace('/dashboard')
    router.refresh()
  }

  function aoDigitar(texto: string) {
    const numeros = texto.replace(/\D/g, '').slice(0, 6)
    setCodigo(numeros)
    setErro('')
    if (numeros.length === 6) verificar(numeros)
  }

  async function sair() {
    await supabase.auth.signOut()
    router.replace('/login')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl border border-gray-200 p-8">
        <h1 className="text-lg font-semibold text-[#1B3A6B]">Verificação em duas etapas</h1>
        <p className="mt-1 mb-6 text-sm text-gray-500">
          Abra o aplicativo autenticador no celular e digite o código de 6 números do Sales Buddy.
        </p>

        {carregando ? (
          <p className="text-sm text-gray-400">Carregando…</p>
        ) : (
          <>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              autoFocus
              value={codigo}
              onChange={(e) => aoDigitar(e.target.value)}
              disabled={verificando}
              placeholder="000000"
              className="w-full rounded-lg border border-gray-300 px-3 py-3 text-center text-2xl tracking-[0.5em] focus:border-blue-500 focus:outline-none disabled:opacity-50"
            />

            {erro && (
              <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                {erro}
              </div>
            )}

            <button
              type="button"
              onClick={() => verificar(codigo)}
              disabled={verificando || codigo.length !== 6}
              className="mt-6 w-full rounded-lg bg-[#1B3A6B] py-2.5 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
            >
              {verificando ? 'Verificando…' : 'Entrar'}
            </button>

            <button
              type="button"
              onClick={sair}
              className="mt-3 w-full text-sm text-gray-500 hover:text-gray-700"
            >
              Sair e entrar com outra conta
            </button>

            <p className="mt-6 text-xs text-gray-400">
              Perdeu o celular? Fale com o administrador do Sales Buddy para desativar a verificação da sua conta.
            </p>
          </>
        )}
      </div>
    </div>
  )
}
