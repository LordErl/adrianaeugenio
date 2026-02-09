import { useScrollReveal } from '../../hooks/useScrollReveal';
import { tableware } from '../../data/mock';
import { siteConfig } from '../../data/mock';
import { Button } from '../ui/button';
import { Check } from 'lucide-react';

export const TablewareSection = () => {
  const [sectionRef, isVisible] = useScrollReveal();

  const openWhatsApp = () => {
    window.open(
      `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent('Olá! Tenho interesse no aluguel de louças e acessórios premium.')}`,
      '_blank'
    );
  };

  return (
    <section id="loucas" className="py-28 lg:py-36 relative overflow-hidden" style={{ backgroundColor: '#1B4332' }}>
      {/* Subtle grain */}
      <div className="absolute inset-0 grain" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={sectionRef} className={`reveal ${isVisible ? 'visible' : ''}`}>
          {/* Section header */}
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-px w-12" style={{ backgroundColor: '#C9A96E' }} />
              <span className="text-[11px] uppercase tracking-[0.3em] font-medium" style={{ color: '#C9A96E' }}>
                Curadoria de Apresentação
              </span>
              <div className="h-px w-12" style={{ backgroundColor: '#C9A96E' }} />
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight" style={{ color: '#FAF7F2' }}>
              Louças, Talheres &
              <br />
              <span className="italic font-normal" style={{ color: '#C9A96E' }}>Acessórios Premium</span>
            </h2>
            <p className="text-base font-light mt-5 max-w-xl mx-auto leading-relaxed" style={{ color: 'rgba(250,247,242,0.6)' }}>
              A harmonia entre cardápio e apresentação é fundamental.
              Oferecemos uma curadoria completa para que cada detalhe encante.
            </p>
          </div>

          {/* Collections grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tableware.map((collection, index) => (
              <div
                key={collection.id}
                className="group relative"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Image */}
                <div className="img-zoom overflow-hidden rounded-sm mb-6">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-80 object-cover"
                  />
                  {/* Overlay on hover */}
                  <div
                    className="absolute inset-0 bottom-auto h-80 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-600"
                    style={{ background: 'linear-gradient(to top, rgba(27,67,50,0.7) 0%, transparent 60%)' }}
                  />
                </div>

                {/* Info */}
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em]" style={{ color: '#C9A96E' }}>
                    Coleção {collection.style}
                  </span>
                  <h3 className="font-display text-xl font-medium mt-2 mb-3" style={{ color: '#FAF7F2' }}>
                    {collection.name}
                  </h3>
                  <p className="text-sm font-light leading-relaxed mb-4" style={{ color: 'rgba(250,247,242,0.6)' }}>
                    {collection.description}
                  </p>
                  <ul className="space-y-2">
                    {collection.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm font-light" style={{ color: 'rgba(250,247,242,0.5)' }}>
                        <Check size={12} strokeWidth={1.5} style={{ color: '#C9A96E' }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <Button
              onClick={openWhatsApp}
              className="rounded-none px-10 py-4 text-[11px] uppercase tracking-[0.25em] font-medium h-auto transition-all duration-500 hover:scale-[1.03]"
              style={{
                backgroundColor: 'transparent',
                color: '#C9A96E',
                border: '1px solid #C9A96E'
              }}
            >
              Incluir no Orçamento
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
