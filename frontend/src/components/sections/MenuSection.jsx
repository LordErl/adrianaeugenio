import { useState } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { menuItems, menuCategories } from '../../data/mock';
import { Badge } from '../ui/badge';
import { Leaf } from 'lucide-react';

export const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [sectionRef, isVisible] = useScrollReveal();

  const filteredItems = activeCategory === 'todos'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="cardapio" className="py-28 lg:py-36" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={sectionRef} className={`reveal ${isVisible ? 'visible' : ''}`}>
          {/* Section header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-px w-12" style={{ backgroundColor: '#C9A96E' }} />
              <span className="text-[11px] uppercase tracking-[0.3em] font-medium" style={{ color: '#C9A96E' }}>
                Gastronomia Autoral
              </span>
              <div className="h-px w-12" style={{ backgroundColor: '#C9A96E' }} />
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight" style={{ color: '#1B4332' }}>
              Cardápio
            </h2>
            <p className="text-base font-light mt-5 max-w-xl mx-auto leading-relaxed" style={{ color: '#6B6B6B' }}>
              Cada prato é criado com ingredientes selecionados e técnica refinada,
              pensado para encantar todos os sentidos.
            </p>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 text-[11px] uppercase tracking-[0.15em] font-medium rounded-none transition-all duration-500 border ${
                  activeCategory === cat.id
                    ? 'filter-active'
                    : ''
                }`}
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

          {/* Menu grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className="group cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                <div className="img-zoom rounded-sm overflow-hidden mb-5 relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-64 object-cover"
                  />
                  {/* Hover overlay */}
                  <div
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ backgroundColor: 'rgba(27,67,50,0.4)' }}
                  >
                    <span className="text-[11px] uppercase tracking-[0.2em] font-medium" style={{ color: '#FAF7F2' }}>
                      Ver Detalhes
                    </span>
                  </div>
                  {/* Featured badge */}
                  {item.featured && (
                    <div className="absolute top-4 left-4">
                      <Badge
                        className="rounded-none text-[9px] uppercase tracking-wider px-3 py-1"
                        style={{ backgroundColor: '#C9A96E', color: '#1B4332', border: 'none' }}
                      >
                        Destaque
                      </Badge>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-medium transition-colors duration-300" style={{ color: '#1B4332' }}>
                      {item.name}
                    </h3>
                  </div>
                  <p className="text-sm font-light mt-2 leading-relaxed" style={{ color: '#6B6B6B' }}>
                    {item.description}
                  </p>
                  {/* Dietary tags */}
                  {item.dietary.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {item.dietary.map((tag) => (
                        <span
                          key={tag}
                          className="flex items-center gap-1 text-[10px] uppercase tracking-wider px-2 py-1"
                          style={{ color: '#1B4332', backgroundColor: 'rgba(27,67,50,0.06)' }}
                        >
                          <Leaf size={10} strokeWidth={1.5} />
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
