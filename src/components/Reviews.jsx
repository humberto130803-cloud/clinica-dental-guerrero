import { motion } from 'framer-motion'
import { FaStar, FaQuoteLeft } from 'react-icons/fa6'
import { siteConfig } from '../siteConfig'

export default function Reviews() {
  return (
    <section id="testimonios" className="relative py-24 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute top-[20%] left-0 w-[30%] h-[30%] rounded-full bg-accent-purple/10 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-heading font-semibold text-sm uppercase tracking-widest">
            Testimonios
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl mt-3">
            Lo que dicen nuestros{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              pacientes
            </span>
          </h2>
        </motion.div>

        {/* Featured review */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto mb-12 p-8 md:p-10 rounded-3xl bg-surface backdrop-blur-xl border border-primary/20 shadow-[0_0_40px_rgba(0,229,255,0.08)]"
        >
          <FaQuoteLeft className="text-primary/30 mb-4" size={32} />
          <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-6 italic">
            &ldquo;{siteConfig.reviews[0].text}&rdquo;
          </p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent-purple flex items-center justify-center font-heading font-bold text-primary-dark">
              {siteConfig.reviews[0].name.charAt(0)}
            </div>
            <div>
              <div className="font-semibold text-white">{siteConfig.reviews[0].name}</div>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <FaStar key={j} className="text-yellow-400" size={12} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Other reviews */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {siteConfig.reviews.slice(1).map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-surface backdrop-blur-xl border border-border-glass"
            >
              <div className="flex gap-0.5 mb-3">
                {[...Array(review.stars)].map((_, j) => (
                  <FaStar key={j} className="text-yellow-400" size={14} />
                ))}
              </div>
              <p className="text-sm text-gray-400 mb-4 italic">&ldquo;{review.text}&rdquo;</p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent to-accent-purple flex items-center justify-center font-heading font-bold text-sm text-white">
                  {review.name.charAt(0)}
                </div>
                <span className="text-sm font-medium text-gray-300">{review.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
