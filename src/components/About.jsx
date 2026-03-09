import { motion } from 'framer-motion'
import { FaCheck } from 'react-icons/fa6'

const highlights = [
  'Atención profesional y personalizada',
  'Años de experiencia en la comunidad de Chepo',
  'Equipos y técnicas modernas',
  'Ambiente limpio y seguro',
]

export default function About() {
  return (
    <section id="nosotros" className="relative py-24 overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="absolute top-0 right-0 w-[40%] h-[40%] rounded-full bg-accent-purple/10 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden border border-border-glass shadow-[0_0_40px_rgba(0,229,255,0.1)]">
              <img
                src="/google_photo_1.jpg"
                alt="Clínica Dental Guerrero"
                className="w-full h-80 md:h-[420px] object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl overflow-hidden border-2 border-primary/30 shadow-lg hidden md:block">
              <img src="/google_photo_2.jpg" alt="Interior de la clínica" className="w-full h-full object-cover" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-heading font-semibold text-sm uppercase tracking-widest">
              Sobre Nosotros
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl mt-3 mb-6">
              Su clínica dental de{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                confianza en Chepo
              </span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              En Clínica Dental Guerrero nos dedicamos a brindar atención odontológica de calidad
              a la comunidad de Chepo y sus alrededores. Con años de experiencia y un compromiso
              con la excelencia, nuestro equipo profesional se enfoca en ofrecer tratamientos
              efectivos en un ambiente cálido y de confianza.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Utilizamos técnicas modernas y priorizamos su comodidad en cada procedimiento.
              Su sonrisa es nuestra mayor satisfacción.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <FaCheck className="text-primary" size={10} />
                  </span>
                  <span className="text-sm text-gray-300">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
