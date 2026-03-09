import { FaPhone, FaLocationDot, FaClock } from 'react-icons/fa6'
import { siteConfig } from '../siteConfig'

export default function Footer() {
  return (
    <footer className="border-t border-border-glass bg-[#060a14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt={siteConfig.businessName} className="h-10 w-10 rounded-lg object-cover" />
              <span className="font-heading font-bold text-lg">{siteConfig.businessName}</span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed">
              Odontología profesional de calidad en Chepo, Panamá. Su sonrisa es nuestra prioridad.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-text-muted">
                <FaPhone className="text-primary" size={14} />
                <a href={`tel:${siteConfig.phone}`} className="hover:text-primary transition-colors">
                  {siteConfig.phone}
                </a>
              </div>
              <div className="flex items-start gap-3 text-sm text-text-muted">
                <FaLocationDot className="text-primary mt-0.5" size={14} />
                <span>{siteConfig.address}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-text-muted">
                <FaClock className="text-primary" size={14} />
                <span>Lun - Vie: 8:00 a.m. – 3:00 p.m.</span>
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4">Enlaces</h3>
            <div className="space-y-2">
              {[
                { label: 'Inicio', href: '#inicio' },
                { label: 'Servicios', href: '#servicios' },
                { label: 'Nosotros', href: '#nosotros' },
                { label: 'Testimonios', href: '#testimonios' },
                { label: 'Ubicación', href: '#ubicacion' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-text-muted hover:text-primary transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border-glass mt-10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-xs">
            © {new Date().getFullYear()} {siteConfig.businessName}. Todos los derechos reservados.
          </p>
          <p className="text-text-muted text-xs">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary-light transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
