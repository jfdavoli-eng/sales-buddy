/**
 * app/api/mocking-meeting/route.ts
 *
 * Mocking Meeting (requisito C1): a IA simula como cada persona vai se
 * comportar na reunião — reações, objeções, linguagem e postura — e como a sala
 * funciona quando essas pessoas estão juntas.
 *
 * Diferença de fundo em relação ao Dry Run: lá o objeto é um material, aqui são
 * pessoas. O material é opcional; o que não pode faltar é gente.
 *
 * Sobre a V2: cada persona simulada recebe um campo "voz", descrevendo como ela
 * fala e reage. Hoje isso é leitura para o vendedor. Quando o Mocking Meeting
 * virar chat interativo, é esse campo que instrui o agente de cada persona —
 * por isso ele é gerado agora, mesmo sem uso imediato.
 */

import { NextRequest, NextResponse } from 'next/server'
import {
  supabaseFromRequest,
  carregarContexto,
  carregarPdf,
  gerarJson,
  salvarOutput,
  BlocoConteudo,
} from '@/lib/ai/server'
import { SYSTEM_MOCKING, mensagemMocking } from '@/lib/ai/prompts/mocking-meeting'

/**
 * Tempo máximo desta rota na Vercel: 300 s, o máximo do plano Hobby com Fluid
 * compute. No teste de 26/11 o Mocking chegou a 91 s; o limite antigo de 60 s
 * interrompia gerações de deals com muito contexto. A meta de resposta segue 45 s.
 */
export const maxDuration = 300

export const OUTPUT_TYPE = 'mocking'

/* -------------------------------------------------------------------------- */
/* O prompt                                                                    */
/* -------------------------------------------------------------------------- */

// O prompt fica em lib/ai/prompts/mocking-meeting.ts

/* -------------------------------------------------------------------------- */
/* A rota                                                                      */
/* -------------------------------------------------------------------------- */

export async function POST(req: NextRequest) {
  try {
    const supabase = supabaseFromRequest(req)
    if (!supabase) {
      return NextResponse.json(
        { error: 'Sessão expirada. Entre de novo para continuar.' },
        { status: 401 }
      )
    }

    const body = await req.json()
    const opportunityId: string = body.opportunityId
    const personaIds: string[] = body.personaIds ?? []
    const documentId: string | null = body.documentId || null
    const objetivo: string = (body.objetivo ?? '').trim()
    const desafio: string = (body.desafio ?? '').trim()
    const eventId: string | null = body.eventId ?? null

    if (!opportunityId) {
      return NextResponse.json({ error: 'Oportunidade não informada.' }, { status: 400 })
    }

    if (personaIds.length === 0) {
      return NextResponse.json(
        {
          error:
            'Escolha ao menos uma persona. Sem gente na sala não há reunião para simular.',
        },
        { status: 400 }
      )
    }

    const contexto = await carregarContexto(supabase, opportunityId, personaIds)

    const blocos: BlocoConteudo[] = []

    // O material é opcional aqui — muita reunião de discovery não tem deck.
    let nomeDocumento: string | null = null
    if (documentId) {
      const documento = await carregarPdf(supabase, documentId)
      nomeDocumento = documento.registro.file_name
      blocos.push({
        type: 'document',
        source: {
          type: 'base64',
          media_type: 'application/pdf',
          data: documento.base64,
        },
      })
    }

    blocos.push({
      type: 'text',
      text: mensagemMocking({
        nomeDocumento,
        contextoTexto: contexto.texto,
        objetivo: contexto.pseudonimizar(objetivo),
        desafio: contexto.pseudonimizar(desafio),
      }),
    })

    const content = await gerarJson(SYSTEM_MOCKING, blocos, 8000)

    const registro = {
      ...content,
      _meta: {
        documento_id: documentId,
        documento_nome: nomeDocumento,
        personas: contexto.personas.map((p: any) => p.rotulo ?? null),
        objetivo: objetivo || null,
        desafio: desafio || null,
        event_id: eventId,
      },
    }

    const persistido = await salvarOutput(
      supabase,
      opportunityId,
      OUTPUT_TYPE,
      registro,
      eventId
    )

    return NextResponse.json({ content: registro, persisted: persistido })
  } catch (erro: any) {
    console.error('[mocking-meeting]', erro)
    return NextResponse.json(
      { error: erro?.message ?? 'Não foi possível simular a reunião.' },
      { status: 500 }
    )
  }
}