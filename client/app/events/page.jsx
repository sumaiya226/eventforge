'use client';
import useSWR from 'swr';
import api from '@/lib/api';
import Link from 'next/link';
import Card from '@/components/ui/card';

const fetcher = url => api.get(url).then(r=>r.data);

export default function Events(){
  const { data } = useSWR('/events', fetcher);
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-extrabold">Explore Events</h1>
        <Link href="/events/create" className="btn-primary">Create</Link>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {data?.map(ev=> (
          <Link key={ev._id} href={`/events/${ev._id}`}>
            <Card className="hover:shadow-xl transition">
              <img src={ev.bannerUrl} alt="" className="h-48 w-full object-cover rounded-xl mb-3"/>
              <div className="font-semibold text-lg">{ev.title}</div>
              <div className="text-sm opacity-70">{new Date(ev.date).toLocaleString()} • {ev.venue}</div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
