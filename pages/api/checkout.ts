import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '@/lib/prisma'
import { createLoveSitePayment } from '@/utils/asaas'

interface CheckoutRequest {
  siteId: string
  email: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' })
  }

  try {
    const { siteId, email }: CheckoutRequest = req.body

    console.log('🔍 Checkout iniciado:', { siteId, email })

    if (!siteId || !email) {
      return res.status(400).json({ error: 'siteId e email são obrigatórios' })
    }

    // Buscar o site
    const site = await prisma.loveSite.findUnique({
      where: { id: siteId }
    })

    if (!site) {
      console.error('❌ Site não encontrado:', siteId)
      return res.status(404).json({ error: 'Site não encontrado' })
    }

    if (site.paid) {
      console.log('⚠️ Site já foi pago:', siteId)
      return res.status(400).json({ error: 'Site já foi pago' })
    }

    console.log('✅ Site encontrado:', { coupleName: site.coupleName, slug: site.slug })

    // Criar pagamento no Asaas
    const { customer, payment } = await createLoveSitePayment(
      email,
      site.coupleName,
      site.id
    )

    console.log('💳 Cobrança criada no Asaas:', {
      customerId: customer.id,
      paymentId: payment.id,
      value: payment.value,
      status: payment.status
    })

    // Salvar o ID do pagamento no banco
    await prisma.loveSite.update({
      where: { id: siteId },
      data: {
        asaasPaymentId: payment.id
      }
    })

    console.log('✅ ID do pagamento salvo no banco')

    res.status(200).json({
      success: true,
      paymentId: payment.id,
      paymentUrl: payment.invoiceUrl,
      paymentLink: payment.paymentLink || payment.invoiceUrl,
      value: payment.value,
      dueDate: payment.dueDate,
      customerId: customer.id,
      customer: {
        id: customer.id,
        name: customer.name,
        email: customer.email
      },
      payment: {
        id: payment.id,
        value: payment.value,
        status: payment.status,
        description: payment.description,
        billingType: payment.billingType
      }
    })

  } catch (error: any) {
    console.error('Erro no checkout:', error)
    res.status(500).json({ 
      error: 'Erro interno do servidor',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    })
  }
}
