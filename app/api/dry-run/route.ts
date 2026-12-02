/**
 * app/api/dry-run/route.ts
 *
 * Dry Run (requisito C2): o vendedor escolhe um material já enviado na aba
 * Cadastros e a IA antecipa questionamentos, críticas, pedidos de desconto e
 * pontos fracos — com sugestões de como reforçá-los.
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
import { SYSTEM_DRY_RUN, mensagemDryRun } from '@/lib/ai/prompts/dry-run'

/**
 * Tempo máximo desta rota na Vercel: 300 s, o máximo do plano Hobby com Fluid
 * compute. No teste de 26/11 o Mocking chegou a 91 s; o limite antigo de 60 s
 * interrompia gerações de deals com muito contexto. A meta de resposta segue 45 s.
 */
export const maxDuration = 300

export const OUTPUT_TYPE = 'dryrun'

/* -------------------------------------------------------------------------- */
/* O prompt — a parte mais valiosa do produto                                 */
/* -------------------------------------------------------------------------- */

// O prompt fica em lib/ai/prompts/dry-run.ts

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
    const documentId: string = body.documentId
    const personaIds: string[] = body.personaIds ?? []
    const objetivo: string = (body.objetivo ?? '').trim()
    const eventId: string | null = body.eventId ?? null

    if (!opportunityId || !documentId) {
      return NextResponse.json(
        { error: 'Escolha o material que quer analisar.' },
        { status: 400 }
      )
    }

    // 1. Contexto da oportunidade, personas selecionadas e linha do tempo
    const contexto = await carregarContexto(supabase, opportunityId, personaIds)

    // 2. O PDF
    const documento = await carregarPdf(supabase, documentId)

    // 3. Montagem da mensagem: documento primeiro, instrução depois.
    //    A ordem importa — o modelo lê melhor quando o material antecede a
    //    pergunta sobre o material.
    const blocos: BlocoConteudo[] = [
      {
        type: 'document',
        source: {
          type: 'base64',
          media_type: 'application/pdf',
          data: documento.base64,
        },
      },
      {
        type: 'text',
        text: mensagemDryRun({
          nomeMaterial: documento.registro.file_name,
          contextoTexto: contexto.texto,
          objetivo: contexto.pseudonimizar(objetivo),
        }),
      },
    ]

    // 4. Geração
    //    8000 tokens: a análise da Intelbras estourou 4000. Uma proposta densa
    //    gera pontos fracos e perguntas com resposta, e cada item é um
    //    parágrafo. Cortar pela metade destrói o valor da feature.
    const content = await gerarJson(SYSTEM_DRY_RUN, blocos, 8000)

    // 5. Histórico — enriquecido com o que foi analisado, para a tela mostrar
    //    depois qual material gerou aquela versão.
    const registro = {
      ...content,
      _meta: {
        documento_id: documentId,
        documento_nome: documento.registro.file_name,
        personas: contexto.personas.map((p: any) => p.rotulo ?? null),
        objetivo: objetivo || null,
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
    console.error('[dry-run]', erro)
    return NextResponse.json(
      { error: erro?.message ?? 'Não foi possível gerar o Dry Run.' },
      { status: 500 }
    )
  }
}