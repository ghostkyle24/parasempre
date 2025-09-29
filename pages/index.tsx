import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { 
  HeartIcon, 
  SparklesIcon, 
  MusicalNoteIcon, 
  CalendarDaysIcon,
  PhotoIcon,
  QrCodeIcon,
  GlobeAltIcon,
  CheckCircleIcon,
  StarIcon,
  ChevronDownIcon
} from '@heroicons/react/24/solid'
import TestimonialCarousel from '../components/TestimonialCarousel'

export default function Home() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [currentDate, setCurrentDate] = useState('')

  useEffect(() => {
    // Atualizar data atual em português
    const updateDate = () => {
      const now = new Date()
      const day = now.getDate().toString().padStart(2, '0')
      const month = (now.getMonth() + 1).toString().padStart(2, '0')
      const year = now.getFullYear()
      setCurrentDate(`${day}/${month}/${year}`)
    }
    
    updateDate()
    // Atualizar a cada hora para garantir que sempre esteja atualizado
    const interval = setInterval(updateDate, 3600000)
    
    return () => clearInterval(interval)
  }, [])

  const testimonials = [
    {
      names: "Mariana e João",
      time: "1 mês atrás",
      text: "Adorei a experiência! Pude criar uma página especial para o João com nossas fotos favoritas, uma playlist personalizada e um texto que representa nossa história. Ele ficou super emocionado quando viu!",
      avatar: "/1.webp"
    },
    {
      names: "Ana e Pedro", 
      time: "2 dias atrás",
      text: "Com a Rubell, pude expressar meu amor de um jeito totalmente diferente. Adorei criar uma página só para nós dois.",
      avatar: "/2.webp"
    },
    {
      names: "Lucas e Carol",
      time: "3 meses atrás", 
      text: "Montei uma página surpresa para a Carol, com nossas fotos de viagem e uma mensagem sincera. Ela adorou! Com certeza vou usar de novo.",
      avatar: "/3.webp"
    },
    {
      names: "Camila e Felipe",
      time: "4 meses atrás",
      text: "A interface é simples e criar uma página com nossas fotos e músicas favoritas foi super especial!",
      avatar: "/4.webp"
    },
    {
      names: "Clara e Rafael", 
      time: "2 meses atrás",
      text: "A plataforma é muito intuitiva e fácil de usar. Conseguimos montar um presente digital perfeito com músicas que marcaram nossa relação.",
      avatar: "/5.webp"
    },
    {
      names: "Vanessa e Ricardo",
      time: "1 semana atrás",
      text: "Rubell tornou nosso relacionamento ainda mais especial. Ele amou a surpresa cheia de memórias.",
      avatar: "/1.webp"
    },
    {
      names: "Bia e Henrique",
      time: "1 ano atrás",
      text: "A página ficou incrível e personalizada! Ele não esperava por algo tão emocionante.",
      avatar: "/2.webp"
    },
    {
      names: "Carla e Bruno",
      time: "4 meses atrás",
      text: "Comemoramos nosso primeiro ano juntos de uma forma muito especial. A página personalizada foi o presente perfeito!",
      avatar: "/3.webp"
    },
    {
      names: "Larissa e Tiago",
      time: "9 meses atrás",
      text: "Ele não esperava por uma surpresa tão personalizada. Foi emocionante montar essa página com tudo o que amamos.",
      avatar: "/4.webp"
    }
  ]

  const faqs = [
    {
      question: "O que é a Rubell?",
      answer: "A Rubell é uma plataforma que permite criar páginas românticas personalizadas para pessoas especiais, com fotos, música, contador de tempo e muito mais."
    },
    {
      question: "Como posso criar uma página personalizada na Rubell?",
      answer: "O processo é simples: preencha o formulário com os dados do casal, faça o upload das fotos, adicione a URL da música, escreva um texto romântico e a data de início do relacionamento. Em seguida, visualize a prévia e finalize o pagamento."
    },
    {
      question: "O que está incluído na minha página?",
      answer: "Sua página inclui: até 3 fotos, texto romântico personalizado, música do YouTube/Spotify, contador de tempo em tempo real, design responsivo e URL personalizada."
    },
    {
      question: "Como recebo minha página após o pagamento?",
      answer: "Após confirmar o pagamento, sua página é publicada automaticamente e você recebe o link por email para compartilhar com quem você ama."
    },
    {
      question: "A página tem validade?",
      answer: "Não! Por apenas R$ 14,90 sua página fica online para sempre. É um pagamento único e sua declaração de amor não tem prazo de validade."
    },
    {
      question: "Quanto tempo leva para minha página ficar pronta?",
      answer: "Assim que o pagamento é confirmado, sua página é publicada instantaneamente! Geralmente leva apenas alguns minutos."
    }
  ]

  return (
    <>
      <Head>
        <title>Rubell ❤️ - Declare seu amor com uma página personalizada</title>
        <meta name="description" content="Crie uma página romântica personalizada para quem você ama. Fotos, música especial e contador de tempo juntos. Apenas R$ 14,90!" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Barra de promoção fixa no topo */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-pink-500 via-purple-500 to-rose-500 text-white py-3 px-4 shadow-lg">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-6xl mx-auto text-center"
        >
          <div className="flex items-center justify-center gap-2 text-sm md:text-base font-semibold">
            <motion.span
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ✨
            </motion.span>
            <span className="hidden sm:inline">Apenas hoje</span>
            <span className="font-bold text-yellow-300">{currentDate}</span>
            <span>-</span>
            <span className="bg-white/20 px-2 py-1 rounded-full text-xs md:text-sm font-bold">
              Todos os planos com 50% de desconto
            </span>
            <span className="text-yellow-300 font-bold">aproveite!</span>
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎉
            </motion.span>
          </div>
        </motion.div>
      </div>

      {/* Corações flutuando sutilmente */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-300/20"
            style={{
              left: `${Math.random() * 100}%`,
              fontSize: `${20 + Math.random() * 20}px`
            }}
            initial={{ 
              y: '110vh',
              rotate: 0,
              opacity: 0
            }}
            animate={{ 
              y: '-10vh',
              rotate: [0, 10, -10, 0],
              opacity: [0, 0.3, 0.2, 0]
            }}
            transition={{
              duration: 12 + Math.random() * 8,
              repeat: Infinity,
              delay: i * 2,
              ease: "linear"
            }}
          >
            {['💕', '💖', '💗', '❤️', '🤍'][i % 5]}
          </motion.div>
        ))}
      </div>

      <main className="min-h-screen gradient-romantic relative overflow-hidden">
        {/* Elementos decorativos de fundo */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Círculos gradientes flutuantes */}
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-r from-pink-300/20 to-purple-300/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-gradient-to-l from-rose-300/25 to-pink-300/25 rounded-full blur-2xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 -left-20 w-40 h-40 bg-gradient-to-br from-purple-300/30 to-pink-300/30 rounded-full blur-xl animate-pulse delay-2000"></div>
          <div className="absolute bottom-20 -right-10 w-32 h-32 bg-gradient-to-tl from-rose-300/20 to-purple-300/20 rounded-full blur-lg animate-pulse delay-3000"></div>
          
          {/* Linhas decorativas */}
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-pink-300/30 to-transparent"></div>
          <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-300/20 to-transparent"></div>
          
          {/* Partículas brilhantes */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/40 rounded-full animate-twinkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>
        {/* Hero Section */}
        <section className="relative pt-32 pb-32 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <p className="text-pink-200 text-lg font-medium">
                Vamos começar? 💕
              </p>
              
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                <span className="text-gradient-animated">Declare seu amor</span>
                <span className="block text-white">
                  para alguém especial
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-pink-100 max-w-4xl mx-auto leading-relaxed">
                Crie uma página personalizada para quem você ama e surpreenda a pessoa 
                com uma declaração especial que ficará para sempre.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
                <Link href="/criar">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative bg-gradient-to-r from-white via-pink-50 to-white text-transparent bg-clip-text px-8 py-4 rounded-full text-lg font-bold shadow-2xl hover:shadow-pink-500/25 transition-all duration-300 overflow-hidden group"
                    style={{ 
                      background: 'linear-gradient(135deg, #ffffff 0%, #fdf2f8 50%, #ffffff 100%)',
                      color: '#ec4899'
                    }}
                  >
                    {/* Anel de brilho */}
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full blur-md opacity-0 group-hover:opacity-30 transition-opacity duration-300 -z-10"></div>
                    
                    {/* Efeito shimmer */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 group-hover:animate-shimmer"></div>
                    
                    <span className="relative z-10 flex items-center gap-2">
                      ✨ Criar minha página
                    </span>
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            {/* Mockup Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-20"
            >
              <div className="flex justify-center items-center gap-6 flex-wrap mb-8">
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.div 
                    key={i} 
                    className="relative group cursor-pointer"
                    whileHover={{ scale: 1.1, y: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Anel gradiente externo */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-pink-400 via-purple-400 to-rose-400 rounded-full blur-sm opacity-75 group-hover:opacity-100 group-hover:blur-md transition-all duration-300"></div>
                    
                    {/* Container da imagem */}
                    <div className="relative w-20 h-20 bg-gradient-to-br from-pink-300 via-rose-300 to-purple-300 rounded-full p-1 shadow-2xl">
                      <div className="w-full h-full rounded-full overflow-hidden bg-white shadow-inner">
                        <img 
                          src={`/${i}.webp`}
                          alt={`Casal ${i}`}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                    </div>

                    {/* Partículas flutuantes */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute -top-2 -right-2 w-3 h-3 bg-pink-400 rounded-full animate-ping"></div>
                      <div className="absolute -bottom-2 -left-2 w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                      <div className="absolute top-0 left-0 w-1 h-1 bg-rose-300 rounded-full animate-bounce"></div>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <p className="text-pink-200 text-lg mb-8">
                ✨ Mais de <span className="font-bold text-white">40.325</span> usuários satisfeitos
              </p>

              {/* Main Mockup */}
              <div className="relative max-w-sm mx-auto group">
                {/* Anel de luz externa */}
                <div className="absolute -inset-4 bg-gradient-to-r from-pink-400 via-purple-400 via-rose-400 to-pink-400 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 animate-pulse"></div>
                
                {/* Container principal */}
                <div className="relative bg-gradient-to-br from-white/20 via-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/30 shadow-2xl hover:shadow-pink-500/20 transition-all duration-500">
                  {/* Reflexos internos */}
                  <div className="absolute top-2 left-2 right-2 h-8 bg-gradient-to-r from-white/20 to-transparent rounded-t-2xl"></div>
                  
                  <div className="bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 rounded-2xl p-6 space-y-4 relative overflow-hidden">
                    {/* Brilho sutil de fundo */}
                    <div className="absolute inset-0 bg-gradient-to-br from-pink-100/50 via-transparent to-purple-100/30 rounded-2xl"></div>
                    
                    <div className="relative w-64 h-80 md:w-72 md:h-[22rem] mx-auto bg-gradient-to-br from-pink-200 via-rose-200 to-purple-200 rounded-3xl shadow-xl flex items-center justify-center overflow-hidden">
                      {/* Animação de brilho */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -skew-x-12 animate-shimmer"></div>
                      
                      <div className="text-center text-pink-600 relative z-10">
                        <HeartIcon className="h-16 w-16 mx-auto mb-4 animate-pulse text-pink-500" />
                        <p className="font-medium bg-white/80 px-3 py-1 rounded-full text-sm">Foto do Casal</p>
                      </div>
                    </div>
                    
                    <div className="text-center space-y-3 relative">
                      <h3 className="text-lg font-bold text-gray-800 flex items-center justify-center gap-2">
                        João & Maria 
                        <motion.span 
                          animate={{ scale: [1, 1.2, 1] }} 
                          transition={{ duration: 2, repeat: Infinity }}
                          className="text-red-500"
                        >
                          ❤️
                        </motion.span>
                      </h3>
                      
                      <div className="counter-container bg-gradient-to-r from-pink-100/50 to-purple-100/50 rounded-xl p-4 backdrop-blur-sm border border-pink-200/30">
                        <p className="counter-label">Juntos há</p>
                        <div className="counter-number bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">1.347</div>
                        <p className="counter-sublabel">dias de puro amor ✨</p>
                        <p className="counter-date">Desde 18 de janeiro de 2022</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Como Funciona Section */}
        <section className="py-20 px-4 bg-white/5 backdrop-blur-lg relative overflow-hidden">
          {/* Elementos decorativos de fundo */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-pink-300/10 to-purple-300/10 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-to-l from-rose-300/15 to-pink-300/15 rounded-full blur-2xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-gradient-to-br from-purple-300/20 to-pink-300/20 rounded-full blur-lg animate-pulse delay-2000"></div>
          </div>

          <div className="max-w-6xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="text-gradient-animated">Como funciona?</span>
              </h2>
              <p className="text-2xl md:text-3xl text-white font-semibold mb-6">
                Crie sua página em poucos passos
              </p>
              <p className="text-xl text-pink-100 max-w-4xl mx-auto leading-relaxed">
                Personalize uma página especial para surpreender alguém querido. O processo é simples e rápido.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
              {[
                {
                  number: "1",
                  title: "Personalize",
                  description: "Personalize sua página com fotos, mensagens, efeitos especiais e muito mais.",
                  icon: <PhotoIcon className="h-8 w-8" />,
                  color: "from-pink-400 to-rose-400",
                  bgColor: "from-pink-500/20 to-rose-500/20"
                },
                {
                  number: "2", 
                  title: "Faça o pagamento",
                  description: "Escolha seu plano preferido e faça o pagamento de forma rápida e segura.",
                  icon: <CheckCircleIcon className="h-8 w-8" />,
                  color: "from-purple-400 to-pink-400",
                  bgColor: "from-purple-500/20 to-pink-500/20"
                },
                {
                  number: "3",
                  title: "Receba seu acesso", 
                  description: "Você receberá por email um QR code e link para acessar sua página.",
                  icon: <QrCodeIcon className="h-8 w-8" />,
                  color: "from-rose-400 to-purple-400",
                  bgColor: "from-rose-500/20 to-purple-500/20"
                },
                {
                  number: "4",
                  title: "Compartilhe o amor",
                  description: "Compartilhe a página com a pessoa amada e surpreenda-a de forma especial.",
                  icon: <HeartIcon className="h-8 w-8" />,
                  color: "from-pink-400 to-purple-400",
                  bgColor: "from-pink-500/20 to-purple-500/20"
                }
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  className="relative group"
                >
                  {/* Card principal */}
                  <div className={`glass-card glow-hover rounded-3xl p-8 text-center relative overflow-hidden bg-gradient-to-br ${step.bgColor} border border-white/20`}>
                    {/* Brilho sutil de fundo */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5 rounded-3xl"></div>
                    
                    {/* Número com gradiente */}
                    <div className="relative mb-6">
                      <div className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-white text-2xl font-bold shadow-2xl group-hover:scale-110 transition-transform duration-300`}>
                        {step.number}
                      </div>
                      {/* Anel de brilho */}
                      <div className={`absolute inset-0 w-20 h-20 mx-auto rounded-full bg-gradient-to-r ${step.color} blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300`}></div>
                    </div>

                    {/* Ícone */}
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${step.color} text-white mb-4 group-hover:scale-105 transition-transform duration-300 shadow-lg`}>
                      {step.icon}
                    </div>

                    {/* Texto */}
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-pink-100 transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-pink-100 leading-relaxed">
                      {step.description}
                    </p>

                    {/* Partículas decorativas */}
                    <div className="absolute top-4 right-4 w-2 h-2 bg-white/30 rounded-full animate-ping"></div>
                    <div className="absolute bottom-4 left-4 w-1 h-1 bg-pink-300/50 rounded-full animate-pulse"></div>
                  </div>

                  {/* Linha conectora (apenas para desktop) */}
                  {index < 3 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-pink-300/50 to-purple-300/50 transform -translate-y-1/2"></div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Seção final melhorada */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="relative inline-block mb-8">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                  Uma declaração de amor que ficará
                </h3>
                <p className="text-3xl md:text-4xl font-bold text-gradient-animated">
                  para sempre
                </p>
                <motion.span 
                  animate={{ scale: [1, 1.2, 1] }} 
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-4xl ml-2"
                >
                  ❤️
                </motion.span>
              </div>
              
              {/* Mockup melhorado */}
              <div className="relative max-w-lg mx-auto group">
                {/* Anel de luz externa */}
                <div className="absolute -inset-4 bg-gradient-to-r from-pink-400 via-purple-400 to-rose-400 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 animate-pulse"></div>
                
                {/* Container principal */}
                <div className="relative bg-gradient-to-br from-white/20 via-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/30 shadow-2xl hover:shadow-pink-500/20 transition-all duration-500">
                  <div className="bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 rounded-2xl p-6 h-64 flex items-center justify-center relative overflow-hidden">
                    {/* Brilho animado */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent -skew-x-12 animate-shimmer"></div>
                    
                    <div className="text-center text-pink-600 relative z-10">
                      <SparklesIcon className="h-16 w-16 mx-auto mb-4 animate-pulse text-pink-500" />
                      <p className="font-bold text-xl bg-white/80 px-4 py-2 rounded-full">
                        Exemplo da página
                      </p>
                      <p className="text-sm text-pink-500 mt-2">
                        ✨ Site personalizado e único
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Recursos Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Recursos Exclusivos
              </h2>
              <p className="text-xl text-pink-100">
                Nossa plataforma oferece recursos incríveis para você criar a página personalizada perfeita
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <CalendarDaysIcon className="h-8 w-8" />,
                  title: "Contador de tempo",
                  description: "Mostre há quanto tempo vocês estão juntos com um contador em tempo real."
                },
                {
                  icon: <SparklesIcon className="h-8 w-8" />,
                  title: "Animações de fundo",
                  description: "Escolha entre várias animações de fundo para personalizar a página."
                },
                {
                  icon: <MusicalNoteIcon className="h-8 w-8" />,
                  title: "Música dedicada",
                  description: "Dedique uma música especial. A música será reproduzida automaticamente na página."
                },
                {
                  icon: <GlobeAltIcon className="h-8 w-8" />,
                  title: "Em todo lugar",
                  description: "Crie sua página e compartilhe de qualquer lugar do mundo. Aceitamos pagamentos internacionais."
                },
                {
                  icon: <QrCodeIcon className="h-8 w-8" />,
                  title: "QR Code exclusivo",
                  description: "Crie um QR Code exclusivo para sua página. O QR Code será gerado automaticamente."
                },
                {
                  icon: <HeartIcon className="h-8 w-8" />,
                  title: "URL personalizada",
                  description: "Crie uma URL personalizada para sua página. A URL será gerada automaticamente."
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-card glow-hover rounded-2xl p-6"
                >
                  <div className="bg-pink-500 rounded-full w-16 h-16 flex items-center justify-center mb-4 text-white">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-pink-100">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-white/5 backdrop-blur-lg overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Avaliações
              </h2>
              <p className="text-xl text-pink-100">
                O que nossos clientes estão dizendo sobre a Rubell
              </p>
              <p className="text-pink-200 mt-2">
                Avaliações de clientes que já utilizaram nossos serviços e tiveram uma experiência incrível.
              </p>
            </motion.div>
          </div>

          <TestimonialCarousel testimonials={testimonials} />
        </section>

        {/* Pricing Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Nossos Planos
              </h2>
              <p className="text-xl text-pink-100">
                Escolha o plano ideal para sua página personalizada
              </p>
            </motion.div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 text-center relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                  Recomendado
                </span>
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-2">Para sempre</h3>
              <p className="text-pink-200 mb-6">Esse plano é vitalício, não precisa renovar.</p>
              
              <div className="text-center mb-8">
                <div className="text-5xl font-bold text-white mb-2">
                  <span className="line-through text-2xl text-pink-300 mr-2">R$ 29,90</span>
                  R$ 14,90
                </div>
                <p className="text-pink-200">pagamento único</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4 text-left mb-8">
                {[
                  "Texto dedicado personalizado",
                  "Contador em tempo real", 
                  "Data de início do relacionamento",
                  "QR Code exclusivo",
                  "Máximo de 3 imagens",
                  "Música do YouTube/Spotify",
                  "Fundo dinâmico romântico",
                  "Animações exclusivas de corações",
                  "URL personalizada",
                  "Suporte 24 horas"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 text-pink-100">
                    <CheckCircleIcon className="h-5 w-5 text-green-400 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <Link href="/criar">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-4 rounded-full text-xl font-bold shadow-2xl hover:shadow-pink-500/25 transition-all duration-300"
                >
                  Criar minha página
                </motion.button>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 px-4 bg-white/5 backdrop-blur-lg">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                F.A.Q
              </h2>
              <p className="text-xl text-pink-100 mb-4">
                Perguntas Frequentes
              </p>
              <p className="text-pink-200">
                Aqui estão algumas perguntas frequentes para ajudar você a entender melhor a Rubell. 
                Caso tenha alguma dúvida, entre em contato conosco.
              </p>
            </motion.div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full px-6 py-4 text-left flex justify-between items-center text-white hover:bg-white/5 transition-colors"
                  >
                    <span className="font-semibold">{faq.question}</span>
                    <ChevronDownIcon 
                      className={`h-5 w-5 transition-transform ${
                        expandedFaq === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {expandedFaq === index && (
                    <div className="px-6 pb-4 text-pink-100">
                      {faq.answer}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Declare seu amor
              </h2>
              <p className="text-2xl text-pink-200">
                de forma única
              </p>
              
              <p className="text-xl text-pink-100 max-w-3xl mx-auto">
                Crie uma página personalizada para quem você ama e surpreenda a pessoa 
                com uma declaração especial que ficará para sempre.
              </p>

              <Link href="/criar">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-pink-600 px-12 py-5 rounded-full text-xl font-bold shadow-2xl hover:shadow-xl transition-all duration-300"
                >
                  Criar minha página
                </motion.button>
              </Link>
              
              <div className="flex justify-center items-center gap-4 flex-wrap pt-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.div 
                    key={i} 
                    className="relative group"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Anel gradiente menor */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full blur-sm opacity-60 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <div className="relative w-14 h-14 bg-gradient-to-br from-pink-200 to-rose-200 rounded-full p-0.5 shadow-xl">
                      <div className="w-full h-full rounded-full overflow-hidden bg-white">
                        <img 
                          src={`/${i}.webp`}
                          alt={`Casal ${i}`}
                          className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-300"
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <p className="text-pink-200 text-lg">
                ✨ Mais de <span className="font-bold text-white">40.325</span> usuários satisfeitos
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black/20 backdrop-blur-lg py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-white/80">
            Feito com muito ❤️ para casais apaixonados
          </p>
          <p className="text-white/60 text-sm mt-2">
            © 2024 Rubell. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </>
  )
}