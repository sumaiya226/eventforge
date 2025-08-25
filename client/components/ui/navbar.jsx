'use client';
import Link from 'next/link';
import ThemeToggle from './theme-toggle';
export default function Navbar(){
  return (
    <header className="navbar">
      <div className="container h-16 flex items-center justify-between">
        <Link href="/" className="font-extrabold text-xl">Event<span className="text-accent-500">Forge</span></Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/events" className="hover:underline">Events</Link>
          <Link href="/events/create" className="hover:underline">Create</Link>
          <Link href="/dashboard" className="hover:underline">Dashboard</Link>
          <Link href="/auth/login" className="btn-primary">Login</Link>
          <ThemeToggle/>
        </nav>
      </div>
    </header>
  );
}
