'use client';
import Link from 'next/link';
import Card from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function Page(){
  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.4}}>
        <Card>
          <span className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r from-brand-500 to-accent-500 text-white shadow-glass">Plan • Sell • Engage</span>
          <h1 className="text-4xl font-extrabold mb-3">Host events with style.</h1>
          <p className="opacity-80 mb-6">Create events, sell tickets (mock payments), scan QR at entry, and see analytics — all in one place.</p>
          <div className="flex gap-3">
            <Link href="/events/create" className="btn-primary">Create Event</Link>
            <Link href="/events" className="btn-ghost">Explore Events</Link>
          </div>
        </Card>
      </motion.div>
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.4, delay:.1}}>
        <Card>
          <h2 className="text-xl font-semibold mb-2">What’s inside</h2>
          <ul className="list-disc pl-5 space-y-2 opacity-80">
            <li>Dark mode toggle</li>
            <li>Framer-motion transitions</li>
            <li>Local shadcn-style UI</li>
            <li>QR tickets + scanner</li>
            <li>Mock payments (no bank needed)</li>
          </ul>
        </Card>
      </motion.div>
    </div>
  );
}
