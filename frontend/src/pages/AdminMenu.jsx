import { useState, useEffect } from 'react';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogTitle } from '../components/ui/dialog';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { Plus, Pencil, Trash2, X, Leaf } from 'lucide-react';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const categories = [
  { id: 'frios', name: 'Frios' },
  { id: 'salgados', name: 'Salgados' },
  { id: 'quiches', name: 'Quiches' },
  { id: 'quentes', name: 'Quentes' },
  { id: 'especiais', name: 'Menus Especiais' },
];

const dietaryOptions = ['Sem glúten', 'Vegetariano', 'Vegano', 'Sem lactose', 'Low carb'];

export default function AdminMenu() {
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState({
    name: '', category: '', description: '', image: '', dietary: [], featured: false, price: ''
  });
  const [filterCat, setFilterCat] = useState('todos');

  useEffect(() => { fetchItems(); }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get(`${API}/admin/menu`, { withCredentials: true });
      setItems(res.data || []);
    } catch (e) { console.error(e); }
  };

  const resetForm = () => {
    setForm({ name: '', category: '', description: '', image: '', dietary: [], featured: false, price: '' });
    setEditingItem(null);
    setShowForm(false);
  };

  const openEdit = (item) => {
    setForm({
      name: item.name || '',
      category: item.category || '',
      description: item.description || '',
      image: item.image || '',
      dietary: item.dietary || [],
      featured: item.featured || false,
      price: item.price ? String(item.price) : ''
    });
    setEditingItem(item);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { ...form, price: form.price ? parseFloat(form.price) : null };
    try {
      if (editingItem) {
        await axios.put(`${API}/admin/menu/${editingItem.id}`, data, { withCredentials: true });
        toast.success('Item atualizado!');
      } else {
        await axios.post(`${API}/admin/menu`, data, { withCredentials: true });
        toast.success('Item criado!');
      }
      resetForm();
      fetchItems();
    } catch (e) {
      toast.error('Erro ao salvar item');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir?')) return;
    try {
      await axios.delete(`${API}/admin/menu/${id}`, { withCredentials: true });
      toast.success('Item excluído!');
      fetchItems();
    } catch (e) {
      toast.error('Erro ao excluir');
    }
  };

  const toggleDietary = (tag) => {
    setForm(prev => ({
      ...prev,
      dietary: prev.dietary.includes(tag)
        ? prev.dietary.filter(d => d !== tag)
        : [...prev.dietary, tag]
    }));
  };

  const filtered = filterCat === 'todos' ? items : items.filter(i => i.category === filterCat);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-semibold" style={{ color: '#1B4332' }}>Cardápio</h1>
          <p className="text-sm font-light mt-1" style={{ color: '#6B6B6B' }}>Gerencie os itens do cardápio</p>
        </div>
        <Button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="rounded-none text-[11px] uppercase tracking-wider h-auto py-2.5 px-5"
          style={{ backgroundColor: '#1B4332', color: '#FAF7F2' }}
        >
          <Plus size={14} className="mr-2" /> Novo Item
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setFilterCat('todos')}
          className="px-4 py-1.5 text-[10px] uppercase tracking-wider rounded-none border transition-all"
          style={filterCat === 'todos' ? { backgroundColor: '#1B4332', color: '#FAF7F2', borderColor: '#1B4332' } : { borderColor: 'rgba(201,169,110,0.3)', color: '#6B6B6B' }}
        >Todos ({items.length})</button>
        {categories.map(c => {
          const count = items.filter(i => i.category === c.id).length;
          return (
            <button
              key={c.id}
              onClick={() => setFilterCat(c.id)}
              className="px-4 py-1.5 text-[10px] uppercase tracking-wider rounded-none border transition-all"
              style={filterCat === c.id ? { backgroundColor: '#1B4332', color: '#FAF7F2', borderColor: '#1B4332' } : { borderColor: 'rgba(201,169,110,0.3)', color: '#6B6B6B' }}
            >{c.name} ({count})</button>
          );
        })}
      </div>

      {/* Items grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 rounded-sm" style={{ backgroundColor: '#FFFFFF' }}>
          <p className="text-sm font-light" style={{ color: '#6B6B6B' }}>Nenhum item no cardápio. Comece adicionando!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(item => (
            <div key={item.id} className="rounded-sm overflow-hidden" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 2px 10px rgba(27,67,50,0.04)' }}>
              {item.image && <img src={item.image} alt={item.name} className="w-full h-40 object-cover" />}
              <div className="p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-base font-medium" style={{ color: '#1B4332' }}>{item.name}</h3>
                    <span className="text-[10px] uppercase tracking-wider" style={{ color: '#C9A96E' }}>{item.category}</span>
                  </div>
                  {item.price && <span className="font-display text-sm font-medium" style={{ color: '#1B4332' }}>R$ {Number(item.price).toFixed(2)}</span>}
                </div>
                <p className="text-xs font-light mt-2 line-clamp-2" style={{ color: '#6B6B6B' }}>{item.description}</p>
                <div className="flex items-center gap-2 mt-3">
                  {item.featured && <Badge className="rounded-none text-[8px] px-2" style={{ backgroundColor: '#C9A96E', color: '#1B4332' }}>Destaque</Badge>}
                  {(item.dietary || []).map(d => (
                    <span key={d} className="flex items-center gap-0.5 text-[9px] px-1.5 py-0.5" style={{ backgroundColor: 'rgba(27,67,50,0.06)', color: '#1B4332' }}>
                      <Leaf size={8} /> {d}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 mt-4 pt-3" style={{ borderTop: '1px solid rgba(201,169,110,0.1)' }}>
                  <button onClick={() => openEdit(item)} className="flex items-center gap-1 text-[10px] uppercase tracking-wider" style={{ color: '#1B4332' }}>
                    <Pencil size={12} /> Editar
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="flex items-center gap-1 text-[10px] uppercase tracking-wider ml-auto" style={{ color: '#C62828' }}>
                    <Trash2 size={12} /> Excluir
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Form Dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto" style={{ backgroundColor: '#FAF7F2' }}>
          <DialogTitle className="font-display text-xl font-semibold" style={{ color: '#1B4332' }}>
            {editingItem ? 'Editar Item' : 'Novo Item do Cardápio'}
          </DialogTitle>
          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div>
              <Label className="text-[11px] uppercase tracking-wider mb-1.5 block" style={{ color: '#1B4332' }}>Nome</Label>
              <Input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required className="rounded-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-[11px] uppercase tracking-wider mb-1.5 block" style={{ color: '#1B4332' }}>Categoria</Label>
                <Select value={form.category} onValueChange={v => setForm(p => ({ ...p, category: v }))}>
                  <SelectTrigger className="rounded-none"><SelectValue placeholder="Selecione" /></SelectTrigger>
                  <SelectContent>
                    {categories.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-[11px] uppercase tracking-wider mb-1.5 block" style={{ color: '#1B4332' }}>Preço (R$)</Label>
                <Input type="number" step="0.01" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} className="rounded-none" />
              </div>
            </div>
            <div>
              <Label className="text-[11px] uppercase tracking-wider mb-1.5 block" style={{ color: '#1B4332' }}>Descrição</Label>
              <Textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} className="rounded-none resize-none" rows={3} />
            </div>
            <div>
              <Label className="text-[11px] uppercase tracking-wider mb-1.5 block" style={{ color: '#1B4332' }}>URL da Imagem</Label>
              <Input value={form.image} onChange={e => setForm(p => ({ ...p, image: e.target.value }))} placeholder="https://..." className="rounded-none" />
            </div>
            <div>
              <Label className="text-[11px] uppercase tracking-wider mb-1.5 block" style={{ color: '#1B4332' }}>Restrições</Label>
              <div className="flex flex-wrap gap-2">
                {dietaryOptions.map(d => (
                  <button
                    type="button" key={d}
                    onClick={() => toggleDietary(d)}
                    className="px-3 py-1 text-[10px] uppercase tracking-wider rounded-none border transition-all"
                    style={form.dietary.includes(d) ? { backgroundColor: '#1B4332', color: '#FAF7F2', borderColor: '#1B4332' } : { borderColor: 'rgba(201,169,110,0.3)', color: '#6B6B6B' }}
                  >{d}</button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Switch checked={form.featured} onCheckedChange={v => setForm(p => ({ ...p, featured: v }))} />
              <Label className="text-sm font-light" style={{ color: '#4A4A4A' }}>Item em destaque</Label>
            </div>
            <div className="flex gap-3 pt-4">
              <Button type="button" variant="ghost" onClick={resetForm} className="rounded-none">Cancelar</Button>
              <Button type="submit" className="rounded-none flex-1" style={{ backgroundColor: '#1B4332', color: '#FAF7F2' }}>
                {editingItem ? 'Salvar Alterações' : 'Criar Item'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
