/**
 * app/api/abordagem/route.ts
 *
 * D3 — Abordagem e Próximos Passos.
 *
 * Substitui a Análise Qualitativa (B2) e o Roteiro de Abordagem (B1), que eram
 * duas chamadas com conteúdo sobreposto: "ações recomendadas" e "próximos
 * passos" diziam a mesma coisa com palavras diferentes.
 *
 * Diferente da rota antiga (/api/inteligencia), esta usa o pipeline comum de
 * lib/ai/server.ts. Com isso passa a enxergar o contexto de produto da
 * organização e a linha do tempo de Eventos, e grava event_id no histórico.
 *
 * A reunião é opcional. Com ela, a abordagem é preparada para aquela conversa;
 * sem ela, é a leitura geral do deal e do que fazer a seguir.
 */

import { NextRequest, NextResponse } from 'next/server'
import {
  supabaseFromRequest,
  carregarContexto,
  gerarJson,
  salvarOutput,
} from '@/lib/ai/server'
import {
  SYSTEM_ABORDAGEM,
  SEM_REUNIAO_EM_FOCO,
  blocoReuniaoEmFoco,
  mensagemAbordagem,
} from '@/lib/ai/prompts/abordagem'

/**
 * Tempo máximo desta rota na Vercel: 300 s, o máximo do plano Hobby com Fluid
 * compute. No teste de 26/11 o Mocking chegou a 91 s; o limite antigo de 60 s
 * interrompia gerações de deals com muito contexto. A meta de resposta segue 45 s.
 */
export const maxDuration = 300

export const OUTPUT_TYPE = 'abordagem'

// O prompt fica em lib/ai/prompts/abordagem.ts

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
    const eventId: string | null = body.eventId ?? null

    if (!opportunityId) {
      return NextResponse.json({ error: 'Oportunidade não informada.' }, { status: 400 })
    }

    // Todas as personas entram: quem não vai à reunião ainda pesa na decisão.
    const contexto = await carregarContexto(supabase, opportunityId)

    // Reunião em foco (opcional). O RLS garante que só venha evento acessível.
    let blocoReuniao = SEM_REUNIAO_EM_FOCO
    let tituloReuniao: string | null = null

    if (eventId) {
      const { data: evento } = await supabase
        .from('events')
        .select('title, occurred_at, objective, event_personas(persona_id)')
        .eq('id', eventId)
        .eq('opportunity_id', opportunityId)
        .maybeSingle()

      if (evento) {
        tituloReuniao = evento.title
        // Participantes pelo rótulo: o nome nunca vai à IA (LGPD).
        const nomes = ((evento.event_personas as { persona_id: string }[] | null) ?? [])
          .map((ep) => contexto.rotuloPorPersonaId.get(ep.persona_id))
          .filter(Boolean)

        blocoReuniao = blocoReuniaoEmFoco({
          titulo: contexto.pseudonimizar(evento.title),
          occurredAt: evento.occurred_at,
          objetivo: evento.objective ? contexto.pseudonimizar(evento.objective) : null,
          participantes: nomes as string[],
        })
      }
    }

    const content = await gerarJson(
      SYSTEM_ABORDAGEM,
      [{ type: 'text', text: mensagemAbordagem(contexto.texto, blocoReuniao) }],
      8000
    )

    const registro = {
      ...content,
      _meta: { event_id: eventId, reuniao: tituloReuniao },
    }

    const persistido = await salvarOutput(
      supabase,
      opportunityId,
      OUTPUT_TYPE,
      registro,
      eventId
    )

    return NextResponse.json({ content: registro, persisted: persistido })
  } catch (erro: unknown) {
    console.error('[abordagem]', erro)
    const mensagem = erro instanceof Error ? erro.message : 'Não foi possível gerar a abordagem.'
    return NextResponse.json({ error: mensagem }, { status: 500 })
  }
}
