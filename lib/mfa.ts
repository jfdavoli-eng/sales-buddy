/**
 * lib/mfa.ts
 *
 * Verificação em duas etapas (MFA) com aplicativo autenticador (TOTP).
 *
 * Como funciona: o MFA é opcional (decisão de 27/11/2026). Quem ativa em
 * Configurações passa a ter, além da senha, um código de 6 números gerado
 * pelo aplicativo do celular. O Supabase chama isso de níveis de garantia:
 *   aal1 = entrou só com a senha
 *   aal2 = entrou com a senha e com o código
 *
 * Esta função cuida apenas da tela: manda para /login/verificacao quem ativou
 * o MFA e ainda não digitou o código. A proteção de verdade está no banco
 * (migração 002): sem o código, o banco não entrega dados de quem ativou.
 */

import type { SupabaseClient } from '@supabase/supabase-js'

export async function precisaVerificacao(supabase: SupabaseClient): Promise<boolean> {
  const { data, error } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel()
  if (error || !data) return false
  return data.nextLevel === 'aal2' && data.currentLevel !== 'aal2'
}

/** O Supabase devolve o QR code como SVG; a tag <img> precisa de um endereço. */
export function qrParaImagem(qr: string): string {
  return qr.startsWith('data:') ? qr : `data:image/svg+xml;utf-8,${encodeURIComponent(qr)}`
}
