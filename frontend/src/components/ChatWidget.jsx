import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { chatResponses, siteConfig } from '../data/mock';

const quickActions = [
  { label: 'Cardápio', key: 'menu' },
  { label: 'Preços', key: 'pricing' },
  { label: 'Louças', key: 'tableware' },
  { label: 'Disponibilidade', key: 'availability' },
];

export const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: chatResponses.greeting }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text) => {
    if (!text.trim()) return;

    // Add user message
    setMessages(prev => [...prev, { type: 'user', text }]);
    setInput('');

    // Mock AI response - will be replaced by backend
    setTimeout(() => {
      const lowerText = text.toLowerCase();
      let response = chatResponses.default;

      if (lowerText.includes('cardápio') || lowerText.includes('menu') || lowerText.includes('prato')) {
        response = chatResponses.menu;
      } else if (lowerText.includes('preço') || lowerText.includes('valor') || lowerText.includes('orçamento') || lowerText.includes('custo')) {
        response = chatResponses.pricing;
      } else if (lowerText.includes('louça') || lowerText.includes('talher') || lowerText.includes('bandeja')) {
        response = chatResponses.tableware;
      } else if (lowerText.includes('data') || lowerText.includes('dispon') || lowerText.includes('agenda')) {
        response = chatResponses.availability;
      }

      setMessages(prev => [...prev, { type: 'bot', text: response }]);
    }, 800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const openWhatsApp = () => {
    window.open(
      `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent('Olá! Vim pelo assistente virtual do site.')}`,
      '_blank'
    );
  };

  return (
    <>
      {/* Chat bubble */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-500 hover:scale-105"
          style={{ backgroundColor: '#1B4332' }}
        >
          <MessageCircle size={22} strokeWidth={1.5} style={{ color: '#FAF7F2' }} />
          {/* Pulse ring */}
          <span
            className="absolute inset-0 rounded-full animate-ping"
            style={{ backgroundColor: 'rgba(27,67,50,0.3)' }}
          />
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div
          className="fixed bottom-6 right-6 z-50 w-[360px] max-h-[520px] rounded-sm shadow-2xl flex flex-col chat-enter overflow-hidden"
          style={{ backgroundColor: '#FFFFFF' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4" style={{ backgroundColor: '#1B4332' }}>
            <div>
              <span className="font-display text-sm font-medium block" style={{ color: '#FAF7F2' }}>
                Assistente Adriana Eugênio
              </span>
              <span className="text-[10px]" style={{ color: 'rgba(250,247,242,0.6)' }}>
                Atendimento consultivo
              </span>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1 transition-opacity duration-300 hover:opacity-70">
              <X size={18} style={{ color: '#FAF7F2' }} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ maxHeight: '320px', minHeight: '250px' }}>
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-3 text-sm font-light leading-relaxed rounded-sm ${
                    msg.type === 'user' ? '' : ''
                  }`}
                  style={
                    msg.type === 'user'
                      ? { backgroundColor: '#1B4332', color: '#FAF7F2' }
                      : { backgroundColor: '#FAF7F2', color: '#4A4A4A' }
                  }
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick actions */}
          <div className="px-4 pb-2 flex flex-wrap gap-2">
            {quickActions.map((action) => (
              <button
                key={action.key}
                onClick={() => sendMessage(action.label)}
                className="text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-none border transition-all duration-300"
                style={{ borderColor: 'rgba(201,169,110,0.3)', color: '#1B4332' }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#1B4332';
                  e.target.style.color = '#FAF7F2';
                  e.target.style.borderColor = '#1B4332';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = '#1B4332';
                  e.target.style.borderColor = 'rgba(201,169,110,0.3)';
                }}
              >
                {action.label}
              </button>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="px-4 pb-3 flex items-center gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escreva sua mensagem..."
              className="rounded-none flex-1 h-10 text-sm border"
              style={{ borderColor: 'rgba(201,169,110,0.3)' }}
            />
            <button
              type="submit"
              className="w-10 h-10 flex items-center justify-center rounded-none transition-all duration-300"
              style={{ backgroundColor: '#1B4332', color: '#FAF7F2' }}
            >
              <Send size={14} />
            </button>
          </form>

          {/* WhatsApp CTA */}
          <button
            onClick={openWhatsApp}
            className="mx-4 mb-4 py-2.5 rounded-none flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.15em] font-medium transition-all duration-500"
            style={{ backgroundColor: '#FAF7F2', color: '#1B4332' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#C9A96E';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#FAF7F2';
            }}
          >
            Falar pelo WhatsApp
            <ArrowRight size={12} />
          </button>
        </div>
      )}
    </>
  );
};
