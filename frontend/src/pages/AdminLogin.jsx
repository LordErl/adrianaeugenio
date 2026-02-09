import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { LogIn } from 'lucide-react';

export default function AdminLogin() {
  const { login } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center px-6" style={{ backgroundColor: '#FAF7F2' }}>
      <div className="max-w-sm w-full text-center">
        <div className="mb-10">
          <h1 className="font-display text-3xl font-semibold" style={{ color: '#1B4332' }}>
            Adriana Eugênio
          </h1>
          <span className="text-[10px] uppercase tracking-[0.3em]" style={{ color: '#C9A96E' }}>
            Painel Administrativo
          </span>
        </div>

        <div className="p-8 rounded-sm" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 30px rgba(27,67,50,0.06)' }}>
          <p className="text-sm font-light mb-8 leading-relaxed" style={{ color: '#6B6B6B' }}>
            Acesse o painel para gerenciar cardápio, leads, agenda e conteúdo do site.
          </p>
          <Button
            onClick={login}
            className="w-full rounded-none py-3 text-[11px] uppercase tracking-[0.2em] font-medium h-auto transition-all duration-500 hover:scale-[1.02]"
            style={{ backgroundColor: '#1B4332', color: '#FAF7F2' }}
          >
            <LogIn size={16} className="mr-2" />
            Entrar com Google
          </Button>
        </div>

        <a href="/" className="inline-block mt-6 text-xs font-light" style={{ color: '#6B6B6B' }}>
          ← Voltar ao site
        </a>
      </div>
    </div>
  );
}
