import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa6'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section className="relative py-24 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Mesh gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-[20%] w-[40%] h-[60%] rounded-full bg-primary/15 blur-[120px]" />
        <div className="absolute bottom-0 right-[10%] w-[40%] h-[50%] rounded-full bg-accent-purple/15 blur-[120px]" />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading font-bold text-3xl md:text-5xl mb-6">
            ¿Listo para una{' '}
            <span className="bg-gradient-to-r from-primary via-accent to-accent-purple bg-clip-text text-transparent">
              sonrisa perfecta?
            </span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
            Dé el primer paso hacia una mejor salud bucal. Contáctenos hoy y agende su cita
            con nuestro equipo profesional.
          </p>

          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-primary text-primary-dark font-bold text-lg hover:shadow-[0_0_40px_rgba(0,229,255,0.5)] transition-all hover:scale-105"
          >
            <FaWhatsapp size={24} />
            Agendar Mi Cita Ahora
          </a>
        </motion.div>
      </div>
    </section>
  )
}
