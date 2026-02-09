import { useState, useEffect } from 'react';
import { Menu, X, Instagram, Phone } from 'lucide-react';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { siteConfig } from '../../data/mock';

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Cardápio', href: '#cardapio' },
  { label: 'Louças', href: '#loucas' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Agenda', href: '#agenda' },
  { label: 'Depoimentos', href: '#depoimentos' },
];

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openWhatsApp = () => {
    window.open(
      `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent('Olá! Gostaria de saber mais sobre o buffet Adriana Eugênio.')}`,
      '_blank'
    );
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
        scrolled
          ? 'glass py-3 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#inicio"
          onClick={(e) => { e.preventDefault(); handleNavClick('#inicio'); }}
          className="flex flex-col"
        >
          <span className="font-display text-xl lg:text-2xl font-semibold tracking-wide" style={{ color: scrolled ? '#1B4332' : '#FAF7F2' }}>
            Adriana Eugênio
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] font-light" style={{ color: scrolled ? '#C9A96E' : 'rgba(250,247,242,0.7)' }}>
            Buffet & Experiências
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              className="elegant-underline text-[13px] uppercase tracking-[0.15em] font-light transition-colors duration-300"
              style={{ color: scrolled ? '#2C2C2C' : 'rgba(250,247,242,0.9)' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-300 hover:opacity-70"
            style={{ color: scrolled ? '#1B4332' : '#FAF7F2' }}
          >
            <Instagram size={18} strokeWidth={1.5} />
          </a>
          <Button
            onClick={openWhatsApp}
            className="rounded-none px-6 py-2 text-[11px] uppercase tracking-[0.2em] font-medium transition-all duration-500 hover:scale-[1.02]"
            style={{ 
              backgroundColor: '#1B4332', 
              color: '#FAF7F2',
              border: '1px solid rgba(201,169,110,0.3)'
            }}
          >
            Solicitar Orçamento
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <button className="p-2" style={{ color: scrolled ? '#1B4332' : '#FAF7F2' }}>
              <Menu size={24} strokeWidth={1.5} />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[320px] border-l-0" style={{ backgroundColor: '#FAF7F2' }}>
            <div className="flex flex-col h-full pt-12">
              <div className="mb-12">
                <span className="font-display text-2xl font-semibold" style={{ color: '#1B4332' }}>
                  Adriana Eugênio
                </span>
                <div className="line-accent mt-3" />
              </div>
              <nav className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className="text-sm uppercase tracking-[0.15em] font-light hover:tracking-[0.2em] transition-all duration-500"
                    style={{ color: '#2C2C2C' }}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="mt-auto pb-8 flex flex-col gap-4">
                <Button
                  onClick={openWhatsApp}
                  className="w-full rounded-none py-3 text-[11px] uppercase tracking-[0.2em]"
                  style={{ backgroundColor: '#1B4332', color: '#FAF7F2' }}
                >
                  <Phone size={14} className="mr-2" />
                  Falar com a Chef
                </Button>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs tracking-wide"
                  style={{ color: '#6B6B6B' }}
                >
                  <Instagram size={16} strokeWidth={1.5} />
                  @{siteConfig.instagram}
                </a>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};
