import { motion } from 'framer-motion'
import { FaLocationDot, FaPhone, FaClock } from 'react-icons/fa6'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-heading font-semibold text-sm uppercase tracking-widest">
            Ubicación y Horario
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl mt-3">
            Encuéntrenos en{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Chepo
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden border border-border-glass h-80 md:h-full min-h-[320px]"
          >
            <iframe
              src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${siteConfig.mapQuery}&zoom=15`}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Clínica Dental Guerrero"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Address card */}
            <div className="p-6 rounded-2xl bg-surface backdrop-blur-xl border border-border-glass">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <FaLocationDot className="text-primary" size={18} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-white mb-1">Dirección</h3>
                  <p className="text-text-muted">{siteConfig.address}</p>
                </div>
              </div>
            </div>

            {/* Phone card */}
            <div className="p-6 rounded-2xl bg-surface backdrop-blur-xl border border-border-glass">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <FaPhone className="text-primary" size={18} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-white mb-1">Teléfono</h3>
                  <a href={`tel:${siteConfig.phone}`} className="text-primary hover:text-primary-light transition-colors">
                    {siteConfig.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Hours card */}
            <div className="p-6 rounded-2xl bg-surface backdrop-blur-xl border border-border-glass">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <FaClock className="text-primary" size={18} />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-white mb-3">Horario</h3>
                  <div className="space-y-2">
                    {siteConfig.hours.map((h) => (
                      <div key={h.day} className="flex justify-between text-sm">
                        <span className="text-gray-300">{h.day}</span>
                        <span className={h.time === 'Cerrado' ? 'text-red-400' : 'text-primary'}>
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
