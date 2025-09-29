import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '@/lib/prisma'
import { getPaymentStatus } from '@/utils/asaas'

// API para publicar manualmente um site (após confirmação de pagamento)
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' })
  }

  try {
    const { siteId, paymentId } = req.body

    if (!siteId) {
      return res.status(400).json({ error: 'siteId é obrigatório' })
    }

    // Buscar o site
    const site = await prisma.loveSite.findUnique({
      where: { id: siteId }
    })

    if (!site) {
      return res.status(404).json({ error: 'Site não encontrado' })
    }

    // Se já está publicado
    if (site.published && site.paid) {
      return res.status(200).json({ 
        success: true, 
        message: 'Site já está publicado',
        siteUrl: `/${site.slug}`
      })
    }

    // Verificar pagamento se paymentId foi fornecido
    if (paymentId || site.asaasPaymentId) {
      const asaasPaymentId = paymentId || site.asaasPaymentId
      
      try {
        const payment = await getPaymentStatus(asaasPaymentId)
        
        if (payment.status === 'RECEIVED' || payment.status === 'CONFIRMED') {
          // Pagamento confirmado, publicar o site
          const updatedSite = await prisma.loveSite.update({
            where: { id: siteId },
            data: {
              paid: true,
              published: true,
              asaasPaymentId: asaasPaymentId
            }
          })

          return res.status(200).json({
            success: true,
            message: 'Site publicado com sucesso!',
            site: {
              id: updatedSite.id,
              slug: updatedSite.slug,
              coupleName: updatedSite.coupleName
            },
            siteUrl: `/${updatedSite.slug}`
          })
        } else {
          return res.status(400).json({ 
            error: 'Pagamento ainda não foi confirmado',
            paymentStatus: payment.status
          })
        }
      } catch (paymentError) {
        console.error('Erro ao verificar pagamento:', paymentError)
        return res.status(400).json({ error: 'Erro ao verificar status do pagamento' })
      }
    }

    // Se chegou até aqui, não tem pagamento confirmado
    return res.status(400).json({ 
      error: 'Pagamento necessário para publicar o site' 
    })

  } catch (error: any) {
    console.error('Erro ao publicar site:', error)
    res.status(500).json({ error: 'Erro interno do servidor' })
  }
}
