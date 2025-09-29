import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '@/lib/prisma'

// API para buscar dados de um site pelo slug (usado para verificar disponibilidade)
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { slug } = req.query

  if (!slug || typeof slug !== 'string') {
    return res.status(400).json({ error: 'Slug inválido' })
  }

  if (req.method === 'GET') {
    try {
      const site = await prisma.loveSite.findUnique({
        where: { slug },
        select: {
          id: true,
          slug: true,
          coupleName: true,
          published: true,
          paid: true,
          createdAt: true
        }
      })

      if (!site) {
        return res.status(404).json({ 
          error: 'Site não encontrado',
          available: true 
        })
      }

      // Se o site existe mas não está publicado/pago
      if (!site.published || !site.paid) {
        return res.status(200).json({
          available: false,
          reason: 'Slug reservado (aguardando pagamento)'
        })
      }

      // Site existe e está ativo
      return res.status(200).json({
        available: false,
        site: {
          slug: site.slug,
          coupleName: site.coupleName,
          createdAt: site.createdAt
        }
      })

    } catch (error: any) {
      console.error('Erro ao buscar site:', error)
      res.status(500).json({ error: 'Erro interno do servidor' })
    }
  } else {
    res.status(405).json({ error: 'Método não permitido' })
  }
}
