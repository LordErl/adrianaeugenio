import { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { MessageCircle, X, Send, ArrowRight } from 'lucide-react';
import { Input } from './ui/input';
import { siteConfig } from '../data/mock';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const quickActions = [
  { label: 'Cardápio', key: 'menu' },
  { label: 'Preços', key: 'pricing' },
  { label: 'Louças', key: 'tableware' },
  { label: 'Disponibilidade', key: 'availability' },
];

export const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: 'Olá! Sou a assistente virtual do Adriana Eugênio Buffet. Como posso ajudar você a criar uma experiência gastronômica inesquecível?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    if (!text.trim() || loading) return;

    setMessages(prev => [...prev, { type: 'user', text }]);
    setInput('');
    setLoading(true);

    try {
      const response = await axios.post(`${API}/chat`, {
        message: text,
        session_id: sessionId
      });

      setMessages(prev => [...prev, { type: 'bot', text: response.data.response }]);
      if (response.data.session_id) setSessionId(response.data.session_id);
    } catch {
      setMessages(prev => [...prev, {
        type: 'bot',
        text: 'Que ótima pergunta! Para uma resposta mais personalizada, recomendo falar diretamente com nossa equipe pelo WhatsApp: +55 63 99133-8936'
      }]);
    } finally {
      setLoading(false);
    }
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
                  className="max-w-[80%] px-4 py-3 text-sm font-light leading-relaxed rounded-sm"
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
            {loading && (
              <div className="flex justify-start">
                <div className="px-4 py-3 rounded-sm" style={{ backgroundColor: '#FAF7F2' }}>
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ backgroundColor: '#C9A96E', animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ backgroundColor: '#C9A96E', animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ backgroundColor: '#C9A96E', animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick actions */}
          <div className="px-4 pb-2 flex flex-wrap gap-2">
            {quickActions.map((action) => (
              <button
                key={action.key}
                onClick={() => sendMessage(action.label)}
                disabled={loading}
                className="text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-none border transition-all duration-300 disabled:opacity-50"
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
              disabled={loading}
              className="rounded-none flex-1 h-10 text-sm border"
              style={{ borderColor: 'rgba(201,169,110,0.3)' }}
            />
            <button
              type="submit"
              disabled={loading}
              className="w-10 h-10 flex items-center justify-center rounded-none transition-all duration-300 disabled:opacity-50"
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
