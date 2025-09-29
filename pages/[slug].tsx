import { GetStaticPaths, GetStaticProps } from 'next'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { format, differenceInDays } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { useEffect, useState } from 'react'
import { HeartIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid'
import { prisma } from '@/lib/prisma'
import YouTubePlayer from '@/components/YouTubePlayer'
import ShareButtons from '@/components/ShareButtons'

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

interface LoveSitePageProps {
  site: LoveSite | null
}

export default function LoveSitePage({ site }: LoveSitePageProps) {
  const [timeCounter, setTimeCounter] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })
  const [mounted, setMounted] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Filtrar apenas as imagens que existem
  const availableImages = [site?.imageUrl1, site?.imageUrl2, site?.imageUrl3].filter(Boolean) as string[]

  useEffect(() => {
    setMounted(true)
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
    setCurrentImageIndex((prev) => (prev + 1) % availableImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + availableImages.length) % availableImages.length)
  }

  if (!site || !site.published) {
    return (
      <div className="min-h-screen gradient-romantic flex items-center justify-center">
        <div className="card-romantic p-8 text-center max-w-md">
          <HeartIcon className="w-16 h-16 text-pink-400 mx-auto mb-4 animate-heart-beat" />
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Site do amor não encontrado
          </h1>
          <p className="text-gray-600">
            Este site ainda não foi publicado ou não existe.
          </p>
        </div>
      </div>
    )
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

  if (!mounted) {
    return null
  }

  return (
    <>
      <Head>
        <title>{site.coupleName} ❤️ - Site do Amor</title>
        <meta name="description" content={`Site romântico de ${site.coupleName}. ${site.text.substring(0, 160)}...`} />
        <meta property="og:title" content={`${site.coupleName} ❤️`} />
        <meta property="og:description" content={site.text.substring(0, 160)} />
        <meta property="og:image" content={site.imageUrl1} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Corações flutuando romanticamente */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-300/30"
            style={{
              left: `${Math.random() * 100}%`,
              fontSize: `${20 + Math.random() * 25}px`
            }}
            initial={{ 
              y: '110vh',
              rotate: 0,
              opacity: 0,
              x: 0
            }}
            animate={{ 
              y: '-10vh',
              rotate: [0, 25, -25, 0],
              opacity: [0, 0.5, 0.3, 0],
              x: [0, 20, -20, 0]
            }}
            transition={{
              duration: 8 + Math.random() * 6,
              repeat: Infinity,
              delay: i * 1,
              ease: "linear"
            }}
          >
            {['💕', '💖', '💗', '❤️', '🤍', '💜'][i % 6]}
          </motion.div>
        ))}
      </div>

      <main className="min-h-screen gradient-romantic relative overflow-hidden">
        {/* Partículas de luz */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        <div className="relative z-10 py-8 px-4">
          <div className="max-w-4xl mx-auto">
            {/* Fotos do casal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, type: "spring", bounce: 0.3 }}
              className="text-center mb-12"
            >
              <div className="relative">
                {availableImages.length === 1 ? (
                  /* Foto única */
                  <div className="relative inline-block">
                    <div className="w-80 h-96 md:w-96 md:h-[28rem] rounded-3xl shadow-2xl border-4 border-white story-photo">
                      <img 
                        src={availableImages[0]} 
                        alt={site.coupleName}
                        className="w-full h-full object-cover object-center"
                      />
                      <div className="absolute inset-0 photo-overlay pointer-events-none"></div>
                    </div>
                    <div className="absolute -top-3 -right-3 text-5xl animate-heart-beat">❤️</div>
                    <div className="absolute -bottom-3 -left-3 text-3xl animate-float">💕</div>
                  </div>
                ) : (
                  /* Carrossel fofo com swipe */
                  <div className="relative">
                    <div className="relative w-80 h-96 md:w-96 md:h-[28rem] mx-auto">
                      <div className="w-full h-full rounded-3xl shadow-2xl border-4 border-white story-photo overflow-hidden">
                        <motion.div
                          drag="x"
                          dragConstraints={{ left: 0, right: 0 }}
                          dragElastic={0.1}
                          onDragEnd={(_, info) => {
                            const threshold = 100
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
                            src={availableImages[currentImageIndex]} 
                            alt={`${site.coupleName} - Foto ${currentImageIndex + 1}`}
                            className="w-full h-full object-cover object-center"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                            draggable={false}
                          />
                          <div className="absolute inset-0 photo-overlay pointer-events-none"></div>
                          
                          {/* Hint de swipe */}
                          <motion.div
                            initial={{ opacity: 1 }}
                            animate={{ opacity: 0 }}
                            transition={{ delay: 2, duration: 1 }}
                            className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none"
                          >
                            <div className="bg-white/90 px-4 py-2 rounded-full text-sm text-gray-700 font-medium shadow-lg">
                              👆 Arraste para ver mais fotos
                            </div>
                          </motion.div>
                        </motion.div>
                      </div>
                    </div>
                    
                    <div className="absolute -top-3 -right-3 text-5xl animate-heart-beat">❤️</div>
                    <div className="absolute -bottom-3 -left-3 text-3xl animate-float">💕</div>
                    
                    {/* Indicadores fofos */}
                    <div className="flex justify-center items-center space-x-3 mt-8">
                      {availableImages.map((_, index) => (
                        <motion.button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`cute-dot transition-all duration-300 ${
                            index === currentImageIndex 
                              ? 'w-10 h-4 bg-gradient-to-r from-pink-400 to-pink-500 shadow-lg scale-110' 
                              : 'w-4 h-4 bg-pink-200 hover:bg-pink-300 hover:scale-110'
                          } rounded-full border-2 border-white shadow-md`}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.9 }}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 + (index * 0.1) }}
                        />
                      ))}
                    </div>

                    {/* Contador romântico */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      className="mt-4 text-center"
                    >
                      <span className="bg-gradient-to-r from-pink-50 to-rose-50 text-pink-600 px-4 py-2 rounded-full text-sm font-medium shadow-sm border border-pink-100">
                        💕 Memória {currentImageIndex + 1} de {availableImages.length}
                      </span>
                    </motion.div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Nome do casal */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-center mb-12"
            >
              <h1 className="text-5xl md:text-7xl font-romantic text-white text-glow shimmer mb-4">
                {site.coupleName}
              </h1>
              <div className="flex items-center justify-center space-x-4 text-2xl">
                <span className="animate-heart-beat">💖</span>
                <span className="text-white/90 font-elegant">Para sempre juntos</span>
                <span className="animate-heart-beat">💖</span>
              </div>
            </motion.div>

            {/* Contador de dias */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="text-center mb-12"
              >
                <div className="counter-container max-w-lg mx-auto">
                  <div className="text-center">
                    <motion.p 
                      className="counter-label text-xl mb-8"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.3 }}
                    >
                      Juntos há
                    </motion.p>
                    
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.5, type: "spring", bounce: 0.3 }}
                      className="mb-8"
                    >
                      <div className="space-y-4">
                        {/* Contador de dias */}
                        <div>
                          <span className="counter-number text-6xl md:text-8xl block">
                            {timeCounter.days.toLocaleString('pt-BR')}
                          </span>
                          <p className="counter-sublabel text-lg mt-2">dias</p>
                        </div>
                        
                        {/* Relógio em tempo real */}
                        <div className="flex justify-center items-center space-x-4 text-2xl md:text-3xl font-bold text-gray-700">
                          <div className="text-center">
                            <div className="digital-clock rounded-lg px-4 py-3">
                              <span className="font-mono">{String(timeCounter.hours).padStart(2, '0')}</span>
                            </div>
                            <p className="text-sm text-gray-500 mt-2">horas</p>
                          </div>
                          
                          <div className="text-pink-400 clock-separator text-4xl">:</div>
                          
                          <div className="text-center">
                            <div className="digital-clock rounded-lg px-4 py-3">
                              <span className="font-mono">{String(timeCounter.minutes).padStart(2, '0')}</span>
                            </div>
                            <p className="text-sm text-gray-500 mt-2">min</p>
                          </div>
                          
                          <div className="text-pink-400 clock-separator text-4xl">:</div>
                          
                          <div className="text-center">
                            <div className="digital-clock rounded-lg px-4 py-3">
                              <span className="font-mono">{String(timeCounter.seconds).padStart(2, '0')}</span>
                            </div>
                            <p className="text-sm text-gray-500 mt-2">seg</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.7 }}
                      className="space-y-4"
                    >
                      <p className="counter-sublabel text-xl">
                        dias de puro amor
                      </p>
                      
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
                    </motion.div>
                  </div>
                </div>
              </motion.div>

            {/* Texto romântico */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 0.8 }}
              className="text-center mb-12"
            >
              <div className="card-romantic p-8 max-w-3xl mx-auto">
                <div className="text-4xl mb-6">💝</div>
                <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed font-elegant italic relative">
                  <span className="text-pink-400 text-4xl absolute -top-2 -left-2">"</span>
                  {site.text}
                  <span className="text-pink-400 text-4xl absolute -bottom-6 -right-2">"</span>
                </blockquote>
              </div>
            </motion.div>

            {/* Botão de Compartilhamento */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.2, duration: 0.8 }}
              className="text-center mb-12"
            >
              <div className="max-w-sm mx-auto">
                <ShareButtons 
                  siteUrl={site.slug}
                  coupleName={site.coupleName}
                />
              </div>
            </motion.div>

            {/* Música */}
            {(youtubeVideoId || spotifyEmbedUrl) && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5, duration: 0.8 }}
                className="text-center mb-12"
              >
                <div className="card-romantic p-8">
                  {youtubeVideoId ? (
                    <YouTubePlayer videoId={youtubeVideoId} />
                  ) : spotifyEmbedUrl ? (
                    <div className="max-w-lg mx-auto">
                      <h3 className="text-2xl font-romantic text-gray-700 mb-6">
                        🎵 Nossa música especial
                      </h3>
                      <div className="rounded-2xl overflow-hidden shadow-lg bg-white">
                        <iframe
                          src={spotifyEmbedUrl}
                          width="100%"
                          height="200"
                          frameBorder="0"
                          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                          loading="lazy"
                          className="w-full"
                          title="Música do casal"
                        ></iframe>
                      </div>
                    </div>
                  ) : null}
                </div>
              </motion.div>
            )}

            {/* Mensagem final */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3, duration: 1 }}
              className="text-center"
            >
              <div className="card-romantic p-6 max-w-md mx-auto bg-white/10 backdrop-blur-lg border border-white/20">
                <p className="text-white text-lg font-romantic">
                  E assim nossa história continua... ✨
                </p>
                <div className="flex justify-center mt-4 space-x-2">
                  {[...Array(5)].map((_, i) => (
                    <span 
                      key={i} 
                      className="text-2xl animate-heart-beat"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    >
                      ❤️
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Footer discreto */}
        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4, duration: 1 }}
          className="relative z-10 py-8 text-center"
        >
          <p className="text-white/60 text-sm">
            Feito com ❤️ • 
            <a href="/" className="hover:text-white/80 ml-1">
              Crie o seu também
            </a>
          </p>
        </motion.footer>
      </main>
    </>
  )
}

