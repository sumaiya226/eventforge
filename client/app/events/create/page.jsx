'use client';
import { useState } from 'react';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';
import Card from '@/components/ui/card';
import Input from '@/components/ui/input';

export default function CreateEvent(){
  const [title,setTitle]=useState('My Awesome Event');
  const [date,setDate]=useState('');
  const [venue,setVenue]=useState('');
  const [bannerUrl,setBannerUrl]=useState('');
  const [ticketTypes,setTicketTypes]=useState([{ name:'Regular', price:499, quantity:100 }]);
  const router = useRouter();

  const addTicket=()=> setTicketTypes([...ticketTypes, { name:'VIP', price:999, quantity:20 }]);

  const submit= async(e)=>{
    e.preventDefault();
    try{
      await api.post('/events', { title, date, venue, bannerUrl, ticketTypes });
      router.push('/events');
    }catch(err){ alert(err?.response?.data?.message || 'Failed'); }
  };

  return (
    <Card className="max-w-2xl mx-auto space-y-4">
      <h1 className="text-3xl font-extrabold">Create Event</h1>
      <form onSubmit={submit} className="space-y-4">
        <div><label>Title</label><Input value={title} onChange={e=>setTitle(e.target.value)} /></div>
        <div><label>Date</label><Input type="date" value={date} onChange={e=>setDate(e.target.value)} /></div>
        <div><label>Venue</label><Input value={venue} onChange={e=>setVenue(e.target.value)} /></div>
        <div><label>Banner URL</label><Input value={bannerUrl} onChange={e=>setBannerUrl(e.target.value)} /></div>
        <div className="space-y-2">
          <div className="font-medium">Ticket Types</div>
          {ticketTypes.map((t,i)=>(
            <div key={i} className="grid grid-cols-3 gap-2">
              <Input placeholder="Name" value={t.name} onChange={e=>{const x=[...ticketTypes]; x[i].name=e.target.value; setTicketTypes(x);}}/>
              <Input type="number" placeholder="Price" value={t.price} onChange={e=>{const x=[...ticketTypes]; x[i].price=Number(e.target.value); setTicketTypes(x);}}/>
              <Input type="number" placeholder="Qty" value={t.quantity} onChange={e=>{const x=[...ticketTypes]; x[i].quantity=Number(e.target.value); setTicketTypes(x);}}/>
            </div>
          ))}
          <button type="button" onClick={addTicket} className="btn-ghost">+ Add ticket</button>
        </div>
        <button className="btn-primary">Save</button>
      </form>
    </Card>
  );
}
