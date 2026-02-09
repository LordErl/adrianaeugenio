import { Instagram, Phone, MapPin, Mail, ArrowUp } from 'lucide-react';
import { siteConfig } from '../../data/mock';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    window.open(
      `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent('Olá! Gostaria de solicitar um orçamento para o buffet.')}`,
      '_blank'
    );
  };

  return (
    <footer className="relative" style={{ backgroundColor: '#1B4332' }}>
      {/* Top decorative line */}
      <div className="h-px w-full" style={{ background: 'linear-gradient(to right, transparent, #C9A96E 30%, #C9A96E 70%, transparent)' }} />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-display text-2xl font-semibold mb-2" style={{ color: '#FAF7F2' }}>
              Adriana Eugênio
            </h3>
            <p className="text-[10px] uppercase tracking-[0.3em] mb-6" style={{ color: '#C9A96E' }}>
              Buffet & Experiências Gastronômicas
            </p>
            <p className="text-sm leading-relaxed font-light" style={{ color: 'rgba(250,247,242,0.6)' }}>
              Criando experiências gastronômicas sofisticadas e inesquecíveis em Palmas, Tocantins.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-medium mb-6" style={{ color: '#C9A96E' }}>
              Navegação
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                { label: 'Início', href: '#inicio' },
                { label: 'Sobre', href: '#sobre' },
                { label: 'Cardápio', href: '#cardapio' },
                { label: 'Louças & Acessórios', href: '#loucas' },
                { label: 'Galeria', href: '#galeria' },
                { label: 'Depoimentos', href: '#depoimentos' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-light transition-all duration-300 hover:tracking-wider"
                  style={{ color: 'rgba(250,247,242,0.6)' }}
                  onMouseEnter={(e) => e.target.style.color = '#C9A96E'}
                  onMouseLeave={(e) => e.target.style.color = 'rgba(250,247,242,0.6)'}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-medium mb-6" style={{ color: '#C9A96E' }}>
              Serviços
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                'Buffet Completo',
                'Cardápios Autorais',
                'Aluguel de Louças',
                'Personal Chef',
                'Eventos Corporativos',
                'Coquetéis Exclusivos'
              ].map((service) => (
                <li key={service} className="text-sm font-light" style={{ color: 'rgba(250,247,242,0.6)' }}>
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-medium mb-6" style={{ color: '#C9A96E' }}>
              Contato
            </h4>
            <div className="flex flex-col gap-4">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-3 text-sm font-light transition-colors duration-300"
                style={{ color: 'rgba(250,247,242,0.6)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#C9A96E'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(250,247,242,0.6)'}
              >
                <Phone size={15} strokeWidth={1.5} />
                {siteConfig.phone}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 text-sm font-light transition-colors duration-300"
                style={{ color: 'rgba(250,247,242,0.6)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#C9A96E'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(250,247,242,0.6)'}
              >
                <Mail size={15} strokeWidth={1.5} />
                {siteConfig.email}
              </a>
              <div className="flex items-center gap-3 text-sm font-light" style={{ color: 'rgba(250,247,242,0.6)' }}>
                <MapPin size={15} strokeWidth={1.5} />
                {siteConfig.location}
              </div>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm font-light transition-colors duration-300"
                style={{ color: 'rgba(250,247,242,0.6)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#C9A96E'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(250,247,242,0.6)'}
              >
                <Instagram size={15} strokeWidth={1.5} />
                @{siteConfig.instagram}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(201,169,110,0.15)' }}>
          <p className="text-xs font-light" style={{ color: 'rgba(250,247,242,0.4)' }}>
            © {new Date().getFullYear()} Adriana Eugênio Buffet. Todos os direitos reservados.
          </p>
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-light transition-all duration-500"
            style={{ color: 'rgba(250,247,242,0.4)' }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#C9A96E'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(250,247,242,0.4)'}
          >
            Voltar ao topo
            <ArrowUp size={14} className="transition-transform duration-500 group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
};
