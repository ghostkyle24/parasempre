import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { motion } from 'framer-motion'
import { useDropzone } from 'react-dropzone'
import { useForm } from 'react-hook-form'
import toast, { Toaster } from 'react-hot-toast'
import { 
  PhotoIcon, 
  MusicalNoteIcon, 
  HeartIcon,
  CalendarDaysIcon,
  ArrowLeftIcon,
  EyeIcon
} from '@heroicons/react/24/outline'

interface FormData {
  coupleName: string
  slug: string
  text: string
  musicUrl: string
  startDate: string
  email: string
}

export default function Criar() {
  const router = useRouter()
  const [imageFiles, setImageFiles] = useState<(File | null)[]>([null, null, null])
  const [imagePreviews, setImagePreviews] = useState<string[]>(['', '', ''])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>()
  
  const watchedValues = watch()

  // Função para criar dropzone para cada imagem
  const createDropzone = (index: number) => {
    return useDropzone({
      accept: {
        'image/*': ['.jpeg', '.jpg', '.png', '.webp']
      },
      maxFiles: 1,
      maxSize: 5 * 1024 * 1024, // 5MB
      onDrop: (acceptedFiles) => {
        const file = acceptedFiles[0]
        if (file) {
          const newFiles = [...imageFiles]
          const newPreviews = [...imagePreviews]
          
          newFiles[index] = file
          newPreviews[index] = URL.createObjectURL(file)
          
          setImageFiles(newFiles)
          setImagePreviews(newPreviews)
        }
      },
      onDropRejected: () => {
        toast.error('Por favor, selecione uma imagem válida (máx. 5MB)')
      }
    })
  }

  const dropzone1 = createDropzone(0)
  const dropzone2 = createDropzone(1)
  const dropzone3 = createDropzone(2)

  // Gerar slug automaticamente
  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remove acentos
      .replace(/[^a-z0-9]/g, '') // Remove caracteres especiais
      .substring(0, 20) // Limita a 20 caracteres
  }

  // Quando o nome do casal muda, gera slug automaticamente
  const handleCoupleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value
    const slug = generateSlug(name)
    setValue('slug', slug)
  }

  // Validar URL do YouTube/Spotify
  const validateMusicUrl = (url: string) => {
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/
    const spotifyRegex = /^(https?:\/\/)?(open\.)?spotify\.com\/.+/
    return youtubeRegex.test(url) || spotifyRegex.test(url) || url === ''
  }

  // Upload da imagem (simulado - pode integrar com Cloudinary)
  const uploadImage = async (file: File): Promise<string> => {
    // Por enquanto retorna uma URL fake
    // Em produção, integrar com Cloudinary ou similar
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('🔍 Upload - Original filename:', file.name)
        
        // Gerar uma imagem placeholder usando canvas (data URL)
        const canvas = document.createElement('canvas')
        canvas.width = 400
        canvas.height = 600
        const ctx = canvas.getContext('2d')!
        
        // Gradiente rosa romântico
        const gradient = ctx.createLinearGradient(0, 0, 0, 600)
        gradient.addColorStop(0, '#fdf2f8') // rosa claro
        gradient.addColorStop(0.5, '#fbcfe8') // rosa médio
        gradient.addColorStop(1, '#ec4899') // rosa forte
        
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, 400, 600)
        
        // Adicionar coração no centro
        ctx.fillStyle = '#ffffff'
        ctx.font = 'bold 48px Arial'
        ctx.textAlign = 'center'
        ctx.fillText('💕', 200, 300)
        
        // Adicionar texto
        ctx.fillStyle = '#831843'
        ctx.font = 'bold 20px Arial'
        ctx.fillText('Foto do Casal', 200, 350)
        ctx.font = '16px Arial'
        ctx.fillText(file.name.substring(0, 20), 200, 380)
        
        // Converter para data URL
        const dataUrl = canvas.toDataURL('image/png')
        console.log('✅ Upload - Generated placeholder image')
        
        resolve(dataUrl)
      }, 1000)
    })
  }

  const onSubmit = async (data: FormData) => {
    console.log('🔍 Form - Submit started with data:', data)
    console.log('🔍 Form - Image files:', imageFiles)
    console.log('🔍 Form - Image previews:', imagePreviews)

    if (!imageFiles[0]) {
      console.error('❌ Form - No image file found')
      toast.error('Por favor, adicione pelo menos uma foto do casal')
      return
    }

    setIsSubmitting(true)
    
    try {
      console.log('🔍 Form - Starting image uploads...')
      // Upload das imagens
      const imageUrl1 = await uploadImage(imageFiles[0])
      const imageUrl2 = imageFiles[1] ? await uploadImage(imageFiles[1]) : null
      const imageUrl3 = imageFiles[2] ? await uploadImage(imageFiles[2]) : null

      console.log('🔍 Form - Images uploaded:', {
        imageUrl1,
        imageUrl2,
        imageUrl3
      })
      
      // Criar o site no banco
      const response = await fetch('/api/create-site', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          imageUrl1,
          imageUrl2,
          imageUrl3
        }),
      })

      if (!response.ok) {
        throw new Error('Erro ao criar o site')
      }

      const result = await response.json()
      
      // Redirecionar para preview com dados
      router.push({
        pathname: '/preview',
        query: { siteId: result.id }
      })
      
    } catch (error) {
      console.error('Erro:', error)
      toast.error('Ops! Algo deu errado. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Head>
        <title>Criar Site do Amor ❤️ - Meu Site do Amor</title>
        <meta name="description" content="Crie seu site romântico personalizado" />
      </Head>

      <Toaster position="top-center" />

      {/* Corações flutuando sutilmente */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-300/15"
            style={{
              left: `${Math.random() * 100}%`,
              fontSize: `${16 + Math.random() * 16}px`
            }}
            initial={{ 
              y: '110vh',
              rotate: 0,
              opacity: 0
            }}
            animate={{ 
              y: '-10vh',
              rotate: [0, 15, -15, 0],
              opacity: [0, 0.2, 0.15, 0]
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: i * 3,
              ease: "linear"
            }}
          >
            {['💕', '💖', '💗', '❤️'][i % 4]}
          </motion.div>
        ))}
      </div>

      <main className="min-h-screen gradient-romantic py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <Link href="/" className="inline-flex items-center text-white/80 hover:text-white mb-4">
              <ArrowLeftIcon className="w-5 h-5 mr-2" />
              Voltar
            </Link>
            <h1 className="text-4xl md:text-5xl font-romantic text-white mb-4">
              Crie seu site do amor ✨
            </h1>
            <p className="text-xl text-white/90">
              Preencha os dados com carinho para criar algo único
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Formulário */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="card-romantic p-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Upload de Imagens */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-3">
                      <PhotoIcon className="w-5 h-5 inline mr-2" />
                      Fotos do Casal (até 3 fotos)
                    </label>
                    <p className="text-sm text-gray-500 mb-4">
                      Primeira foto é obrigatória. Adicione até 3 fotos lindas do casal! 📸
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[0, 1, 2].map((index) => {
                        const dropzone = index === 0 ? dropzone1 : index === 1 ? dropzone2 : dropzone3
                        const preview = imagePreviews[index]
                        const isRequired = index === 0
                        
                        return (
                          <div key={index}>
                            <p className="text-sm font-medium text-gray-600 mb-2">
                              Foto {index + 1} {isRequired && '*'}
                            </p>
                            <div 
                              {...dropzone.getRootProps()} 
                              className={`upload-zone h-40 ${!isRequired ? 'opacity-90' : ''}`}
                            >
                              <input {...dropzone.getInputProps()} />
                              {preview ? (
                                <div className="space-y-2">
                                  <div className="w-24 h-32 rounded-2xl overflow-hidden mx-auto shadow-lg border-2 border-white">
                                    <img 
                                      src={preview} 
                                      alt={`Preview ${index + 1}`} 
                                      className="w-full h-full object-cover object-center"
                                    />
                                  </div>
                                  <p className="text-xs text-gray-600">
                                    Clique para trocar
                                  </p>
                                </div>
                              ) : (
                                <div className="space-y-2">
                                  <PhotoIcon className="w-12 h-12 text-pink-400 mx-auto" />
                                  <div>
                                    <p className="text-sm font-medium text-gray-700">
                                      {dropzone.isDragActive ? 'Solte aqui' : (isRequired ? 'Foto principal' : 'Foto extra')}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                      PNG, JPG (máx. 5MB)
                                    </p>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Nome do Casal */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-3">
                      <HeartIcon className="w-5 h-5 inline mr-2" />
                      Nome do Casal *
                    </label>
                    <input
                      {...register('coupleName', { 
                        required: 'Nome do casal é obrigatório',
                        minLength: { value: 2, message: 'Mínimo 2 caracteres' }
                      })}
                      onChange={handleCoupleNameChange}
                      placeholder="Ex: João & Maria"
                      className="input-romantic"
                    />
                    {errors.coupleName && (
                      <p className="text-red-500 text-sm mt-1">{errors.coupleName.message}</p>
                    )}
                  </div>

                  {/* Slug personalizado */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-3">
                      Link personalizado *
                    </label>
                    <div className="flex items-center">
                      <input
                        {...register('slug', { 
                          required: 'Link é obrigatório',
                          pattern: {
                            value: /^[a-z0-9]+$/,
                            message: 'Apenas letras minúsculas e números'
                          }
                        })}
                        placeholder="joaoemaria"
                        className="input-romantic flex-1"
                      />
                      <span className="text-gray-500 text-sm ml-2">.vercel.app</span>
                    </div>
                    {errors.slug && (
                      <p className="text-red-500 text-sm mt-1">{errors.slug.message}</p>
                    )}
                  </div>

                  {/* Data do namoro */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-3">
                      <CalendarDaysIcon className="w-5 h-5 inline mr-2" />
                      Quando começou o namoro? *
                    </label>
                    <input
                      type="date"
                      {...register('startDate', { required: 'Data é obrigatória' })}
                      className="input-romantic"
                    />
                    {errors.startDate && (
                      <p className="text-red-500 text-sm mt-1">{errors.startDate.message}</p>
                    )}
                  </div>

                  {/* URL da música */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-3">
                      <MusicalNoteIcon className="w-5 h-5 inline mr-2" />
                      Música especial (YouTube ou Spotify)
                    </label>
                    <input
                      {...register('musicUrl', {
                        validate: value => validateMusicUrl(value) || 'URL inválida do YouTube ou Spotify'
                      })}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="input-romantic"
                    />
                    {errors.musicUrl && (
                      <p className="text-red-500 text-sm mt-1">{errors.musicUrl.message}</p>
                    )}
                    <p className="text-xs text-gray-500 mt-1">
                      Cole o link da música que marca a história de vocês
                    </p>
                  </div>

                  {/* Texto romântico */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-3">
                      Mensagem de amor *
                    </label>
                    <textarea
                      {...register('text', { 
                        required: 'Mensagem é obrigatória',
                        minLength: { value: 10, message: 'Mínimo 10 caracteres' }
                      })}
                      rows={4}
                      placeholder="Escreva uma mensagem romântica para seu amor..."
                      className="input-romantic resize-none"
                    />
                    {errors.text && (
                      <p className="text-red-500 text-sm mt-1">{errors.text.message}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-3">
                      Seu email *
                    </label>
                    <input
                      type="email"
                      {...register('email', { 
                        required: 'Email é obrigatório',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Email inválido'
                        }
                      })}
                      placeholder="seu@email.com"
                      className="input-romantic"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                    )}
                    <p className="text-xs text-gray-500 mt-1">
                      Para enviarmos o link do seu site
                    </p>
                  </div>

                  {/* Botão submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-romantic disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center">
                        <div className="loading-heart mr-2">
                          <div></div>
                          <div></div>
                          <div></div>
                        </div>
                        Criando com amor...
                      </div>
                    ) : (
                      <>
                        <EyeIcon className="w-5 h-5 inline mr-2" />
                        Ver prévia do site
                      </>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Preview ao vivo */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="card-romantic p-8 sticky top-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center">
                  ✨ Prévia do seu site
                </h3>
                
                <div className="space-y-6">
                  {/* Fotos preview */}
                  <div className="text-center">
                    <div className="flex justify-center space-x-2 overflow-x-auto pb-2">
                      {imagePreviews.map((preview, index) => (
                        <div key={index} className="flex-shrink-0">
                          {preview ? (
                            <div className="w-24 h-32 rounded-2xl overflow-hidden shadow-lg border-2 border-pink-200">
                              <img 
                                src={preview} 
                                alt={`Preview ${index + 1}`} 
                                className="w-full h-full object-cover object-center"
                              />
                            </div>
                          ) : index === 0 ? (
                            <div className="w-24 h-32 bg-gray-200 rounded-2xl flex items-center justify-center border-2 border-gray-300">
                              <PhotoIcon className="w-8 h-8 text-gray-400" />
                            </div>
                          ) : null}
                        </div>
                      ))}
                    </div>
                    {imagePreviews.filter(p => p).length > 1 && (
                      <p className="text-xs text-gray-500 mt-2">
                        {imagePreviews.filter(p => p).length} fotos adicionadas
                      </p>
                    )}
                  </div>

                  {/* Nome do casal */}
                  <div className="text-center">
                    <h2 className="text-2xl font-romantic text-gray-800">
                      {watchedValues.coupleName || 'Nome do Casal'} ❤️
                    </h2>
                  </div>

                  {/* Texto */}
                  <div className="text-center px-4">
                    <p className="text-gray-600 italic">
                      "{watchedValues.text || 'Sua mensagem de amor aparecerá aqui...'}"
                    </p>
                  </div>

                  {/* Contador */}
                  {watchedValues.startDate && (
                    <div className="counter-container">
                      <div className="text-center">
                        <p className="counter-label text-base mb-3">Juntos há</p>
                        <p className="counter-number text-4xl block mb-3">
                          {Math.floor((new Date().getTime() - new Date(watchedValues.startDate).getTime()) / (1000 * 60 * 60 * 24)).toLocaleString('pt-BR')}
                        </p>
                        <div className="space-y-2">
                          <p className="counter-sublabel text-base">dias de puro amor</p>
                          <p className="counter-date text-sm">
                            Desde {(() => {
                              // Parse correto da data evitando problemas de fuso horário
                              const [year, month, day] = watchedValues.startDate.split('-')
                              const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day))
                              return date.toLocaleDateString('pt-BR', { 
                                day: 'numeric', 
                                month: 'long', 
                                year: 'numeric' 
                              })
                            })()}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Música */}
                  {watchedValues.musicUrl && (
                    <div className="text-center">
                      <div className="flex items-center justify-center text-pink-500">
                        <MusicalNoteIcon className="w-5 h-5 mr-2" />
                        <span className="text-sm">Música especial</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </>
  )
}
