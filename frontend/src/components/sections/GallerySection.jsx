import { useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { eventGallery, eventCategories } from '../../data/mock';
import { Dialog, DialogContent, DialogTitle } from '../ui/dialog';
import { X } from 'lucide-react';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden';

export const GallerySection = () => {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [selectedImage, setSelectedImage] = useState(null);
  const [sectionRef, isVisible] = useScrollReveal();

  const filteredEvents = activeCategory === 'todos'
    ? eventGallery
    : eventGallery.filter(e => e.category === activeCategory);

  return (
    <section id="galeria" className="py-28 lg:py-36" style={{ backgroundColor: '#FAF7F2' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={sectionRef} className={`reveal ${isVisible ? 'visible' : ''}`}>
          {/* Section header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-px w-12" style={{ backgroundColor: '#C9A96E' }} />
              <span className="text-[11px] uppercase tracking-[0.3em] font-medium" style={{ color: '#C9A96E' }}>
                Portfólio
              </span>
              <div className="h-px w-12" style={{ backgroundColor: '#C9A96E' }} />
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight" style={{ color: '#1B4332' }}>
              Galeria de Eventos
            </h2>
            <p className="text-base font-light mt-5 max-w-xl mx-auto leading-relaxed" style={{ color: '#6B6B6B' }}>
              Cada evento é uma história contada com sabor, beleza e atenção aos detalhes.
            </p>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
            {eventCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className="px-5 py-2 text-[11px] uppercase tracking-[0.15em] font-medium rounded-none transition-all duration-500 border"
                style={
                  activeCategory === cat.id
                    ? { backgroundColor: '#1B4332', color: '#FAF7F2', borderColor: '#1B4332' }
                    : { backgroundColor: 'transparent', color: '#6B6B6B', borderColor: 'rgba(201,169,110,0.3)' }
                }
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Masonry-like grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredEvents.map((event, index) => (
              <div
                key={event.id}
                className={`group cursor-pointer relative overflow-hidden rounded-sm ${
                  index === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
                onClick={() => setSelectedImage(event)}
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className={`w-full object-cover transition-transform duration-800 group-hover:scale-105 ${
                    index === 0 ? 'h-[400px] md:h-[560px]' : 'h-[280px]'
                  }`}
                />
                {/* Overlay */}
                <div
                  className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-all duration-500"
                  style={{ background: 'linear-gradient(to top, rgba(27,67,50,0.8) 0%, transparent 70%)' }}
                >
                  <h3 className="font-display text-lg font-medium" style={{ color: '#FAF7F2' }}>
                    {event.title}
                  </h3>
                  <p className="text-xs font-light mt-1" style={{ color: 'rgba(250,247,242,0.7)' }}>
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Instagram CTA */}
          <div className="text-center mt-14">
            <a
              href="https://instagram.com/adrianaveugenio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-medium transition-all duration-500 hover:tracking-[0.25em]"
              style={{ color: '#1B4332' }}
            >
              Mais eventos no Instagram
              <span style={{ color: '#C9A96E' }}>@adrianaveugenio</span>
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 border-0 overflow-hidden bg-transparent shadow-2xl">
          <VisuallyHidden.Root>
            <DialogTitle>{selectedImage?.title || 'Imagem do evento'}</DialogTitle>
          </VisuallyHidden.Root>
          {selectedImage && (
            <div className="relative">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6" style={{ background: 'linear-gradient(to top, rgba(27,67,50,0.9) 0%, transparent 100%)' }}>
                <h3 className="font-display text-xl font-medium" style={{ color: '#FAF7F2' }}>
                  {selectedImage.title}
                </h3>
                <p className="text-sm font-light mt-1" style={{ color: 'rgba(250,247,242,0.7)' }}>
                  {selectedImage.description}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
