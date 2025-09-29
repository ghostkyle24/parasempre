import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '@/lib/prisma'

interface CreateSiteRequest {
  coupleName: string
  slug: string
  imageUrl1: string
  imageUrl2?: string | null
  imageUrl3?: string | null
  musicUrl: string
  text: string
  startDate: string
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
    const {
      coupleName,
      slug,
      imageUrl1,
      imageUrl2,
      imageUrl3,
      musicUrl,
      text,
      startDate,
      email
    }: CreateSiteRequest = req.body

    // Debug logs
    console.log('🔍 API - Request body:', req.body)
    console.log('🔍 API - Images received:', {
      imageUrl1,
      imageUrl2,
      imageUrl3
    })

    // Validações básicas
    if (!coupleName || !slug || !imageUrl1 || !text || !startDate || !email) {
      console.error('❌ API - Missing required fields:', {
        coupleName: !!coupleName,
        slug: !!slug,
        imageUrl1: !!imageUrl1,
        text: !!text,
        startDate: !!startDate,
        email: !!email
      })
      return res.status(400).json({ error: 'Dados obrigatórios faltando' })
    }

    // Verificar se o slug já existe
    const existingSite = await prisma.loveSite.findUnique({
      where: { slug }
    })

    if (existingSite) {
      return res.status(400).json({ error: 'Este link já está em uso. Escolha outro.' })
    }

    // Criar o site no banco
    const loveSite = await prisma.loveSite.create({
      data: {
        coupleName,
        slug,
        imageUrl1,
        imageUrl2,
        imageUrl3,
        musicUrl,
        text,
        startDate: new Date(startDate),
        paid: false,
        published: false
      }
    })

    console.log('✅ API - Site created successfully:', {
      id: loveSite.id,
      slug: loveSite.slug,
      imageUrl1: loveSite.imageUrl1,
      imageUrl2: loveSite.imageUrl2,
      imageUrl3: loveSite.imageUrl3
    })

    res.status(201).json({ 
      id: loveSite.id,
      slug: loveSite.slug,
      message: 'Site criado com sucesso!' 
    })

  } catch (error: any) {
    console.error('Erro ao criar site:', error)
    res.status(500).json({ error: 'Erro interno do servidor' })
  }
}
