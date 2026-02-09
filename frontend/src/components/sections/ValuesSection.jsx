import { useScrollReveal } from '../../hooks/useScrollReveal';
import { values } from '../../data/mock';
import { siteConfig } from '../../data/mock';
import { Button } from '../ui/button';
import { Heart, Gem, Leaf, HandHeart, Sparkles, Phone } from 'lucide-react';

const valueIcons = [Heart, HandHeart, Gem, Leaf, Sparkles];

export const ValuesSection = () => {
  const [sectionRef, isVisible] = useScrollReveal();

  const openWhatsApp = () => {
    window.open(
      `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent('Olá! Gostaria de conhecer mais sobre o buffet Adriana Eugênio.')}`,
      '_blank'
    );
  };

  return (
    <section className="py-28 lg:py-36 relative overflow-hidden" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={sectionRef} className={`reveal ${isVisible ? 'visible' : ''}`}>
          {/* Section header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-px w-12" style={{ backgroundColor: '#C9A96E' }} />
              <span className="text-[11px] uppercase tracking-[0.3em] font-medium" style={{ color: '#C9A96E' }}>
                Nossos Valores
              </span>
              <div className="h-px w-12" style={{ backgroundColor: '#C9A96E' }} />
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight" style={{ color: '#1B4332' }}>
              O que nos
              <br />
              <span className="italic font-normal" style={{ color: '#C9A96E' }}>torna únicos</span>
            </h2>
          </div>

          {/* Values grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {values.map((value, index) => {
              const Icon = valueIcons[index];
              return (
                <div
                  key={value.title}
                  className="group text-center p-6 rounded-sm transition-all duration-500 hover:-translate-y-1"
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5 transition-all duration-500 group-hover:scale-110"
                    style={{ backgroundColor: 'rgba(27,67,50,0.06)' }}
                  >
                    <Icon size={22} strokeWidth={1.2} style={{ color: '#1B4332' }} />
                  </div>
                  <h3 className="font-display text-base font-medium mb-3" style={{ color: '#1B4332' }}>
                    {value.title}
                  </h3>
                  <p className="text-sm font-light leading-relaxed" style={{ color: '#6B6B6B' }}>
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Final CTA */}
          <div
            className="mt-24 py-16 px-8 lg:px-16 rounded-sm text-center relative overflow-hidden"
            style={{ backgroundColor: '#1B4332' }}
          >
            <div className="absolute inset-0 grain" />
            <div className="relative z-10">
              <h3 className="font-display text-2xl md:text-3xl lg:text-4xl font-semibold mb-5" style={{ color: '#FAF7F2' }}>
                Pronta para criar sua
                <br />
                <span className="italic font-normal" style={{ color: '#C9A96E' }}>experiência inesquecível?</span>
              </h3>
              <p className="text-base font-light max-w-lg mx-auto mb-8" style={{ color: 'rgba(250,247,242,0.6)' }}>
                Entre em contato e vamos juntos planejar cada detalhe do seu evento.
              </p>
              <Button
                onClick={openWhatsApp}
                className="rounded-none px-10 py-4 text-[11px] uppercase tracking-[0.25em] font-medium h-auto transition-all duration-500 hover:scale-[1.03]"
                style={{ backgroundColor: '#C9A96E', color: '#1B4332' }}
              >
                <Phone size={14} className="mr-2" />
                Falar com a Chef Adriana
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
