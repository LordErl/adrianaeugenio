import { ArrowDown, Sparkles, UtensilsCrossed, Crown } from 'lucide-react';
import { Button } from '../ui/button';
import { siteConfig } from '../../data/mock';

export const HeroSection = () => {
  const openWhatsApp = () => {
    window.open(
      `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent('Olá! Gostaria de solicitar um orçamento exclusivo.')}`,
      '_blank'
    );
  };

  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 hero-bg"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop&q=80')`,
        }}
      />

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(27,67,50,0.75) 0%, rgba(27,67,50,0.55) 40%, rgba(27,67,50,0.8) 100%)'
        }}
      />

      {/* Subtle grain */}
      <div className="absolute inset-0 grain" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Pre-title accent */}
        <div className="flex items-center justify-center gap-3 mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="h-px w-12" style={{ backgroundColor: '#C9A96E' }} />
          <span className="text-[11px] uppercase tracking-[0.35em] font-light" style={{ color: '#C9A96E' }}>
            Palmas – Tocantins
          </span>
          <div className="h-px w-12" style={{ backgroundColor: '#C9A96E' }} />
        </div>

        {/* Main title */}
        <h1
          className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] mb-8 animate-fade-in-up"
          style={{ color: '#FAF7F2', animationDelay: '0.4s' }}
        >
          Buffet para Eventos
          <br />
          <span className="italic font-normal" style={{ color: '#C9A96E' }}>
            Gastrônoma & Personal Chef
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-base md:text-lg font-light max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-in-up"
          style={{ color: 'rgba(250,247,242,0.8)', animationDelay: '0.6s' }}
        >
          {siteConfig.subtitle}
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <Button
            onClick={openWhatsApp}
            className="rounded-none px-10 py-4 text-[11px] uppercase tracking-[0.25em] font-medium transition-all duration-500 hover:scale-[1.03] h-auto"
            style={{
              backgroundColor: '#C9A96E',
              color: '#1B4332',
              border: 'none',
              letterSpacing: '0.25em'
            }}
          >
            Solicitar Orçamento Exclusivo
          </Button>
          <Button
            variant="ghost"
            onClick={() => scrollToSection('#cardapio')}
            className="rounded-none px-8 py-4 text-[11px] uppercase tracking-[0.2em] font-light h-auto transition-all duration-500 hover:bg-transparent"
            style={{
              color: '#FAF7F2',
              border: '1px solid rgba(250,247,242,0.25)'
            }}
          >
            Explorar Cardápio
          </Button>
        </div>

        {/* Feature highlights */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-20 animate-fade-in-up" style={{ animationDelay: '1s' }}>
          {[
            { icon: UtensilsCrossed, text: 'Serviço Completo' },
            { icon: Sparkles, text: 'Personalização Total' },
            { icon: Crown, text: 'Louças Premium Inclusos' }
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-3">
              <Icon size={16} strokeWidth={1.2} style={{ color: '#C9A96E' }} />
              <span className="text-[11px] uppercase tracking-[0.15em] font-light" style={{ color: 'rgba(250,247,242,0.7)' }}>
                {text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollToSection('#sobre')}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-pulse-soft cursor-pointer z-10"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]" style={{ color: 'rgba(250,247,242,0.5)' }}>Descobrir</span>
        <ArrowDown size={16} strokeWidth={1} style={{ color: 'rgba(250,247,242,0.5)' }} />
      </button>
    </section>
  );
};
