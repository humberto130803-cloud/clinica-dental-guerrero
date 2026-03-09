import { motion } from 'framer-motion'
import { FaTooth, FaTeethOpen, FaBridgeWater, FaTeeth, FaStethoscope, FaSyringe } from 'react-icons/fa6'
import { siteConfig } from '../siteConfig'

const iconMap = {
  FaTooth,
  FaTeethOpen,
  FaBridgeWater,
  FaTeeth,
  FaStethoscope,
  FaSyringe,
}

export default function Services() {
  return (
    <section id="servicios" className="relative py-24">
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] rounded-full bg-primary/8 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-heading font-semibold text-sm uppercase tracking-widest">
            Nuestros Servicios
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl mt-3">
            Cuidado dental{' '}
            <span className="bg-gradient-to-r from-primary to-accent-purple bg-clip-text text-transparent">
              integral
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-6 rounded-2xl bg-surface backdrop-blur-xl border border-border-glass hover:border-primary/30 hover:shadow-[0_0_30px_rgba(0,229,255,0.1)] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:shadow-[0_0_20px_rgba(0,229,255,0.2)] transition-all">
                  <Icon className="text-primary" size={22} />
                </div>
                <h3 className="font-heading font-semibold text-lg text-white mb-2">{service.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
