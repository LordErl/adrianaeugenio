import { useState, useEffect } from 'react';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogTitle } from '../components/ui/dialog';
import { Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const galleryCategories = [
  { id: 'corporativo', name: 'Corporativo Premium' },
  { id: 'social', name: 'Eventos Sociais' },
  { id: 'coqueteis', name: 'Coquetéis' },
];

export default function AdminGallery() {
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', category: '', image: '', description: '' });

  useEffect(() => { fetchEvents(); }, []);

  const fetchEvents = async () => {
    try {
      const res = await axios.get(`${API}/admin/events`, { withCredentials: true });
      setEvents(res.data || []);
    } catch (e) { console.error(e); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/admin/events`, form, { withCredentials: true });
      toast.success('Evento adicionado!');
      setShowForm(false);
      setForm({ title: '', category: '', image: '', description: '' });
      fetchEvents();
    } catch (e) {
      toast.error('Erro ao adicionar');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Excluir este evento?')) return;
    try {
      await axios.delete(`${API}/admin/events/${id}`, { withCredentials: true });
      toast.success('Evento excluído!');
      fetchEvents();
    } catch (e) {
      toast.error('Erro ao excluir');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-semibold" style={{ color: '#1B4332' }}>Galeria</h1>
          <p className="text-sm font-light mt-1" style={{ color: '#6B6B6B' }}>Gerencie fotos dos eventos</p>
        </div>
        <Button
          onClick={() => setShowForm(true)}
          className="rounded-none text-[11px] uppercase tracking-wider h-auto py-2.5 px-5"
          style={{ backgroundColor: '#1B4332', color: '#FAF7F2' }}
        >
          <Plus size={14} className="mr-2" /> Novo Evento
        </Button>
      </div>

      {events.length === 0 ? (
        <div className="text-center py-16 rounded-sm" style={{ backgroundColor: '#FFFFFF' }}>
          <p className="text-sm font-light" style={{ color: '#6B6B6B' }}>Nenhum evento na galeria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {events.map(event => (
            <div key={event.id} className="rounded-sm overflow-hidden group relative" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 2px 10px rgba(27,67,50,0.04)' }}>
              <img src={event.image} alt={event.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <span className="text-[10px] uppercase tracking-wider" style={{ color: '#C9A96E' }}>{event.category}</span>
                <h3 className="font-display text-base font-medium mt-1" style={{ color: '#1B4332' }}>{event.title}</h3>
                <p className="text-xs font-light mt-1 line-clamp-2" style={{ color: '#6B6B6B' }}>{event.description}</p>
                <button onClick={() => handleDelete(event.id)} className="flex items-center gap-1 mt-3 text-[10px] uppercase tracking-wider" style={{ color: '#C62828' }}>
                  <Trash2 size={12} /> Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-md" style={{ backgroundColor: '#FAF7F2' }}>
          <DialogTitle className="font-display text-xl font-semibold" style={{ color: '#1B4332' }}>Novo Evento</DialogTitle>
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div>
              <Label className="text-[11px] uppercase tracking-wider mb-1.5 block" style={{ color: '#1B4332' }}>Título</Label>
              <Input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} required className="rounded-none" />
            </div>
            <div>
              <Label className="text-[11px] uppercase tracking-wider mb-1.5 block" style={{ color: '#1B4332' }}>Categoria</Label>
              <Select value={form.category} onValueChange={v => setForm(p => ({ ...p, category: v }))}>
                <SelectTrigger className="rounded-none"><SelectValue placeholder="Selecione" /></SelectTrigger>
                <SelectContent>
                  {galleryCategories.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-[11px] uppercase tracking-wider mb-1.5 block" style={{ color: '#1B4332' }}>URL da Imagem</Label>
              <Input value={form.image} onChange={e => setForm(p => ({ ...p, image: e.target.value }))} required placeholder="https://..." className="rounded-none" />
            </div>
            <div>
              <Label className="text-[11px] uppercase tracking-wider mb-1.5 block" style={{ color: '#1B4332' }}>Descrição</Label>
              <Textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} className="rounded-none resize-none" rows={2} />
            </div>
            <Button type="submit" className="w-full rounded-none" style={{ backgroundColor: '#1B4332', color: '#FAF7F2' }}>Adicionar</Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
