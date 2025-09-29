import { motion } from 'framer-motion'
import { StarIcon } from '@heroicons/react/24/solid'

interface Testimonial {
  names: string
  time: string
  text: string
  avatar: string
}

interface TestimonialCarouselProps {
  testimonials: Testimonial[]
}

export default function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  // Duplicar os depoimentos várias vezes para criar loop infinito
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials, ...testimonials]

  return (
    <div className="space-y-8 overflow-hidden relative -mx-4 md:-mx-6 lg:-mx-8">
      
      {/* Primeira linha - movimento para esquerda */}
      <div className="relative">
        <motion.div
          className="flex gap-6 pl-4 md:pl-6 lg:pl-8"
          animate={{
            x: [0, -2880] // 320px (width) * 9 cards = 2880px
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {duplicatedTestimonials.map((testimonial, index) => (
            <div
              key={`top-${index}`}
              className="flex-shrink-0 w-80 glass-card glow-hover rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-12 h-12 group">
                  {/* Anel gradiente */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full blur-sm opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Container da imagem */}
                  <div className="relative w-12 h-12 bg-gradient-to-br from-pink-300 to-purple-300 rounded-full p-0.5 shadow-lg">
                    <div className="w-full h-full rounded-full overflow-hidden bg-white">
                      <img 
                        src={testimonial.avatar}
                        alt={testimonial.names}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-white font-semibold">{testimonial.names}</h4>
                  <p className="text-pink-200 text-sm">{testimonial.time}</p>
                </div>
              </div>
              <p className="text-pink-100 italic text-sm leading-relaxed">"{testimonial.text}"</p>
              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Segunda linha - movimento para direita */}
      <div className="relative">
        <motion.div
          className="flex gap-6 pl-4 md:pl-6 lg:pl-8"
          animate={{
            x: [-2880, 0] // Movimento contrário
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          {duplicatedTestimonials.map((testimonial, index) => (
            <div
              key={`bottom-${index}`}
              className="flex-shrink-0 w-80 glass-card glow-hover rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-12 h-12 group">
                  {/* Anel gradiente */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-sm opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Container da imagem */}
                  <div className="relative w-12 h-12 bg-gradient-to-br from-purple-300 to-pink-300 rounded-full p-0.5 shadow-lg">
                    <div className="w-full h-full rounded-full overflow-hidden bg-white">
                      <img 
                        src={testimonial.avatar}
                        alt={testimonial.names}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-white font-semibold">{testimonial.names}</h4>
                  <p className="text-purple-200 text-sm">{testimonial.time}</p>
                </div>
              </div>
              <p className="text-purple-100 italic text-sm leading-relaxed">"{testimonial.text}"</p>
              <div className="flex gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
