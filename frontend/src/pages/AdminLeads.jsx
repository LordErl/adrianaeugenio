import { useState, useEffect } from 'react';
import axios from 'axios';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Phone, Mail, Calendar, Users, MapPin, Trash2, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const statusOptions = [
  { id: 'novo', label: 'Novo', bg: '#E8F5E9', color: '#1B4332' },
  { id: 'em_contato', label: 'Em Contato', bg: '#FFF8E1', color: '#8B7355' },
  { id: 'fechado', label: 'Fechado', bg: '#E3F2FD', color: '#1565C0' },
  { id: 'cancelado', label: 'Cancelado', bg: '#FFEBEE', color: '#C62828' },
];

const eventLabels = {
  corporativo: 'Corporativo',
  casamento: 'Casamento',
  aniversario: 'Aniversário',
  confraternizacao: 'Confraternização',
  coquetel: 'Coquetel',
  outro: 'Outro',
};

export default function AdminLeads() {
  const [leads, setLeads] = useState([]);
  const [filterStatus, setFilterStatus] = useState('todos');

  useEffect(() => { fetchLeads(); }, []);

  const fetchLeads = async () => {
    try {
      const res = await axios.get(`${API}/admin/leads`, { withCredentials: true });
      setLeads(res.data || []);
    } catch (e) { console.error(e); }
  };

  const updateStatus = async (leadId, status) => {
    try {
      await axios.put(`${API}/admin/leads/${leadId}/status`, { status }, { withCredentials: true });
      toast.success('Status atualizado!');
      fetchLeads();
    } catch (e) {
      toast.error('Erro ao atualizar status');
    }
  };

  const deleteLead = async (id) => {
    if (!window.confirm('Excluir este lead?')) return;
    try {
      await axios.delete(`${API}/admin/leads/${id}`, { withCredentials: true });
      toast.success('Lead excluído!');
      fetchLeads();
    } catch (e) {
      toast.error('Erro ao excluir');
    }
  };

  const openWhatsApp = (lead) => {
    const msg = `Olá ${lead.name}! Recebemos sua solicitação de orçamento para o evento. Vamos conversar sobre os detalhes?`;
    window.open(`https://wa.me/55${lead.phone?.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const filtered = filterStatus === 'todos' ? leads : leads.filter(l => l.status === filterStatus);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-semibold" style={{ color: '#1B4332' }}>Leads</h1>
          <p className="text-sm font-light mt-1" style={{ color: '#6B6B6B' }}>
            {leads.length} orçamentos recebidos · {leads.filter(l => l.status === 'novo').length} novos
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setFilterStatus('todos')}
          className="px-4 py-1.5 text-[10px] uppercase tracking-wider rounded-none border transition-all"
          style={filterStatus === 'todos' ? { backgroundColor: '#1B4332', color: '#FAF7F2', borderColor: '#1B4332' } : { borderColor: 'rgba(201,169,110,0.3)', color: '#6B6B6B' }}
        >Todos ({leads.length})</button>
        {statusOptions.map(s => {
          const count = leads.filter(l => l.status === s.id).length;
          return (
            <button
              key={s.id}
              onClick={() => setFilterStatus(s.id)}
              className="px-4 py-1.5 text-[10px] uppercase tracking-wider rounded-none border transition-all"
              style={filterStatus === s.id ? { backgroundColor: s.bg, color: s.color, borderColor: s.color } : { borderColor: 'rgba(201,169,110,0.3)', color: '#6B6B6B' }}
            >{s.label} ({count})</button>
          );
        })}
      </div>

      {/* Leads list */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 rounded-sm" style={{ backgroundColor: '#FFFFFF' }}>
          <p className="text-sm font-light" style={{ color: '#6B6B6B' }}>Nenhum lead encontrado.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(lead => {
            const st = statusOptions.find(s => s.id === lead.status) || statusOptions[0];
            return (
              <div key={lead.id} className="p-5 rounded-sm" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 2px 10px rgba(27,67,50,0.04)' }}>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-display text-base font-medium" style={{ color: '#1B4332' }}>{lead.name}</h3>
                      <span className="px-2 py-0.5 text-[9px] uppercase tracking-wider rounded-sm" style={{ backgroundColor: st.bg, color: st.color }}>
                        {st.label}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs font-light" style={{ color: '#6B6B6B' }}>
                      {lead.event_type && <span className="flex items-center gap-1"><Calendar size={12} /> {eventLabels[lead.event_type] || lead.event_type}</span>}
                      {lead.guests && <span className="flex items-center gap-1"><Users size={12} /> {lead.guests} convidados</span>}
                      {lead.location && <span className="flex items-center gap-1"><MapPin size={12} /> {lead.location}</span>}
                      {lead.phone && <span className="flex items-center gap-1"><Phone size={12} /> {lead.phone}</span>}
                      {lead.email && <span className="flex items-center gap-1"><Mail size={12} /> {lead.email}</span>}
                    </div>
                    {lead.observations && (
                      <p className="text-xs font-light mt-2 italic" style={{ color: '#8B8B8B' }}>"{lead.observations}"</p>
                    )}
                    <p className="text-[10px] mt-2" style={{ color: '#AAAAAA' }}>
                      {new Date(lead.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      {lead.event_date && ` · Evento: ${new Date(lead.event_date + 'T00:00:00').toLocaleDateString('pt-BR')}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Select value={lead.status} onValueChange={(v) => updateStatus(lead.id, v)}>
                      <SelectTrigger className="rounded-none w-36 h-9 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {statusOptions.map(s => <SelectItem key={s.id} value={s.id}>{s.label}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    {lead.phone && (
                      <button onClick={() => openWhatsApp(lead)} className="p-2 rounded-sm transition-all" style={{ backgroundColor: '#E8F5E9' }}>
                        <ExternalLink size={14} style={{ color: '#1B4332' }} />
                      </button>
                    )}
                    <button onClick={() => deleteLead(lead.id)} className="p-2 rounded-sm transition-all" style={{ backgroundColor: '#FFEBEE' }}>
                      <Trash2 size={14} style={{ color: '#C62828' }} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
