import { useScrollReveal } from '../../hooks/useScrollReveal';
import { testimonials } from '../../data/mock';
import { Quote, Star } from 'lucide-react';

export const TestimonialsSection = () => {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="depoimentos"
      className="py-28 lg:py-36 relative overflow-hidden"
      style={{ backgroundColor: '#FAF7F2' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={sectionRef} className={`reveal ${isVisible ? 'visible' : ''}`}>
          {/* Section header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-px w-12" style={{ backgroundColor: '#C9A96E' }} />
              <span className="text-[11px] uppercase tracking-[0.3em] font-medium" style={{ color: '#C9A96E' }}>
                Prova Social
              </span>
              <div className="h-px w-12" style={{ backgroundColor: '#C9A96E' }} />
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight" style={{ color: '#1B4332' }}>
              O que dizem
              <br />
              <span className="italic font-normal" style={{ color: '#C9A96E' }}>nossos clientes</span>
            </h2>
          </div>

          {/* Testimonials grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="relative p-8 lg:p-10 rounded-sm transition-all duration-500 hover:-translate-y-1"
                style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 30px rgba(27,67,50,0.04)' }}
              >
                {/* Quote icon */}
                <Quote size={28} strokeWidth={1} style={{ color: '#C9A96E', opacity: 0.3 }} className="mb-6" />

                {/* Stars */}
                <div className="flex items-center gap-1 mb-5">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} size={12} fill="#C9A96E" strokeWidth={0} />
                  ))}
                </div>

                {/* Text */}
                <p className="text-sm leading-[1.8] font-light mb-8" style={{ color: '#4A4A4A' }}>
                  “{testimonial.text}”
                </p>

                {/* Author */}
                <div style={{ borderTop: '1px solid rgba(201,169,110,0.15)' }} className="pt-5">
                  <span className="font-display text-base font-medium block" style={{ color: '#1B4332' }}>
                    {testimonial.name}
                  </span>
                  <span className="text-[11px] font-light" style={{ color: '#6B6B6B' }}>
                    {testimonial.role}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
