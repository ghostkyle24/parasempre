import { useEffect, useState } from 'react'
import { GetServerSideProps } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { format, differenceInDays } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import toast, { Toaster } from 'react-hot-toast'
import { 
  ArrowLeftIcon, 
  CreditCardIcon, 
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline'
import { prisma } from '@/lib/prisma'
import YouTubePlayer from '@/components/YouTubePlayer'

interface LoveSite {
  id: string
  slug: string
  coupleName: string
  imageUrl1: string
  imageUrl2?: string | null
  imageUrl3?: string | null
  musicUrl: string
  text: string
  startDate: string
  paid: boolean
  published: boolean
}

interface PreviewProps {
  site: LoveSite | null
}

export default function Preview({ site }: PreviewProps) {
  const [isCreatingPayment, setIsCreatingPayment] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [timeCounter, setTimeCounter] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  // Debug logs (apenas uma vez para evitar spam)
  useEffect(() => {
    if (site) {
      console.log('🔍 Preview - Site data:', site)
      console.log('🔍 Preview - Available images:', [site?.imageUrl1, site?.imageUrl2, site?.imageUrl3].filter(Boolean))
    }
  }, [site?.id]) // Só roda quando o ID do site mudar

  useEffect(() => {
    if (site) {
      const updateCounter = () => {
        try {
          // Parse correto da data evitando problemas de fuso horário
          let startDate = new Date(site.startDate + 'T00:00:00')
          
          // Se a data for inválida, tenta parse manual
          if (isNaN(startDate.getTime())) {
            const [year, month, day] = site.startDate.split('-')
            startDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
          }
          
          const now = new Date()
          
          // Calcular diferença em milissegundos
          const diffMs = now.getTime() - startDate.getTime()
          
          // Converter para dias, horas, minutos e segundos
          const days = Math.floor(diffMs / (1000 * 60 * 60 * 24))
          const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
          const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))
          const seconds = Math.floor((diffMs % (1000 * 60)) / 1000)
          
          setTimeCounter({ days, hours, minutes, seconds })
        } catch (error) {
          console.error('Erro ao calcular contador:', error)
          setTimeCounter({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        }
      }

      updateCounter()

      // Atualizar contador a cada segundo
      const interval = setInterval(updateCounter, 1000)

      return () => clearInterval(interval)
    }
  }, [site])

  // Navegação do carrossel
  const nextImage = () => {
    const availableImages = [site?.imageUrl1, site?.imageUrl2, site?.imageUrl3].filter(Boolean)
    setCurrentImageIndex((prev) => (prev + 1) % availableImages.length)
  }

  const prevImage = () => {
    const availableImages = [site?.imageUrl1, site?.imageUrl2, site?.imageUrl3].filter(Boolean)
    setCurrentImageIndex((prev) => (prev - 1 + availableImages.length) % availableImages.length)
  }

  if (!site) {
    return (
      <div className="min-h-screen gradient-romantic flex items-center justify-center">
        <div className="card-romantic p-8 text-center">
          <ExclamationTriangleIcon className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Site não encontrado</h1>
          <p className="text-gray-600 mb-6">
            O site que você está procurando não existe ou foi removido.
          </p>
          <Link href="/" className="btn-romantic">
            Voltar ao início
          </Link>
        </div>
      </div>
    )
  }

  const handlePayment = async () => {
    setIsCreatingPayment(true)
    
    try {
      console.log('🔄 Iniciando checkout...', { siteId: site.id })
      
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          siteId: site.id,
          email: 'contato@euteamo.com' // Email de contato padrão
        }),
      })

      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Erro ao criar pagamento')
      }

      console.log('✅ Checkout criado:', data)
      
      // Redirecionar para o checkout do Asaas
      if (data.paymentLink || data.paymentUrl) {
        const paymentUrl = data.paymentLink || data.paymentUrl
        window.open(paymentUrl, '_blank')
        
        toast.success('🎉 Redirecionando para o pagamento!')
        toast('💡 Após o pagamento, seu site ficará disponível automaticamente!', {
          duration: 5000,
          icon: '💝'
        })
      } else {
        throw new Error('URL de pagamento não encontrada')
      }
      
    } catch (error: any) {
      console.error('❌ Erro no checkout:', error)
      toast.error(`Erro: ${error.message}`)
    } finally {
      setIsCreatingPayment(false)
    }
  }

  // Extrair ID do YouTube para player personalizado
  const getYouTubeVideoId = (url: string) => {
    const youtubeMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/)
    return youtubeMatch ? youtubeMatch[1] : null
  }

  // Extrair dados do Spotify para embed
  const getSpotifyEmbedUrl = (url: string) => {
    const spotifyMatch = url.match(/spotify\.com\/track\/([^?]+)/)
    if (spotifyMatch) {
      return `https://open.spotify.com/embed/track/${spotifyMatch[1]}?utm_source=generator&theme=0`
    }
    return null
  }

  const youtubeVideoId = site?.musicUrl ? getYouTubeVideoId(site.musicUrl) : null
  const spotifyEmbedUrl = site?.musicUrl ? getSpotifyEmbedUrl(site.musicUrl) : null

  return (
    <>
      <Head>
        <title>Prévia - {site.coupleName} ❤️</title>
        <meta name="description" content={`Prévia do site romântico de ${site.coupleName}`} />
      </Head>

      <Toaster position="top-center" />

      {/* Corações flutuando sutilmente */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-300/25"
            style={{
              left: `${Math.random() * 100}%`,
              fontSize: `${18 + Math.random() * 18}px`
            }}
            initial={{ 
              y: '110vh',
              rotate: 0,
              opacity: 0
            }}
            animate={{ 
              y: '-10vh',
              rotate: [0, 20, -20, 0],
              opacity: [0, 0.4, 0.25, 0]
            }}
            transition={{
              duration: 10 + Math.random() * 8,
              repeat: Infinity,
              delay: i * 1.5,
              ease: "linear"
            }}
          >
            {['💕', '💖', '💗', '❤️', '🤍'][i % 5]}
          </motion.div>
        ))}
      </div>

      <main className="min-h-screen gradient-romantic">
        {/* Header de preview */}
        <div className="bg-black/20 backdrop-blur-lg py-4 px-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Link href="/criar" className="flex items-center text-white/80 hover:text-white">
              <ArrowLeftIcon className="w-5 h-5 mr-2" />
              Editar
            </Link>
            <div className="text-center">
              <p className="text-white font-semibold">✨ Prévia do seu site</p>
              <p className="text-white/70 text-sm">Como ficará após o pagamento</p>
            </div>
            <div className="w-20"></div> {/* Spacer */}
          </div>
        </div>

        {/* Simulação da página final */}
        <div className="py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-romantic p-8 md:p-12"
            >
              {/* Fotos do casal */}
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className="text-center mb-8"
              >
                {(() => {
                  const availableImages = [site.imageUrl1, site.imageUrl2, site.imageUrl3].filter(Boolean)
                  
                  if (availableImages.length === 0) {
                    return (
                      <div className="w-64 h-80 md:w-72 md:h-[22rem] bg-gray-200 rounded-3xl mx-auto flex items-center justify-center border-4 border-gray-300">
                        <div className="text-center">
                          <p className="text-gray-500">Sem imagens</p>
                          <p className="text-xs text-gray-400 mt-1">Adicione uma foto</p>
                        </div>
                      </div>
                    )
                  }

                  return availableImages.length === 1 ? (
                    /* Uma única imagem */
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2, duration: 0.4 }}
                      className="flex justify-center"
                    >
                      <div className="w-64 h-80 md:w-72 md:h-[22rem] rounded-3xl shadow-2xl border-4 border-white story-photo">
                        <img 
                          src={availableImages[0] || ''} 
                          alt={`${site.coupleName} - Foto Principal`}
                          className="w-full h-full object-cover object-center"
                        />
                        <div className="absolute inset-0 photo-overlay pointer-events-none"></div>
                      </div>
                    </motion.div>
                  ) : (
                    /* Carrossel fofo com swipe */
                    <div className="relative">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                        className="flex justify-center"
                      >
                        <div className="w-64 h-80 md:w-72 md:h-[22rem] rounded-3xl shadow-2xl border-4 border-white story-photo overflow-hidden">
                          <motion.div
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.1}
                            onDragEnd={(_, info) => {
                              const threshold = 50
                              if (info.offset.x > threshold) {
                                prevImage()
                              } else if (info.offset.x < -threshold) {
                                nextImage()
                              }
                            }}
                            className="w-full h-full cursor-grab active:cursor-grabbing relative"
                            whileDrag={{ scale: 1.02 }}
                          >
                            <motion.img 
                              key={currentImageIndex}
                              src={availableImages[currentImageIndex] || ''} 
                              alt={`${site.coupleName} - Foto ${currentImageIndex + 1}`}
                              className="w-full h-full object-cover object-center"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ duration: 0.3 }}
                              draggable={false}
                            />
                            <div className="absolute inset-0 photo-overlay pointer-events-none"></div>
                          </motion.div>
                        </div>
                      </motion.div>

                      {/* Indicadores fofos */}
                      <div className="flex justify-center items-center space-x-2 mt-6">
                        {availableImages.map((_, index) => (
                          <motion.button
                            key={index}
                            onClick={() => setCurrentImageIndex(index)}
                            className={`cute-dot transition-all duration-300 ${
                              index === currentImageIndex 
                                ? 'w-8 h-3 bg-gradient-to-r from-pink-400 to-pink-500 shadow-lg' 
                                : 'w-3 h-3 bg-pink-200 hover:bg-pink-300'
                            } rounded-full border border-white shadow-sm`}
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 + (index * 0.1) }}
                          />
                        ))}
                      </div>

                      {/* Contador fofo */}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="mt-3 text-center"
                      >
                        <span className="bg-pink-50 text-pink-600 px-3 py-1 rounded-full text-sm font-medium shadow-sm">
                          💕 {currentImageIndex + 1} de {availableImages.length}
                        </span>
                      </motion.div>
                    </div>
                  )
                })()}
              </motion.div>

              {/* Nome do casal */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-center mb-8"
              >
                <h1 className="text-4xl md:text-5xl font-romantic text-gray-800 shimmer">
                  {site.coupleName} ❤️
                </h1>
              </motion.div>

              {/* Contador de dias */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="text-center mb-8"
              >
                <div className="counter-container max-w-lg mx-auto">
                  <div className="text-center">
                    <p className="counter-label text-lg mb-6">Juntos há</p>
                    
                    <div className="space-y-4 mb-6">
                      {/* Contador de dias */}
                      <div>
                        <span className="counter-number text-5xl md:text-6xl block">
                          {timeCounter.days.toLocaleString('pt-BR')}
                        </span>
                        <p className="counter-sublabel text-base mt-2">dias</p>
                      </div>
                      
                      {/* Relógio em tempo real */}
                      <div className="flex justify-center items-center space-x-4 text-lg md:text-xl font-bold text-gray-700">
                        <div className="text-center">
                          <div className="bg-white/50 rounded px-2 py-1 shadow">
                            <span className="font-mono">{String(timeCounter.hours).padStart(2, '0')}</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">h</p>
                        </div>
                        
                        <div className="text-pink-400">:</div>
                        
                        <div className="text-center">
                          <div className="bg-white/50 rounded px-2 py-1 shadow">
                            <span className="font-mono">{String(timeCounter.minutes).padStart(2, '0')}</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">m</p>
                        </div>
                        
                        <div className="text-pink-400">:</div>
                        
                        <div className="text-center">
                          <div className="bg-white/50 rounded px-2 py-1 shadow">
                            <span className="font-mono">{String(timeCounter.seconds).padStart(2, '0')}</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">s</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <p className="counter-sublabel text-lg">de puro amor</p>
                      <p className="counter-date">
                        Desde {(() => {
                          try {
                            // Parse correto da data evitando problemas de fuso horário
                            const date = new Date(site.startDate + 'T00:00:00')
                            if (isNaN(date.getTime())) {
                              // Se a data for inválida, tenta parse manual
                              const [year, month, day] = site.startDate.split('-')
                              const parsedDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
                              return format(parsedDate, "d 'de' MMMM 'de' yyyy", { locale: ptBR })
                            }
                            return format(date, "d 'de' MMMM 'de' yyyy", { locale: ptBR })
                          } catch (error) {
                            return site.startDate
                          }
                        })()}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Texto romântico */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-center mb-8"
              >
                <div className="max-w-2xl mx-auto">
                  <p className="text-xl md:text-2xl text-gray-700 leading-relaxed font-elegant italic">
                    "{site.text}"
                  </p>
                </div>
              </motion.div>

              {/* Música */}
              {(youtubeVideoId || spotifyEmbedUrl) && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                  className="text-center mb-8"
                >
                  {youtubeVideoId ? (
                    <div className="max-w-md mx-auto">
                      <YouTubePlayer videoId={youtubeVideoId} />
                    </div>
                  ) : spotifyEmbedUrl ? (
                    <div>
                      <h3 className="text-xl font-romantic text-gray-700 mb-4">
                        🎵 Nossa música especial
                      </h3>
                      <div className="max-w-md mx-auto rounded-2xl overflow-hidden shadow-lg bg-white">
                        <iframe
                          src={spotifyEmbedUrl}
                          width="100%"
                          height="180"
                          frameBorder="0"
                          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                          loading="lazy"
                          className="w-full"
                          title="Música do casal"
                        ></iframe>
                      </div>
                    </div>
                  ) : null}
                </motion.div>
              )}

              {/* Link do site */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="text-center"
              >
                <p className="text-gray-600 mb-2">Seu site ficará disponível em:</p>
                <p className="text-lg font-semibold text-pink-600">
                  {site.slug}.vercel.app
                </p>
              </motion.div>
            </motion.div>

            {/* Seção de pagamento */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="mt-8"
            >
              <div className="card-romantic p-8 text-center">
                <h2 className="text-2xl font-romantic text-gray-800 mb-4">
                  Gostou do resultado? 💕
                </h2>
                <p className="text-gray-600 mb-6">
                  Publique seu site romântico agora mesmo por apenas <span className="font-bold text-pink-600">R$ 14,90</span>
                </p>

                <div className="space-y-4 max-w-md mx-auto">
                  <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
                    <div className="flex items-center">
                      <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" />
                      Site no ar para sempre
                    </div>
                    <div className="flex items-center">
                      <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" />
                      Link personalizado
                    </div>
                  </div>

                  <motion.button
                    onClick={handlePayment}
                    disabled={isCreatingPayment}
                    className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 px-8 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                    whileHover={{ scale: isCreatingPayment ? 1 : 1.02, y: isCreatingPayment ? 0 : -2 }}
                    whileTap={{ scale: isCreatingPayment ? 1 : 0.98 }}
                  >
                    {isCreatingPayment ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-3"></div>
                        Criando seu checkout...
                      </div>
                    ) : (
                      <>
                        <span className="text-2xl">💳</span>
                        <div className="text-center">
                          <div className="font-bold">Finalizar e publicar</div>
                          <div className="text-sm opacity-90">
                            <span className="line-through">R$ 29,80</span> 
                            <span className="ml-2 bg-yellow-400 text-purple-800 px-2 py-0.5 rounded-full text-xs font-bold">
                              R$ 14,90
                            </span>
                          </div>
                        </div>
                        <span className="text-2xl">✨</span>
                      </>
                    )}
                  </motion.button>

                  <p className="text-xs text-gray-500">
                    Pagamento seguro via PIX, cartão ou boleto
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </>
  )
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { siteId } = context.query

  console.log('🔍 SSR - Preview getServerSideProps called with siteId:', siteId)

  if (!siteId || typeof siteId !== 'string') {
    console.log('❌ SSR - Invalid siteId')
    return {
      props: {
        site: null
      }
    }
  }

  try {
    console.log('🔍 SSR - Searching for site with ID:', siteId)
    const site = await prisma.loveSite.findUnique({
      where: { id: siteId }
    })

    console.log('🔍 SSR - Site found:', site ? 'YES' : 'NO')
    if (site) {
      console.log('🔍 SSR - Site data:', {
        id: site.id,
        slug: site.slug,
        coupleName: site.coupleName,
        imageUrl1: site.imageUrl1,
        imageUrl2: site.imageUrl2,
        imageUrl3: site.imageUrl3,
        hasImages: !!(site.imageUrl1 || site.imageUrl2 || site.imageUrl3)
      })
    }

    if (!site) {
      console.log('❌ SSR - Site not found')
      return {
        props: {
          site: null
        }
      }
    }

    // Serializar as datas
    const serializedSite = {
      ...site,
      startDate: site.startDate.toISOString(),
      createdAt: site.createdAt.toISOString(),
      updatedAt: site.updatedAt.toISOString()
    }

    console.log('✅ SSR - Returning serialized site data')

    return {
      props: {
        site: serializedSite
      }
    }
  } catch (error) {
    console.error('❌ SSR - Erro ao buscar site:', error)
    return {
      props: {
        site: null
      }
    }
  }
}