export const getStaticPaths: GetStaticPaths = async () => {
  // Em produção, buscar apenas sites publicados e pagos
  const sites = await prisma.loveSite.findMany({
    where: {
      published: true,
      paid: true
    },
    select: {
      slug: true
    }
  })

  const paths = sites.map((site) => ({
    params: { slug: site.slug }
  }))

  return {
    paths,
    fallback: 'blocking' // Permite ISR para novos sites
  }
}

export const getStaticProps: GetStaticProps = async (context) => {
  const { slug } = context.params!

  if (!slug || typeof slug !== 'string') {
    return {
      notFound: true
    }
  }

  try {
    const site = await prisma.loveSite.findUnique({
      where: { 
        slug,
        published: true,
        paid: true
      }
    })

    if (!site) {
      return {
        notFound: true
      }
    }

    // Serializar as datas
    const serializedSite = {
      ...site,
      startDate: site.startDate.toISOString(),
      createdAt: site.createdAt.toISOString(),
      updatedAt: site.updatedAt.toISOString()
    }

    return {
      props: {
        site: serializedSite
      },
      revalidate: 60 * 60 * 24 // Revalidar a cada 24 horas
    }
  } catch (error) {
    console.error('Erro ao buscar site:', error)
    return {
      notFound: true
    }
  }
}
