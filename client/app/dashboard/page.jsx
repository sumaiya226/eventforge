'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import Link from 'next/link';
import Card from '@/components/ui/card';

export default function Dashboard(){
  const [me,setMe]=useState(null);
  const [tickets,setTickets]=useState([]);
  const [analytics,setAnalytics]=useState(null);

  useEffect(()=>{
    (async()=>{
      try {
        const { data } = await api.get('/users/me'); setMe(data);
        const tk = await api.get('/tickets/mine'); setTickets(tk.data);
        if (data.role === 'organizer') {
          const an = await api.get(`/analytics/organizer/${data._id}`); setAnalytics(an.data);
        }
      } catch {}
    })();
  },[]);

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <Card className="md:col-span-2">
        <h1 className="text-3xl font-extrabold mb-2">Hello {me?.name || 'there'}</h1>
        <p className="opacity-70 mb-4">Role: {me?.role || 'guest'}</p>
        {me?.role==='organizer' && analytics && (
          <div className="grid grid-cols-3 gap-4">
            <Card><div className="text-sm opacity-70">Events</div><div className="text-2xl font-extrabold">{analytics.events}</div></Card>
            <Card><div className="text-sm opacity-70">Revenue</div><div className="text-2xl font-extrabold">₹{analytics.revenue}</div></Card>
            <Card><div className="text-sm opacity-70">Tickets</div><div className="text-2xl font-extrabold">{analytics.tickets}</div></Card>
          </div>
        )}
        <div className="mt-6">
          <h2 className="font-semibold mb-2">My Tickets</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {tickets.map(t=>(
              <Card key={t._id}>
                <div className="text-sm opacity-70 mb-1">{t.ticketType}</div>
                <img src={t.qrData} alt="qr" className="w-40 h-40"/>
                <div className="text-xs mt-1">{t._id}</div>
              </Card>
            ))}
          </div>
        </div>
      </Card>
      <Card>
        <div className="font-semibold mb-2">Quick Links</div>
        <div className="space-y-2">
          <Link href="/events/create" className="btn-ghost w-full">Create Event</Link>
          <Link href="/events" className="btn-ghost w-full">Explore Events</Link>
          <Link href="/tools/scan" className="btn-ghost w-full">Scan Tickets</Link>
        </div>
      </Card>
    </div>
  );
}
