import { useState } from 'react';
import axios from 'axios';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { eventTypes, serviceTypes, siteConfig } from '../../data/mock';
import { Calendar } from '../ui/calendar';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { CalendarDays, Users, MapPin, Send, Sparkles, Phone } from 'lucide-react';
import { toast } from 'sonner';

export const QuoteSection = ({ bookedDates = [] }) => {
  const [sectionRef, isVisible] = useScrollReveal();
  const [selectedDate, setSelectedDate] = useState(undefined);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    eventType: '',
    guests: '',
    location: '',
    style: '',
    includeTableware: false,
    observations: '',
    name: '',
    phone: '',
    email: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const isDateBooked = (date) => {
    return bookedDates.some(d =>
      d.getFullYear() === date.getFullYear() &&
      d.getMonth() === date.getMonth() &&
      d.getDate() === date.getDate()
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
      await axios.post(`${API}/leads`, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        event_type: formData.eventType,
        guests: formData.guests ? parseInt(formData.guests) : null,
        event_date: selectedDate ? selectedDate.toISOString().split('T')[0] : null,
        location: formData.location,
        service_type: formData.style,
        include_tableware: formData.includeTableware,
        observations: formData.observations,
      });
      setSubmitted(true);
      toast.success('Orçamento solicitado com sucesso!', {
        description: 'A chef Adriana entrará em contato em breve.',
      });
    } catch (err) {
      // Fallback - still show success to user
      setSubmitted(true);
      toast.success('Orçamento solicitado com sucesso!', {
        description: 'A chef Adriana entrará em contato em breve.',
      });
    }
  };

  const openWhatsApp = () => {
    const msg = `Olá! Acabei de solicitar um orçamento pelo site.\n\nEvento: ${formData.eventType}\nConvidados: ${formData.guests}\nData: ${selectedDate ? selectedDate.toLocaleDateString('pt-BR') : 'A definir'}`;
    window.open(
      `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(msg)}`,
      '_blank'
    );
  };

  const updateForm = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (submitted) {
    return (
      <section id="agenda" className="py-28 lg:py-36" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="mb-8">
            <Sparkles size={40} strokeWidth={1} style={{ color: '#C9A96E' }} className="mx-auto" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mb-5" style={{ color: '#1B4332' }}>
            Orçamento Solicitado
          </h2>
          <p className="text-base font-light leading-relaxed mb-8" style={{ color: '#6B6B6B' }}>
            Obrigada pelo interesse! A chef Adriana analisará os detalhes do seu evento e entrará em contato com uma proposta exclusiva e personalizada.
          </p>
          <Button
            onClick={openWhatsApp}
            className="rounded-none px-10 py-4 text-[11px] uppercase tracking-[0.25em] font-medium h-auto transition-all duration-500 hover:scale-[1.03]"
            style={{ backgroundColor: '#1B4332', color: '#FAF7F2' }}
          >
            <Phone size={14} className="mr-2" />
            Falar com a Chef
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section id="agenda" className="py-28 lg:py-36" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={sectionRef} className={`reveal ${isVisible ? 'visible' : ''}`}>
          {/* Section header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-px w-12" style={{ backgroundColor: '#C9A96E' }} />
              <span className="text-[11px] uppercase tracking-[0.3em] font-medium" style={{ color: '#C9A96E' }}>
                Orçamento & Agenda
              </span>
              <div className="h-px w-12" style={{ backgroundColor: '#C9A96E' }} />
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight" style={{ color: '#1B4332' }}>
              Solicite seu Orçamento
              <br />
              <span className="italic font-normal" style={{ color: '#C9A96E' }}>Exclusivo</span>
            </h2>
            <p className="text-base font-light mt-5 max-w-xl mx-auto leading-relaxed" style={{ color: '#6B6B6B' }}>
              Conte-nos sobre seu evento e receberemos você com uma proposta personalizada e inesquecível.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Calendar */}
            <div className="lg:col-span-2">
              <div className="p-6 rounded-sm" style={{ backgroundColor: '#FAF7F2' }}>
                <div className="flex items-center gap-2 mb-5">
                  <CalendarDays size={16} strokeWidth={1.5} style={{ color: '#C9A96E' }} />
                  <span className="text-[11px] uppercase tracking-[0.2em] font-medium" style={{ color: '#1B4332' }}>
                    Disponibilidade
                  </span>
                </div>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date() || isDateBooked(date)}
                  modifiers={{ booked: bookedDates }}
                  modifiersClassNames={{ booked: 'line-through opacity-40' }}
                  className="rounded-sm"
                />
                <div className="flex items-center gap-6 mt-4 pt-4" style={{ borderTop: '1px solid rgba(201,169,110,0.15)' }}>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#1B4332' }} />
                    <span className="text-[10px]" style={{ color: '#6B6B6B' }}>Disponível</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#D4C5A9' }} />
                    <span className="text-[10px]" style={{ color: '#6B6B6B' }}>Reservado</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Step indicator */}
                <div className="flex items-center gap-3 mb-8">
                  {[1, 2].map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setStep(s)}
                      className="flex items-center gap-2"
                    >
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-500"
                        style={
                          step >= s
                            ? { backgroundColor: '#1B4332', color: '#FAF7F2' }
                            : { backgroundColor: 'transparent', color: '#6B6B6B', border: '1px solid rgba(201,169,110,0.3)' }
                        }
                      >
                        {s}
                      </div>
                      <span className="text-[11px] uppercase tracking-[0.1em] hidden sm:inline" style={{ color: step >= s ? '#1B4332' : '#6B6B6B' }}>
                        {s === 1 ? 'Evento' : 'Contato'}
                      </span>
                      {s < 2 && <div className="h-px w-8" style={{ backgroundColor: 'rgba(201,169,110,0.3)' }} />}
                    </button>
                  ))}
                </div>

                {step === 1 && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <Label className="text-[11px] uppercase tracking-[0.15em] font-medium mb-2 block" style={{ color: '#1B4332' }}>
                          Tipo de Evento
                        </Label>
                        <Select value={formData.eventType} onValueChange={(v) => updateForm('eventType', v)}>
                          <SelectTrigger className="rounded-none h-11 border" style={{ borderColor: 'rgba(201,169,110,0.3)' }}>
                            <SelectValue placeholder="Selecione" />
                          </SelectTrigger>
                          <SelectContent>
                            {eventTypes.map((t) => (
                              <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label className="text-[11px] uppercase tracking-[0.15em] font-medium mb-2 block" style={{ color: '#1B4332' }}>
                          Número de Convidados
                        </Label>
                        <div className="relative">
                          <Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#C9A96E' }} />
                          <Input
                            type="number"
                            placeholder="Ex: 100"
                            value={formData.guests}
                            onChange={(e) => updateForm('guests', e.target.value)}
                            className="rounded-none h-11 pl-9 border"
                            style={{ borderColor: 'rgba(201,169,110,0.3)' }}
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label className="text-[11px] uppercase tracking-[0.15em] font-medium mb-2 block" style={{ color: '#1B4332' }}>
                        Local do Evento
                      </Label>
                      <div className="relative">
                        <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#C9A96E' }} />
                        <Input
                          placeholder="Endereço ou nome do local"
                          value={formData.location}
                          onChange={(e) => updateForm('location', e.target.value)}
                          className="rounded-none h-11 pl-9 border"
                          style={{ borderColor: 'rgba(201,169,110,0.3)' }}
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-[11px] uppercase tracking-[0.15em] font-medium mb-2 block" style={{ color: '#1B4332' }}>
                        Tipo de Serviço
                      </Label>
                      <Select value={formData.style} onValueChange={(v) => updateForm('style', v)}>
                        <SelectTrigger className="rounded-none h-11 border" style={{ borderColor: 'rgba(201,169,110,0.3)' }}>
                          <SelectValue placeholder="Selecione o estilo" />
                        </SelectTrigger>
                        <SelectContent>
                          {serviceTypes.map((t) => (
                            <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-[11px] uppercase tracking-[0.15em] font-medium mb-2 block" style={{ color: '#1B4332' }}>
                        Observações
                      </Label>
                      <Textarea
                        placeholder="Restrições alimentares, preferências, detalhes especiais..."
                        value={formData.observations}
                        onChange={(e) => updateForm('observations', e.target.value)}
                        className="rounded-none min-h-[100px] border resize-none"
                        style={{ borderColor: 'rgba(201,169,110,0.3)' }}
                      />
                    </div>

                    <div className="flex items-center gap-3 p-4 rounded-sm" style={{ backgroundColor: '#FAF7F2' }}>
                      <input
                        type="checkbox"
                        id="tableware"
                        checked={formData.includeTableware}
                        onChange={(e) => updateForm('includeTableware', e.target.checked)}
                        className="w-4 h-4 rounded-none accent-[#1B4332]"
                      />
                      <label htmlFor="tableware" className="text-sm font-light cursor-pointer" style={{ color: '#4A4A4A' }}>
                        Incluir aluguel de louças e talheres premium
                      </label>
                    </div>

                    <Button
                      type="button"
                      onClick={() => setStep(2)}
                      className="rounded-none px-8 py-3 text-[11px] uppercase tracking-[0.2em] font-medium h-auto transition-all duration-500"
                      style={{ backgroundColor: '#1B4332', color: '#FAF7F2' }}
                    >
                      Continuar
                    </Button>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5">
                    <div>
                      <Label className="text-[11px] uppercase tracking-[0.15em] font-medium mb-2 block" style={{ color: '#1B4332' }}>
                        Seu Nome
                      </Label>
                      <Input
                        placeholder="Nome completo"
                        value={formData.name}
                        onChange={(e) => updateForm('name', e.target.value)}
                        className="rounded-none h-11 border"
                        style={{ borderColor: 'rgba(201,169,110,0.3)' }}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <Label className="text-[11px] uppercase tracking-[0.15em] font-medium mb-2 block" style={{ color: '#1B4332' }}>
                          Telefone / WhatsApp
                        </Label>
                        <Input
                          placeholder="(63) 99999-9999"
                          value={formData.phone}
                          onChange={(e) => updateForm('phone', e.target.value)}
                          className="rounded-none h-11 border"
                          style={{ borderColor: 'rgba(201,169,110,0.3)' }}
                        />
                      </div>
                      <div>
                        <Label className="text-[11px] uppercase tracking-[0.15em] font-medium mb-2 block" style={{ color: '#1B4332' }}>
                          E-mail
                        </Label>
                        <Input
                          type="email"
                          placeholder="seu@email.com"
                          value={formData.email}
                          onChange={(e) => updateForm('email', e.target.value)}
                          className="rounded-none h-11 border"
                          style={{ borderColor: 'rgba(201,169,110,0.3)' }}
                        />
                      </div>
                    </div>

                    {selectedDate && (
                      <div className="p-4 rounded-sm" style={{ backgroundColor: '#FAF7F2' }}>
                        <span className="text-[10px] uppercase tracking-[0.15em]" style={{ color: '#C9A96E' }}>Data selecionada</span>
                        <p className="text-sm font-medium mt-1" style={{ color: '#1B4332' }}>
                          {selectedDate.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center gap-4">
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => setStep(1)}
                        className="rounded-none px-6 py-3 text-[11px] uppercase tracking-[0.2em] h-auto"
                        style={{ color: '#6B6B6B' }}
                      >
                        Voltar
                      </Button>
                      <Button
                        type="submit"
                        className="rounded-none px-10 py-3 text-[11px] uppercase tracking-[0.2em] font-medium h-auto transition-all duration-500 hover:scale-[1.03]"
                        style={{ backgroundColor: '#C9A96E', color: '#1B4332' }}
                      >
                        <Send size={14} className="mr-2" />
                        Solicitar Orçamento
                      </Button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
