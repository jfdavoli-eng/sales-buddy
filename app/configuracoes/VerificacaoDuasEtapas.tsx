'use client'

/**
 * app/configuracoes/VerificacaoDuasEtapas.tsx
 *
 * Seção de Configurações para ativar ou desativar a verificação em duas etapas
 * (MFA opcional, decisão de 27/11/2026).
 *
 * Ativação em três passos para o vendedor: ler o QR code com o aplicativo,
 * digitar os 6 números, pronto. Se ele desistir no meio, o fator pendente é
 * apagado, e uma nova tentativa começa limpa.
 */

import { useCallback, useEffect, useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import { qrParaImagem } from '@/lib/mfa'

type Estado = 'carregando' | 'desativada' | 'ativando' | 'ativada'

export default function VerificacaoDuasEtapas({ supabase }: { supabase: SupabaseClient }) {
  const [estado, setEstado] = useState<Estado>('carregando')
  const [fatorId, setFatorId] = useState<string | null>(null)
  const [qr, setQr] = useState('')
  const [segredo, setSegredo] = useState('')
  const [codigo, setCodigo] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const [confirmarDesativar, setConfirmarDesativar] = useState(false)
  const [erro, setErro] = useState('')
  const [aviso, setAviso] = useState('')

  const carregar = useCallback(async () => {
    const { data, error } = await supabase.auth.mfa.listFactors()
    if (error) {
      setErro('Não foi possível ler a situação da verificação em duas etapas.')
      setEstado('desativada')
      return
    }
    const ativo = data?.totp?.[0]
    setFatorId(ativo?.id ?? null)
    setEstado(ativo ? 'ativada' : 'desativada')
  }, [supabase])

  useEffect(() => {
    carregar()
  }, [carregar])

  async function ativar() {
    setOcupado(true)
    setErro('')
    setAviso('')

    // Uma tentativa anterior abandonada deixa um fator pendente; sem apagá-lo,
    // o Supabase recusa um novo cadastro com o mesmo nome.
    const { data: lista } = await supabase.auth.mfa.listFactors()
    for (const f of lista?.all ?? []) {
      if (f.status === 'unverified') await supabase.auth.mfa.unenroll({ factorId: f.id })
    }

    const { data, error } = await supabase.auth.mfa.enroll({
      factorType: 'totp',
      friendlyName: 'Aplicativo autenticador',
    })
    setOcupado(false)

    if (error || !data) {
      setErro(`Não foi possível iniciar a ativação. ${error?.message ?? ''}`)
      return
    }

    setFatorId(data.id)
    setQr(qrParaImagem(data.totp.qr_code))
    setSegredo(data.totp.secret)
    setCodigo('')
    setEstado('ativando')
  }

  async function confirmar() {
    if (!fatorId || codigo.length !== 6) {
      setErro('Digite os 6 números que aparecem no aplicativo.')
      return
    }
    setOcupado(true)
    setErro('')

    const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId: fatorId, code: codigo })
    setOcupado(false)

    if (error) {
      setErro('Código inválido ou expirado. Espere o próximo código no aplicativo e tente de novo.')
      setCodigo('')
      return
    }

    setQr('')
    setSegredo('')
    setEstado('ativada')
    setAviso('Verificação ativada. Da próxima vez que entrar, o Sales Buddy vai pedir o código do aplicativo.')
  }

  async function cancelar() {
    if (fatorId) await supabase.auth.mfa.unenroll({ factorId: fatorId })
    setFatorId(null)
    setQr('')
    setSegredo('')
    setCodigo('')
    setErro('')
    setEstado('desativada')
  }

  async function desativar() {
    if (!fatorId) return
    setOcupado(true)
    setErro('')

    const { error } = await supabase.auth.mfa.unenroll({ factorId: fatorId })
    setOcupado(false)
    setConfirmarDesativar(false)

    if (error) {
      setErro(`Não foi possível desativar. Saia e entre de novo com o código, e tente outra vez. (${error.message})`)
      return
    }

    setFatorId(null)
    setEstado('desativada')
    setAviso('Verificação desativada. A partir de agora, só a senha é pedida no login.')
  }

  return (
    <section className="mt-6 rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center gap-3">
        <h2 className="text-base font-semibold text-gray-900">Verificação em duas etapas</h2>
        {estado === 'ativada' && (
          <span className="rounded-full bg-[#EAF3DE] px-2.5 py-0.5 text-xs font-medium text-[#27500A]">Ativada</span>
        )}
        {estado === 'desativada' && (
          <span className="rounded-full bg-[#F1EFE8] px-2.5 py-0.5 text-xs font-medium text-[#444441]">Desativada</span>
        )}
      </div>
      <p className="mt-1 text-sm text-gray-500">
        Além da senha, o login passa a pedir um código de 6 números gerado por um aplicativo no seu celular,
        como o Google Authenticator ou o Microsoft Authenticator. Uma senha vazada, sozinha, não abre a sua conta.
      </p>

      {estado === 'carregando' && <p className="mt-4 text-sm text-gray-400">Carregando…</p>}

      {estado === 'desativada' && (
        <button
          type="button"
          onClick={ativar}
          disabled={ocupado}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {ocupado ? 'Preparando…' : 'Ativar verificação em duas etapas'}
        </button>
      )}

      {estado === 'ativando' && (
        <div className="mt-4 space-y-4">
          <ol className="list-decimal space-y-1 pl-5 text-sm text-gray-700">
            <li>Abra o aplicativo autenticador no celular e escolha adicionar uma conta.</li>
            <li>Aponte a câmera para o QR code abaixo.</li>
            <li>Digite os 6 números que o aplicativo mostrar.</li>
          </ol>

          {qr && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={qr} alt="QR code para o aplicativo autenticador" className="h-44 w-44 rounded-lg border border-gray-200 bg-white p-2" />
          )}

          <p className="text-xs text-gray-500">
            Não consegue ler o QR code? No aplicativo, escolha digitar a chave e use:{' '}
            <span className="select-all font-mono text-gray-700">{segredo}</span>
          </p>

          <div className="flex items-center gap-3">
            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={codigo}
              onChange={(e) => setCodigo(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="000000"
              className="w-36 rounded-lg border border-gray-300 px-3 py-2 text-center text-lg tracking-[0.3em] focus:border-blue-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={confirmar}
              disabled={ocupado || codigo.length !== 6}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {ocupado ? 'Confirmando…' : 'Confirmar'}
            </button>
            <button type="button" onClick={cancelar} className="text-sm text-gray-500 hover:text-gray-700">
              Cancelar
            </button>
          </div>
        </div>
      )}

      {estado === 'ativada' && (
        <div className="mt-4">
          {!confirmarDesativar ? (
            <button
              type="button"
              onClick={() => setConfirmarDesativar(true)}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
            >
              Desativar
            </button>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-700">Sua conta ficará protegida só pela senha. Confirmar?</span>
              <button
                type="button"
                onClick={desativar}
                disabled={ocupado}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
              >
                {ocupado ? 'Desativando…' : 'Sim, desativar'}
              </button>
              <button type="button" onClick={() => setConfirmarDesativar(false)} className="text-sm text-gray-500 hover:text-gray-700">
                Manter ativada
              </button>
            </div>
          )}
        </div>
      )}

      {aviso && <p className="mt-4 text-sm text-green-700">{aviso}</p>}
      {erro && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{erro}</div>
      )}
    </section>
  )
}
