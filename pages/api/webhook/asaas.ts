import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '@/lib/prisma'
import { getPaymentStatus } from '@/utils/asaas'

// Webhook do Asaas para confirmar pagamentos
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' })
  }

  try {
    console.log('🔔 Webhook Asaas recebido:', JSON.stringify(req.body, null, 2))

    const { payment, event } = req.body

    if (!payment || !payment.id) {
      console.error('❌ Dados de pagamento inválidos:', req.body)
      return res.status(400).json({ error: 'Dados de pagamento inválidos' })
    }

    console.log('📋 Evento recebido:', { event, paymentId: payment.id, status: payment.status })

    // Verificar o status do pagamento no Asaas
    const paymentData = await getPaymentStatus(payment.id)
    
    console.log('💳 Status do pagamento no Asaas:', {
      id: paymentData.id,
      status: paymentData.status,
      value: paymentData.value,
      externalReference: paymentData.externalReference
    })

    if (paymentData.status === 'RECEIVED' || paymentData.status === 'CONFIRMED') {
      console.log('✅ Pagamento confirmado, processando...')
      
      // Buscar o site pelo ID do pagamento
      const site = await prisma.loveSite.findFirst({
        where: {
          asaasPaymentId: payment.id
        }
      })

      if (!site) {
        console.error('❌ Site não encontrado para pagamento:', payment.id)
        return res.status(404).json({ error: 'Site não encontrado' })
      }

      console.log('🏠 Site encontrado:', { id: site.id, slug: site.slug, coupleName: site.coupleName })

      // Verificar se já não foi processado
      if (site.paid && site.published) {
        console.log('⚠️ Pagamento já processado anteriormente')
        return res.status(200).json({ success: true, message: 'Já processado' })
      }

      // Marcar como pago e publicado
      await prisma.loveSite.update({
        where: { id: site.id },
        data: {
          paid: true,
          published: true
        }
      })

      console.log(`🎉 Site ${site.slug} publicado após pagamento confirmado!`)
      console.log(`🔗 URL do site: ${site.slug}.vercel.app`)

      // Em produção, enviar email de confirmação aqui
      // await sendConfirmationEmail(site.email, site.slug)
    } else {
      console.log('⏳ Pagamento ainda não confirmado:', paymentData.status)
    }

    res.status(200).json({ success: true, processed: paymentData.status === 'RECEIVED' || paymentData.status === 'CONFIRMED' })

  } catch (error: any) {
    console.error('Erro no webhook do Asaas:', error)
    res.status(500).json({ error: 'Erro interno do servidor' })
  }
}

// Configuração para o webhook (sem verificação de tamanho de body)
export const config = {
  api: {
    bodyParser: {
      sizeLimit: '1mb',
    },
  },
}
