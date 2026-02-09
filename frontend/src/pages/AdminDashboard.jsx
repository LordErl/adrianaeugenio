import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { LayoutDashboard, UtensilsCrossed, Users, CalendarDays, Star, ArrowRight, TrendingUp } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [recentLeads, setRecentLeads] = useState([]);

  useEffect(() => {
    fetchStats();
    fetchRecentLeads();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get(`${API}/admin/stats`, { withCredentials: true });
      setStats(res.data);
    } catch (e) { console.error(e); }
  };

  const fetchRecentLeads = async () => {
    try {
      const res = await axios.get(`${API}/admin/leads`, { withCredentials: true });
      setRecentLeads((res.data || []).slice(0, 5));
    } catch (e) { console.error(e); }
  };

  const statCards = [
    { label: 'Itens no Cardápio', value: stats?.menu_items || 0, icon: UtensilsCrossed, color: '#1B4332' },
    { label: 'Leads Novos', value: stats?.new_leads || 0, icon: TrendingUp, color: '#C9A96E' },
    { label: 'Total de Leads', value: stats?.total_leads || 0, icon: Users, color: '#4A7C6F' },
    { label: 'Datas Reservadas', value: stats?.bookings || 0, icon: CalendarDays, color: '#8B7355' },
    { label: 'Depoimentos', value: stats?.testimonials || 0, icon: Star, color: '#6B8E7B' },
  ];

  const statusLabels = {
    novo: { label: 'Novo', bg: '#E8F5E9', color: '#1B4332' },
    em_contato: { label: 'Em Contato', bg: '#FFF8E1', color: '#8B7355' },
    fechado: { label: 'Fechado', bg: '#E3F2FD', color: '#1565C0' },
    cancelado: { label: 'Cancelado', bg: '#FFEBEE', color: '#C62828' },
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-semibold" style={{ color: '#1B4332' }}>
          Olá, {user?.name?.split(' ')[0] || 'Admin'}
        </h1>
        <p className="text-sm font-light mt-1" style={{ color: '#6B6B6B' }}>
          Painel de gerenciamento do buffet
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="p-5 rounded-sm transition-all duration-300 hover:-translate-y-0.5"
            style={{ backgroundColor: '#FFFFFF', boxShadow: '0 2px 15px rgba(27,67,50,0.04)' }}
          >
            <card.icon size={20} strokeWidth={1.5} style={{ color: card.color }} className="mb-3" />
            <p className="font-display text-2xl font-semibold" style={{ color: '#1B4332' }}>{card.value}</p>
            <p className="text-[10px] uppercase tracking-wider mt-1" style={{ color: '#6B6B6B' }}>{card.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Leads */}
      <div className="rounded-sm p-6" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 2px 15px rgba(27,67,50,0.04)' }}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-lg font-medium" style={{ color: '#1B4332' }}>Leads Recentes</h2>
          <button
            onClick={() => navigate('/admin/leads')}
            className="flex items-center gap-1 text-[11px] uppercase tracking-wider font-medium transition-all duration-300"
            style={{ color: '#C9A96E' }}
          >
            Ver todos <ArrowRight size={14} />
          </button>
        </div>
        {recentLeads.length === 0 ? (
          <p className="text-sm font-light py-8 text-center" style={{ color: '#6B6B6B' }}>
            Nenhum lead ainda. Eles aparecerão aqui quando clientes solicitarem orçamentos.
          </p>
        ) : (
          <div className="space-y-3">
            {recentLeads.map((lead) => {
              const st = statusLabels[lead.status] || statusLabels.novo;
              return (
                <div key={lead.id} className="flex items-center justify-between py-3 px-4 rounded-sm" style={{ backgroundColor: '#FAF7F2' }}>
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#1B4332' }}>{lead.name}</p>
                    <p className="text-[11px] font-light" style={{ color: '#6B6B6B' }}>
                      {lead.event_type || 'N/A'} · {lead.guests || '?'} convidados
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className="px-2 py-1 text-[10px] uppercase tracking-wider rounded-sm"
                      style={{ backgroundColor: st.bg, color: st.color }}
                    >
                      {st.label}
                    </span>
                    <span className="text-[10px]" style={{ color: '#6B6B6B' }}>
                      {new Date(lead.created_at).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
