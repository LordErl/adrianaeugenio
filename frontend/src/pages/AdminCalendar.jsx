import { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar } from '../components/ui/calendar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Dialog, DialogContent, DialogTitle } from '../components/ui/dialog';
import { Plus, Trash2, CalendarDays } from 'lucide-react';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function AdminCalendar() {
  const [bookings, setBookings] = useState([]);
  const [selectedDate, setSelectedDate] = useState(undefined);
  const [showForm, setShowForm] = useState(false);
  const [newBooking, setNewBooking] = useState({ event_date: '', title: '' });

  useEffect(() => { fetchBookings(); }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get(`${API}/admin/calendar`, { withCredentials: true });
      setBookings(res.data || []);
    } catch (e) { console.error(e); }
  };

  const handleAddBooking = async (e) => {
    e.preventDefault();
    const dateStr = selectedDate
      ? selectedDate.toISOString().split('T')[0]
      : newBooking.event_date;
    if (!dateStr) { toast.error('Selecione uma data'); return; }
    try {
      await axios.post(`${API}/admin/calendar`, {
        event_date: dateStr,
        title: newBooking.title || 'Reservado'
      }, { withCredentials: true });
      toast.success('Data reservada!');
      setShowForm(false);
      setNewBooking({ event_date: '', title: '' });
      fetchBookings();
    } catch (e) {
      toast.error('Erro ao reservar data');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Liberar esta data?')) return;
    try {
      await axios.delete(`${API}/admin/calendar/${id}`, { withCredentials: true });
      toast.success('Data liberada!');
      fetchBookings();
    } catch (e) {
      toast.error('Erro ao liberar');
    }
  };

  const bookedDates = bookings.map(b => new Date(b.event_date + 'T00:00:00'));

  const isBooked = (date) => {
    return bookedDates.some(d =>
      d.getFullYear() === date.getFullYear() &&
      d.getMonth() === date.getMonth() &&
      d.getDate() === date.getDate()
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-semibold" style={{ color: '#1B4332' }}>Agenda</h1>
          <p className="text-sm font-light mt-1" style={{ color: '#6B6B6B' }}>Gerencie as datas disponíveis</p>
        </div>
        <Button
          onClick={() => setShowForm(true)}
          className="rounded-none text-[11px] uppercase tracking-wider h-auto py-2.5 px-5"
          style={{ backgroundColor: '#1B4332', color: '#FAF7F2' }}
        >
          <Plus size={14} className="mr-2" /> Reservar Data
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calendar */}
        <div className="p-6 rounded-sm" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 2px 10px rgba(27,67,50,0.04)' }}>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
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

        {/* Bookings list */}
        <div>
          <h2 className="font-display text-lg font-medium mb-4" style={{ color: '#1B4332' }}>Datas Reservadas</h2>
          {bookings.length === 0 ? (
            <div className="text-center py-12 rounded-sm" style={{ backgroundColor: '#FFFFFF' }}>
              <CalendarDays size={32} strokeWidth={1} style={{ color: '#C9A96E' }} className="mx-auto mb-3" />
              <p className="text-sm font-light" style={{ color: '#6B6B6B' }}>Nenhuma data reservada</p>
            </div>
          ) : (
            <div className="space-y-2">
              {bookings.map(booking => (
                <div key={booking.id} className="flex items-center justify-between p-4 rounded-sm" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 1px 5px rgba(27,67,50,0.03)' }}>
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#1B4332' }}>
                      {new Date(booking.event_date + 'T00:00:00').toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
                    </p>
                    <p className="text-[11px] font-light" style={{ color: '#6B6B6B' }}>{booking.title || 'Reservado'}</p>
                  </div>
                  <button onClick={() => handleDelete(booking.id)} className="p-2 rounded-sm" style={{ backgroundColor: '#FFEBEE' }}>
                    <Trash2 size={14} style={{ color: '#C62828' }} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Booking Dialog */}
      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-sm" style={{ backgroundColor: '#FAF7F2' }}>
          <DialogTitle className="font-display text-xl font-semibold" style={{ color: '#1B4332' }}>Reservar Data</DialogTitle>
          <form onSubmit={handleAddBooking} className="space-y-4 mt-4">
            <div>
              <Label className="text-[11px] uppercase tracking-wider mb-1.5 block" style={{ color: '#1B4332' }}>Data</Label>
              <Input
                type="date"
                value={selectedDate ? selectedDate.toISOString().split('T')[0] : newBooking.event_date}
                onChange={e => setNewBooking(p => ({ ...p, event_date: e.target.value }))}
                required
                className="rounded-none"
              />
            </div>
            <div>
              <Label className="text-[11px] uppercase tracking-wider mb-1.5 block" style={{ color: '#1B4332' }}>Título (opcional)</Label>
              <Input
                value={newBooking.title}
                onChange={e => setNewBooking(p => ({ ...p, title: e.target.value }))}
                placeholder="Ex: Casamento Silva"
                className="rounded-none"
              />
            </div>
            <Button type="submit" className="w-full rounded-none" style={{ backgroundColor: '#1B4332', color: '#FAF7F2' }}>
              Reservar
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
