import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { MenuSection } from '../components/sections/MenuSection';
import { TablewareSection } from '../components/sections/TablewareSection';
import { GallerySection } from '../components/sections/GallerySection';
import { QuoteSection } from '../components/sections/QuoteSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { ValuesSection } from '../components/sections/ValuesSection';
import { ChatWidget } from '../components/ChatWidget';
import { Toaster } from '../components/ui/sonner';

export default function LandingPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAF7F2' }}>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <TablewareSection />
        <GallerySection />
        <QuoteSection />
        <TestimonialsSection />
        <ValuesSection />
      </main>
      <Footer />
      <ChatWidget />
      <Toaster position="top-right" />
    </div>
  );
}
