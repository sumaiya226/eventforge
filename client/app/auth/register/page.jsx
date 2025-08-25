'use client';
import { useState } from 'react';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';
import Card from '@/components/ui/card';
import Input from '@/components/ui/input';
import Select from '@/components/ui/select';

export default function Register(){
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [role,setRole]=useState('attendee');
  const router = useRouter();

  const submit= async(e)=>{
    e.preventDefault();
    try{ await api.post('/auth/register', { name, email, password, role }); alert('Registered. Please login.'); router.push('/auth/login'); }
    catch(err){ alert(err?.response?.data?.message || 'Failed'); }
  };

  return (
    <Card className="max-w-md mx-auto">
      <h1 className="text-3xl font-extrabold mb-1">Create account</h1>
      <p className="opacity-80 mb-4">Join EventForge to host & attend.</p>
      <form onSubmit={submit} className="space-y-4">
        <div><label>Name</label><Input value={name} onChange={e=>setName(e.target.value)} /></div>
        <div><label>Email</label><Input value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div><label>Password</label><Input type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <div><label>Role</label><Select value={role} onChange={e=>setRole(e.target.value)}>
          <option value="attendee">Attendee</option>
          <option value="organizer">Organizer</option>
          <option value="vendor">Vendor</option>
        </Select></div>
        <button className="btn-primary w-full">Register</button>
      </form>
    </Card>
  );
}
