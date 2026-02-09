import { useState, useEffect } from 'react';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Dialog, DialogContent, DialogTitle } from '../components/ui/dialog';
import { Plus, Trash2, Star } from 'lucide-react';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', role: '', text: '', rating: 5 });

  useEffect(() => { fetchTestimonials(); }, []);

  const fetchTestimonials = async () => {
    try {
      const res = await axios.get(`${API}/admin/testimonials`, { withCredentials: true });
      setTestimonials(res.data || []);
    } catch (e) { console.error(e); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/admin/testimonials`, form, { withCredentials: true });
      toast.success('Depoimento adicionado!');
      setShowForm(false);
      setForm({ name: '', role: '', text: '', rating: 5 });
      fetchTestimonials();
    } catch (e) {
      toast.error('Erro ao adicionar');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Excluir este depoimento?')) return;
    try {
      await axios.delete(`${API}/admin/testimonials/${id}`, { withCredentials: true });
      toast.success('Depoimento excluído!');
      fetchTestimonials();
    } catch (e) {
      toast.error('Erro ao excluir');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-semibold" style={{ color: '#1B4332' }}>Depoimentos</h1>
          <p className="text-sm font-light mt-1" style={{ color: '#6B6B6B' }}>Gerencie prova social</p>
        </div>
        <Button
          onClick={() => setShowForm(true)}
          className="rounded-none text-[11px] uppercase tracking-wider h-auto py-2.5 px-5"
          style={{ backgroundColor: '#1B4332', color: '#FAF7F2' }}
        >
          <Plus size={14} className="mr-2" /> Novo Depoimento
        </Button>
      </div>

      {testimonials.length === 0 ? (
        <div className="text-center py-16 rounded-sm" style={{ backgroundColor: '#FFFFFF' }}>
          <p className="text-sm font-light" style={{ color: '#6B6B6B' }}>Nenhum depoimento cadastrado.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map(t => (
            <div key={t.id} className="p-6 rounded-sm" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 2px 10px rgba(27,67,50,0.04)' }}>
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={12} fill="#C9A96E" strokeWidth={0} />
                ))}
              </div>
              <p className="text-sm font-light leading-relaxed mb-4" style={{ color: '#4A4A4A' }}>"{t.text}"</p>
              <div className="pt-3" style={{ borderTop: '1px solid rgba(201,169,110,0.1)' }}>
                <p className="font-display text-sm font-medium" style={{ color: '#1B4332' }}>{t.name}</p>
                <p className="text-[11px] font-light" style={{ color: '#6B6B6B' }}>{t.role}</p>
              </div>
              <button onClick={() => handleDelete(t.id)} className="flex items-center gap-1 mt-3 text-[10px] uppercase tracking-wider" style={{ color: '#C62828' }}>
                <Trash2 size={12} /> Excluir
              </button>
            </div>
          ))}
        </div>
      )}

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-md" style={{ backgroundColor: '#FAF7F2' }}>
          <DialogTitle className="font-display text-xl font-semibold" style={{ color: '#1B4332' }}>Novo Depoimento</DialogTitle>
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div>
              <Label className="text-[11px] uppercase tracking-wider mb-1.5 block" style={{ color: '#1B4332' }}>Nome</Label>
              <Input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required className="rounded-none" />
            </div>
            <div>
              <Label className="text-[11px] uppercase tracking-wider mb-1.5 block" style={{ color: '#1B4332' }}>Cargo / Relação</Label>
              <Input value={form.role} onChange={e => setForm(p => ({ ...p, role: e.target.value }))} placeholder="Ex: Noiva, Diretor, etc" className="rounded-none" />
            </div>
            <div>
              <Label className="text-[11px] uppercase tracking-wider mb-1.5 block" style={{ color: '#1B4332' }}>Depoimento</Label>
              <Textarea value={form.text} onChange={e => setForm(p => ({ ...p, text: e.target.value }))} required className="rounded-none resize-none" rows={4} />
            </div>
            <div>
              <Label className="text-[11px] uppercase tracking-wider mb-1.5 block" style={{ color: '#1B4332' }}>Avaliação</Label>
              <div className="flex gap-1">
                {[1,2,3,4,5].map(n => (
                  <button
                    type="button" key={n}
                    onClick={() => setForm(p => ({ ...p, rating: n }))}
                  >
                    <Star size={20} fill={n <= form.rating ? '#C9A96E' : 'transparent'} stroke={n <= form.rating ? '#C9A96E' : '#CCC'} strokeWidth={1.5} />
                  </button>
                ))}
              </div>
            </div>
            <Button type="submit" className="w-full rounded-none" style={{ backgroundColor: '#1B4332', color: '#FAF7F2' }}>Adicionar</Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
