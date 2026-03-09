import { motion } from 'framer-motion'

const photos = [
  { src: '/google_photo_3.jpg', alt: 'Clínica Dental Guerrero' },
  { src: '/google_photo_4.jpg', alt: 'Instalaciones de la clínica' },
  { src: '/google_photo_5.jpg', alt: 'Consultorio dental' },
  { src: '/google_photo_6.jpg', alt: 'Equipo dental moderno' },
]

export default function Gallery() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-heading font-semibold text-sm uppercase tracking-widest">
            Nuestras Instalaciones
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl mt-3">
            Conozca nuestra{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              clínica
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden border border-border-glass aspect-square"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
