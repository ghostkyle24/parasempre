import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  ShareIcon, 
  HeartIcon,
  LinkIcon,
  CheckIcon
} from '@heroicons/react/24/outline'

interface ShareButtonsProps {
  siteUrl: string
  coupleName: string
  className?: string
}

export default function ShareButtons({ siteUrl, coupleName, className = "" }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  const shareText = `💕 Olhem nosso site do amor! ${coupleName} ❤️`
  const fullUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/${siteUrl}`

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      // Fallback para navegadores mais antigos
      const textArea = document.createElement('textarea')
      textArea.value = fullUrl
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const shareToInstagram = () => {
    // Instagram Stories - abre o app se estiver no mobile
    if (/Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      // Tenta abrir o Instagram app
      window.open(`instagram://story-camera`, '_blank')
      // Copia o link automaticamente para colar
      handleCopyLink()
    } else {
      // Desktop - abre Instagram web
      window.open('https://www.instagram.com/stories/create/', '_blank')
      handleCopyLink()
    }
  }

  const shareToWhatsApp = () => {
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n\n${fullUrl}`)}`
    window.open(whatsappUrl, '_blank')
  }

  const shareToFacebook = () => {
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullUrl)}&quote=${encodeURIComponent(shareText)}`
    window.open(facebookUrl, '_blank')
  }

  const shareToTwitter = () => {
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(fullUrl)}`
    window.open(twitterUrl, '_blank')
  }

  return (
    <div className={`relative ${className}`}>
      {/* Botão principal */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-3 font-semibold"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <ShareIcon className="h-5 w-5 group-hover:animate-bounce" />
        <span>Compartilhar nosso amor</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-sm"
        >
          ❤️
        </motion.div>
      </motion.button>

      {/* Menu de opções */}
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.9 }}
        animate={{ 
          opacity: isOpen ? 1 : 0, 
          y: isOpen ? 0 : 10,
          scale: isOpen ? 1 : 0.9
        }}
        transition={{ duration: 0.3 }}
        className={`absolute top-16 left-0 right-0 bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-pink-200/50 p-4 ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div className="space-y-3">
          {/* Instagram Stories */}
          <motion.button
            onClick={shareToInstagram}
            className="w-full flex items-center gap-4 p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-300 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-xl">📷</span>
            </div>
            <div className="text-left">
              <div className="font-semibold">Instagram Stories</div>
              <div className="text-sm opacity-90">Compartilhe nos seus stories</div>
            </div>
            <div className="ml-auto group-hover:translate-x-1 transition-transform">
              →
            </div>
          </motion.button>

          {/* WhatsApp */}
          <motion.button
            onClick={shareToWhatsApp}
            className="w-full flex items-center gap-4 p-3 rounded-xl bg-green-500 text-white font-medium hover:bg-green-600 transition-all duration-300 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-xl">💬</span>
            </div>
            <div className="text-left">
              <div className="font-semibold">WhatsApp</div>
              <div className="text-sm opacity-90">Envie para amigos e família</div>
            </div>
            <div className="ml-auto group-hover:translate-x-1 transition-transform">
              →
            </div>
          </motion.button>

          {/* Facebook */}
          <motion.button
            onClick={shareToFacebook}
            className="w-full flex items-center gap-4 p-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all duration-300 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-xl">👍</span>
            </div>
            <div className="text-left">
              <div className="font-semibold">Facebook</div>
              <div className="text-sm opacity-90">Poste no seu feed</div>
            </div>
            <div className="ml-auto group-hover:translate-x-1 transition-transform">
              →
            </div>
          </motion.button>

          {/* Copiar Link */}
          <motion.button
            onClick={handleCopyLink}
            className="w-full flex items-center gap-4 p-3 rounded-xl bg-gray-600 text-white font-medium hover:bg-gray-700 transition-all duration-300 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              {copied ? (
                <CheckIcon className="h-5 w-5 text-green-400" />
              ) : (
                <LinkIcon className="h-5 w-5" />
              )}
            </div>
            <div className="text-left">
              <div className="font-semibold">
                {copied ? 'Link copiado!' : 'Copiar link'}
              </div>
              <div className="text-sm opacity-90">
                {copied ? 'Cole onde quiser ✨' : 'Para compartilhar em qualquer lugar'}
              </div>
            </div>
            <div className="ml-auto group-hover:translate-x-1 transition-transform">
              {copied ? '✅' : '📋'}
            </div>
          </motion.button>
        </div>

        {/* Dica para Instagram */}
        <div className="mt-4 p-3 bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl border border-pink-200/50">
          <div className="flex items-center gap-2 text-pink-600 font-medium text-sm">
            <span className="text-base">💡</span>
            <span>Dica para Instagram Stories:</span>
          </div>
          <p className="text-pink-700 text-sm mt-1">
            O link será copiado automaticamente! Cole na bio ou envie por DM para seus seguidores verem.
          </p>
        </div>
      </motion.div>

      {/* Overlay para fechar */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-[-1]" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  )
}
