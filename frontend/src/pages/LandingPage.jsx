import { useState, useEffect } from 'react';
import axios from 'axios';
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
import {
  menuItems as mockMenuItems,
  tableware as mockTableware,
  eventGallery as mockEvents,
  testimonials as mockTestimonials,
  bookedDates as mockBookedDates,
} from '../data/mock';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function LandingPage() {
  const [menuItems, setMenuItems] = useState(mockMenuItems);
  const [tableware, setTableware] = useState(mockTableware);
  const [events, setEvents] = useState(mockEvents);
  const [testimonials, setTestimonials] = useState(mockTestimonials);
  const [bookedDates, setBookedDates] = useState(mockBookedDates);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [menuRes, tablewareRes, eventsRes, testimonialsRes, calendarRes] = await Promise.allSettled([
        axios.get(`${API}/menu`),
        axios.get(`${API}/tableware`),
        axios.get(`${API}/events`),
        axios.get(`${API}/testimonials`),
        axios.get(`${API}/calendar/booked`),
      ]);

      // Only replace mock data if API returns data
      if (menuRes.status === 'fulfilled' && menuRes.value.data?.length > 0) {
        setMenuItems(menuRes.value.data);
      }
      if (tablewareRes.status === 'fulfilled' && tablewareRes.value.data?.length > 0) {
        setTableware(tablewareRes.value.data);
      }
      if (eventsRes.status === 'fulfilled' && eventsRes.value.data?.length > 0) {
        setEvents(eventsRes.value.data);
      }
      if (testimonialsRes.status === 'fulfilled' && testimonialsRes.value.data?.length > 0) {
        setTestimonials(testimonialsRes.value.data);
      }
      if (calendarRes.status === 'fulfilled' && calendarRes.value.data?.length > 0) {
        setBookedDates(calendarRes.value.data.map(b => new Date(b.event_date + 'T00:00:00')));
      }
    } catch (e) {
      console.log('Using mock data fallback');
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAF7F2' }}>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <MenuSection items={menuItems} />
        <TablewareSection items={tableware} />
        <GallerySection events={events} />
        <QuoteSection bookedDates={bookedDates} />
        <TestimonialsSection items={testimonials} />
        <ValuesSection />
      </main>
      <Footer />
      <ChatWidget />
      <Toaster position="top-right" />
    </div>
  );
}
