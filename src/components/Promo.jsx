import { motion } from 'framer-motion'
import { FaWhatsapp, FaGift } from 'react-icons/fa6'
import { siteConfig } from '../siteConfig'

export default function Promo() {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden isolate"
          style={{ WebkitTransform: 'translateZ(0)' }}
        >
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-accent-purple/20" />
          <div className="absolute inset-0 bg-surface backdrop-blur-xl" />
          <div className="absolute inset-0 border border-primary/20 rounded-3xl" />

          <div className="relative z-10 p-8 md:p-12 text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6"
            >
              <FaGift className="text-primary" size={28} />
            </motion.div>

            <h2 className="font-heading font-bold text-2xl md:text-3xl mb-4">
              Primera Consulta de{' '}
              <span className="text-primary">Evaluación Gratuita</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto mb-8">
              Agenda su primera visita y reciba una evaluación dental completa sin costo.
              Conozca el estado de su salud bucal y reciba un plan de tratamiento personalizado.
            </p>

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-primary-dark font-semibold text-lg hover:shadow-[0_0_30px_rgba(0,229,255,0.5)] transition-all hover:scale-105"
            >
              <FaWhatsapp size={22} />
              Agendar Mi Evaluación
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
