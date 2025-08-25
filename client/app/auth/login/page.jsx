'use client';
import { useState } from 'react';
import api from '@/lib/api';
import { useAuth } from '@/store/auth';
import { useRouter } from 'next/navigation';
import Input from '@/components/ui/input';
import Card from '@/components/ui/card';
import Link from 'next/link';

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [loading,setLoading]=useState(false);
  const { setUser, setToken } = useAuth();
  const router = useRouter();

  const submit= async(e)=>{
    e.preventDefault(); setLoading(true);
    try{
      const { data } = await api.post('/auth/login', { email, password });
      setToken(data.token); setUser(data.user); router.push('/dashboard');
    }catch(err){ alert(err?.response?.data?.message || 'Login failed'); }
    setLoading(false);
  }

  return (
    <Card className="max-w-md mx-auto">
      <h1 className="text-3xl font-extrabold mb-1">Welcome back</h1>
      <p className="opacity-80 mb-4">Sign in to manage your events.</p>
      <form onSubmit={submit} className="space-y-4">
        <div><label>Email</label><Input value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div><label>Password</label><Input type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <button className="btn-primary w-full" disabled={loading}>{loading?'Logging in...':'Login'}</button>
      </form>
      <div className="text-sm opacity-80 mt-4">New here? <Link className="underline" href="/auth/register">Create an account</Link></div>
      <div className="text-xs opacity-60 mt-2">Demo users after seeding: admin@forge.dev / Admin@123</div>
    </Card>
  );
}
