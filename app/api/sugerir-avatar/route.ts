/**
 * app/api/sugerir-avatar/route.ts
 *
 * Sugere os campos do avatar a partir de um texto colado ou de uma frase.
 * Nada é gravado: o texto entra, a sugestão sai, e o vendedor decide o que
 * salvar no formulário. O texto passa pela API da Anthropic (Política de
 * Privacidade), mas não fica guardado no Sales Buddy.
 */

import { NextRequest, NextResponse } from 'next/server'
import { supabaseFromRequest, gerarJson } from '@/lib/ai/server'
import { SYSTEM_SUGERIR_AVATAR } from '@/lib/ai/prompts/sugerir-avatar'

export const maxDuration = 60

const PAPEIS = ['decisor_financeiro', 'decisor_tecnico', 'usuario_operacao', 'compras', 'patrocinador', 'outro']
const POSICOES = ['promotor', 'neutro', 'detrator']
const LIMITE_TEXTO = 6000

const texto = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export async function POST(req: NextRequest) {
  try {
    // Só para quem está logado: a rota gasta créditos da IA.
    const supabase = supabaseFromRequest(req)
    const usuario = supabase ? (await supabase.auth.getUser()).data.user : null
    if (!usuario) {
      return NextResponse.json({ error: 'Sessão expirada. Entre de novo para continuar.' }, { status: 401 })
    }

    const body = await req.json()
    const entrada = texto(body.texto, LIMITE_TEXTO)
    if (entrada.length < 3) {
      return NextResponse.json({ error: 'Escreva uma frase ou cole o perfil da pessoa.' }, { status: 400 })
    }

    const r = await gerarJson(SYSTEM_SUGERIR_AVATAR, [{ type: 'text', text: entrada }], 1000)

    // Só passa o que a tela espera, nos valores que o banco aceita.
    const sugestao = {
      cargo: texto(r.cargo, 120),
      papel_decisao: PAPEIS.includes(r.papel_decisao) ? r.papel_decisao : '',
      posicao: POSICOES.includes(r.posicao) ? r.posicao : 'neutro',
      prioridades: texto(r.prioridades, 400),
      objecoes: texto(r.objecoes, 400),
    }

    return NextResponse.json({ sugestao })
  } catch (erro: unknown) {
    console.error('[sugerir-avatar]', erro)
    const mensagem = erro instanceof Error ? erro.message : 'Não foi possível sugerir o avatar.'
    return NextResponse.json({ error: mensagem }, { status: 500 })
  }
}
