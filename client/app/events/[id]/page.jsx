'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import Card from '@/components/ui/card';
import Select from '@/components/ui/select';

export default function EventDetail(){
  const params = useParams();
  const [ev,setEv]=useState(null);
  const [ticketType,setTicketType]=useState('');
  const [msg,setMsg]=useState('');

  useEffect(()=>{
    (async()=>{
      const { data } = await api.get(`/events/${params.id}`);
      setEv(data); setTicketType(data?.ticketTypes?.[0]?.name || '');
    })();
  },[params.id]);

  const mockPay= async ()=>{
    try{
      const { data } = await api.post('/orders/mock/confirm', { eventId: ev._id, ticketType });
      await api.post('/tickets/issue', { orderId: data.orderId });
      setMsg('Ticket issued! Open Dashboard → My Tickets.');
    }catch(e){ alert('Payment failed'); }
  };

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <Card className="md:col-span-2">
        {ev && (<>
          <img src={ev.bannerUrl} className="h-64 w-full object-cover rounded-xl mb-3"/>
          <h1 className="text-3xl font-extrabold mb-2">{ev.title}</h1>
          <div className="opacity-70 mb-2">{new Date(ev.date).toLocaleString()} • {ev.venue}</div>
          <p className="opacity-80">{ev.description}</p>
        </>)}
      </Card>
      <Card className="space-y-3">
        <div className="font-semibold text-lg">Tickets</div>
        <Select value={ticketType} onChange={e=>setTicketType(e.target.value)}>
          {ev?.ticketTypes?.map(t=> <option key={t.name} value={t.name}>{t.name} — ₹{t.price}</option>)}
        </Select>
        <button onClick={mockPay} className="btn-primary w-full">Mock Pay → Get Ticket</button>
        {msg && <div className="text-green-600 text-sm">{msg}</div>}
      </Card>
    </div>
  );
}
