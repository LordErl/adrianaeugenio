import { useScrollReveal } from '../../hooks/useScrollReveal';
import { aboutTimeline } from '../../data/mock';

export const AboutSection = () => {
  const [sectionRef, isVisible] = useScrollReveal();
  const [timelineRef, timelineVisible] = useScrollReveal();

  return (
    <section id="sobre" className="py-28 lg:py-36" style={{ backgroundColor: '#FAF7F2' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Top section - About Adriana */}
        <div
          ref={sectionRef}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-32 ${isVisible ? '' : ''}`}
        >
          {/* Image */}
          <div className={`reveal-left ${isVisible ? 'visible' : ''}`}>
            <div className="relative">
              <div className="img-zoom rounded-sm overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1595257841889-eca2678454e2?w=700&h=900&fit=crop"
                  alt="Chef Adriana Eugênio"
                  className="w-full h-[500px] lg:h-[600px] object-cover"
                />
              </div>
              {/* Decorative accent */}
              <div
                className="absolute -bottom-6 -right-6 w-48 h-48 -z-10"
                style={{ border: '1px solid #C9A96E', opacity: 0.4 }}
              />
              {/* Experience badge */}
              <div
                className="absolute -bottom-4 left-8 glass px-8 py-5 rounded-sm shadow-lg"
              >
                <span className="font-display text-3xl font-semibold block" style={{ color: '#1B4332' }}>15+</span>
                <span className="text-[10px] uppercase tracking-[0.2em]" style={{ color: '#6B6B6B' }}>Anos de Excelência</span>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className={`reveal-right ${isVisible ? 'visible' : ''}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="line-accent" />
              <span className="text-[11px] uppercase tracking-[0.3em] font-medium" style={{ color: '#C9A96E' }}>
                Sobre a Chef
              </span>
            </div>

            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] mb-8" style={{ color: '#1B4332' }}>
              Adriana
              <br />
              <span className="italic font-normal" style={{ color: '#C9A96E' }}>Eugênio</span>
            </h2>

            <div className="space-y-5">
              <p className="text-base leading-[1.8] font-light" style={{ color: '#4A4A4A' }}>
                Gastrônoma, Personal Chef e curadora de experiências gastronômicas. Adriana dedica sua carreira a transformar
                cada evento em um momento único e inesquecível, onde a gastronomia se torna a protagonista.
              </p>
              <p className="text-base leading-[1.8] font-light" style={{ color: '#4A4A4A' }}>
                Com mais de 15 anos de experiência e mais de 500 eventos realizados, ela combina técnica refinada com
                sensibilidade artística, criando cardápios autorais que encantam todos os sentidos.
              </p>
              <p className="text-base leading-[1.8] font-light" style={{ color: '#4A4A4A' }}>
                Cada prato carrega uma história, cada apresentação é uma obra de arte. Porque para Adriana,
                cozinhar é cuidar — e servir é uma forma de amor.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-8" style={{ borderTop: '1px solid rgba(201,169,110,0.2)' }}>
              {[
                { number: '500+', label: 'Eventos' },
                { number: '15+', label: 'Anos' },
                { number: '100%', label: 'Personalizado' }
              ].map((stat) => (
                <div key={stat.label}>
                  <span className="font-display text-2xl lg:text-3xl font-semibold" style={{ color: '#1B4332' }}>{stat.number}</span>
                  <span className="block text-[10px] uppercase tracking-[0.2em] mt-1" style={{ color: '#6B6B6B' }}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className={`reveal ${timelineVisible ? 'visible' : ''}`}>
          <div className="text-center mb-16">
            <span className="text-[11px] uppercase tracking-[0.3em] font-medium" style={{ color: '#C9A96E' }}>
              Trajetória
            </span>
            <h3 className="font-display text-2xl md:text-3xl font-semibold mt-3" style={{ color: '#1B4332' }}>
              Uma história de excelência
            </h3>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px" style={{ backgroundColor: 'rgba(201,169,110,0.3)' }} />

            <div className="space-y-12 md:space-y-0">
              {aboutTimeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative md:flex items-center md:mb-16 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                    <span className="font-display text-lg font-semibold" style={{ color: '#C9A96E' }}>{item.year}</span>
                    <h4 className="font-display text-xl font-medium mt-1 mb-2" style={{ color: '#1B4332' }}>{item.title}</h4>
                    <p className="text-sm font-light leading-relaxed" style={{ color: '#6B6B6B' }}>{item.description}</p>
                  </div>

                  {/* Dot */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full" style={{ backgroundColor: '#C9A96E', boxShadow: '0 0 0 4px #FAF7F2, 0 0 0 5px rgba(201,169,110,0.3)' }} />

                  {/* Spacer for opposite side */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
