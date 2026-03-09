import { motion } from 'framer-motion'
import { FaStar, FaUserDoctor, FaShieldHalved, FaClock } from 'react-icons/fa6'

const stats = [
  { icon: FaStar, value: '5★', label: 'Calificación de pacientes' },
  { icon: FaUserDoctor, value: '211+', label: 'Pacientes atendidos' },
  { icon: FaShieldHalved, value: '100%', label: 'Profesionalismo' },
  { icon: FaClock, value: 'L-V', label: 'Atención de lunes a viernes' },
]

export default function TrustBar() {
  return (
    <section className="relative py-12 -mt-16 z-10">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl bg-surface backdrop-blur-xl border border-border-glass"
            >
              <stat.icon className="text-primary mx-auto mb-3" size={24} />
              <div className="font-heading font-bold text-2xl text-white mb-1">{stat.value}</div>
              <div className="text-text-muted text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
